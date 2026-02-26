import { validateSearchQuery } from '../lib/security';

export interface YouTubeChannel {
    id: string;
    title: string;
    description: string;
    customUrl?: string; // e.g. @handle
    publishedAt: string;
    thumbnailUrl: string;
    country?: string;
    statistics?: {
        viewCount: string;
        subscriberCount: string;
        videoCount: string;
        hiddenSubscriberCount: boolean;
    };
    brandingSettings?: {
        channel?: {
            title?: string;
            description?: string;
            keywords?: string;
            unsubscribedTrailer?: string;
            country?: string;
        };
        image?: {
            bannerExternalUrl?: string;
        };
    };
    topicDetails?: {
        topicCategories?: string[];
    };
    contentDetails?: {
        relatedPlaylists?: {
            uploads?: string;
        };
    };
}

export interface SearchFilters {
    q: string;
    relevanceLanguage?: string; // ISO 639-1 two-letter language code
    regionCode?: string; // ISO 3166-1 alpha-2
    allowedCountries?: string[]; // ISO 3166-1 alpha-2 list for strict filtering
    videoCategoryId?: string;
    order?: 'date' | 'rating' | 'relevance' | 'title' | 'videoCount' | 'viewCount';
    minSubs?: number;
    maxSubs?: number;
    maxResults?: number;
    advanced?: boolean;
    pageToken?: string;
    mode?: 'broad' | 'specific';
}

export class YouTubeService {
    private apiKey: string;
    private baseUrl = 'https://www.googleapis.com/youtube/v3';
    private timeout = 10000; // 10 seconds timeout

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    private async fetchWithTimeout(url: string, options: RequestInit = {}): Promise<Response> {
        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), this.timeout);
        try {
            const response = await fetch(url, {
                ...options,
                signal: controller.signal
            });
            clearTimeout(id);
            return response;
        } catch (error) {
            clearTimeout(id);
            if (error instanceof Error && error.name === 'AbortError') {
                throw new Error('Request timed out');
            }
            throw error;
        }
    }

    async searchChannels(filters: SearchFilters): Promise<{ channels: YouTubeChannel[], nextPageToken?: string, totalResults?: number }> {
        if (!this.apiKey) throw new Error('API Key is required');

        // Sanitize and Validate Query
        const safeQuery = validateSearchQuery(filters.q);

        if (safeQuery.length > 500) {
            throw new Error('Search query too long');
        }

        const targetResults = filters.maxResults || 50;
        let collectedChannels: YouTubeChannel[] = [];
        let nextTokenToReturn: string | undefined = undefined;
        let currentLoopToken: string | undefined = filters.pageToken;
        let totalResultsFound: number | undefined = undefined;

        // "Advanced" search uses video type to find content deep inside videos
        // "Standard" search uses channel type
        const isAdvanced = filters.advanced === true || !!filters.videoCategoryId;
        const searchType = isAdvanced ? 'video' : 'channel';

        // Strict Deduplication Set for this session
        const seenChannelIds = new Set<string>();

        // Max Loops Safety: Prevent infinite loops if filters are too strict.
        // We allow up to 5 batches to try and fill the requested quota.
        const MAX_BATCHES = 5;
        let batchesRun = 0;

        while (collectedChannels.length < targetResults && batchesRun < MAX_BATCHES) {
            batchesRun++;

            const searchUrl = new URL(`${this.baseUrl}/search`);
            searchUrl.searchParams.append('part', 'snippet');
            searchUrl.searchParams.append('type', searchType);
            searchUrl.searchParams.append('maxResults', '50'); // Always fetch max per batch
            searchUrl.searchParams.append('key', this.apiKey);

            // Query Construction based on Mode
            let query = safeQuery;
            if (filters.mode === 'specific') {
                // Specific: "tech uk" -> YouTube finds items with BOTH (implied AND)
                // We ensure no commas, just spaces. AND explicitly NO PIPES to prevent OR logic bypass.
                // Replace pipes and commas with spaces to enforce AND logic
                query = safeQuery.replace(/[|,]/g, ' ').replace(/\s+/g, ' ').trim();
            } else {
                // Broad: "tech|uk" -> YouTube finds items with EITHER
                // Existing logic usually passed "tech|uk" directly, but let's ensure it
                 if (!query.includes('|') && query.includes(',')) {
                     query = query.split(',').map(s => s.trim()).join('|');
                 }
            }
            searchUrl.searchParams.append('q', query);


            if (filters.videoCategoryId) {
                searchUrl.searchParams.append('videoCategoryId', filters.videoCategoryId);
            }

            if (currentLoopToken) {
                searchUrl.searchParams.append('pageToken', currentLoopToken);
            }

            if (filters.regionCode) {
                searchUrl.searchParams.append('regionCode', filters.regionCode);
            }

            if (filters.relevanceLanguage) {
                searchUrl.searchParams.append('relevanceLanguage', filters.relevanceLanguage);
            }

            if (filters.order) {
                searchUrl.searchParams.append('order', filters.order);
            }

            const searchRes = await this.fetchWithTimeout(searchUrl.toString());
            const searchData = await searchRes.json();

            if (!searchRes.ok) {
                console.warn('YouTube Search API Warning:', searchData.error?.message);
                break; // Stop if API errors
            }

            // Capture total results from the first successful response
            if (totalResultsFound === undefined && searchData.pageInfo?.totalResults) {
                totalResultsFound = searchData.pageInfo.totalResults;
            }

            const items = searchData.items || [];
            if (items.length === 0) break; // No more results from YouTube

            currentLoopToken = searchData.nextPageToken;
            nextTokenToReturn = currentLoopToken; // Store specifically for the return value

            // Extract IDs and Deduplicate immediately
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const batchChannelIds = items.map((item: any) => item.snippet?.channelId || item.id?.channelId).filter((id: string) => {
                if (!id) return false;
                if (seenChannelIds.has(id)) return false; // Duplicate
                seenChannelIds.add(id);
                return true;
            });

            if (batchChannelIds.length === 0) {
                 if (!currentLoopToken) break;
                 continue; // All duplicates, try next page
            }

            // Fetch Details for this batch
            const channels = await this.fetchChannelDetails(batchChannelIds);

            // Filter by Subscribers and Country
            const filteredChannels = channels.filter(ch => {
                const subs = parseInt(ch.statistics?.subscriberCount || '0', 10);
                if (ch.statistics?.hiddenSubscriberCount) return false;

                if (filters.minSubs !== undefined && subs < filters.minSubs) return false;
                if (filters.maxSubs !== undefined && subs > filters.maxSubs) return false;

                // Strict Country Filtering
                if (filters.allowedCountries && filters.allowedCountries.length > 0) {
                    if (!ch.country || !filters.allowedCountries.includes(ch.country)) return false;
                }

                return true;
            });

            collectedChannels = [...collectedChannels, ...filteredChannels];

            if (!currentLoopToken) break; // End of results
        }

        // Final trimming to exact request size if we went over
        if (collectedChannels.length > targetResults) {
            collectedChannels = collectedChannels.slice(0, targetResults);
        }

        return { channels: collectedChannels, nextPageToken: nextTokenToReturn, totalResults: totalResultsFound };
    }

    private async fetchChannelDetails(channelIds: string[]): Promise<YouTubeChannel[]> {
        if (channelIds.length === 0) return [];

        const allChannels: YouTubeChannel[] = [];

        // Chunk into 50s (max allowed by channels endpoint)
        const chunks = [];
        for (let i = 0; i < channelIds.length; i += 50) {
            chunks.push(channelIds.slice(i, i + 50));
        }

        const chunkPromises = chunks.map(async (chunk) => {
            const channelsUrl = new URL(`${this.baseUrl}/channels`);
            channelsUrl.searchParams.append('part', 'snippet,statistics');
            channelsUrl.searchParams.append('id', chunk.join(','));
            channelsUrl.searchParams.append('key', this.apiKey);

            const channelsRes = await this.fetchWithTimeout(channelsUrl.toString());
            const channelsData = await channelsRes.json();

            if (!channelsRes.ok) {
                console.error('YouTube Channels API Error:', channelsData.error?.message);
                return [];
            }

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return (channelsData.items || []).map((item: any) => ({
                id: item.id,
                title: item.snippet.title,
                description: item.snippet.description,
                customUrl: item.snippet.customUrl,
                publishedAt: item.snippet.publishedAt,
                thumbnailUrl: item.snippet.thumbnails?.default?.url,
                country: item.snippet.country,
                statistics: item.statistics
            }));
        });

        const results = await Promise.all(chunkPromises);
        allChannels.push(...results.flat());

        return allChannels;
    }

    async getChannelAnalytics(channelId: string): Promise<YouTubeChannel | null> {
        if (!this.apiKey) throw new Error('API Key is required');

        const channelsUrl = new URL(`${this.baseUrl}/channels`);
        channelsUrl.searchParams.append('part', 'snippet,statistics,brandingSettings,topicDetails,contentDetails');
        channelsUrl.searchParams.append('id', channelId);
        channelsUrl.searchParams.append('key', this.apiKey);

        const channelsRes = await this.fetchWithTimeout(channelsUrl.toString());
        const channelsData = await channelsRes.json();

        if (!channelsRes.ok) {
            console.error('YouTube Channels API Error:', channelsData.error?.message);
            return null;
        }

        const items = channelsData.items || [];
        if (items.length === 0) return null;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const item = items[0] as any;

        return {
            id: item.id,
            title: item.snippet.title,
            description: item.snippet.description,
            customUrl: item.snippet.customUrl,
            publishedAt: item.snippet.publishedAt,
            thumbnailUrl: item.snippet.thumbnails?.default?.url,
            country: item.snippet.country,
            statistics: item.statistics,
            brandingSettings: item.brandingSettings,
            topicDetails: item.topicDetails,
            contentDetails: item.contentDetails
        };
    }

    async getChannelByHandle(handle: string): Promise<YouTubeChannel | null> {
        if (!this.apiKey) throw new Error('API Key is required');

        const channelsUrl = new URL(`${this.baseUrl}/channels`);
        channelsUrl.searchParams.append('part', 'snippet,statistics,brandingSettings,topicDetails,contentDetails');
        channelsUrl.searchParams.append('forHandle', handle);
        channelsUrl.searchParams.append('key', this.apiKey);

        const channelsRes = await this.fetchWithTimeout(channelsUrl.toString());
        const channelsData = await channelsRes.json();

        if (!channelsRes.ok) {
            console.error('YouTube Channels API Error:', channelsData.error?.message);
            return null;
        }

        const items = channelsData.items || [];
        if (items.length === 0) return null;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const item = items[0] as any;

        return {
            id: item.id,
            title: item.snippet.title,
            description: item.snippet.description,
            customUrl: item.snippet.customUrl,
            publishedAt: item.snippet.publishedAt,
            thumbnailUrl: item.snippet.thumbnails?.default?.url,
            country: item.snippet.country,
            statistics: item.statistics,
            brandingSettings: item.brandingSettings,
            topicDetails: item.topicDetails,
            contentDetails: item.contentDetails
        };
    }

}
