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

export interface YouTubeVideo {
    id: string;
    title: string;
    description: string;
    publishedAt: string;
    thumbnailUrl: string;
    viewCount?: string;
    likeCount?: string;
    commentCount?: string;
    categoryId?: string;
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

    async getRecentVideos(channelId: string, limit: number = 5): Promise<YouTubeVideo[]> {
        if (!this.apiKey) throw new Error('API Key is required');

        try {
            // Step 1: Search for the most recent videos from this channel
            const searchUrl = new URL(`${this.baseUrl}/search`);
            searchUrl.searchParams.append('part', 'id,snippet'); // Get snippet for basic info
            searchUrl.searchParams.append('channelId', channelId);
            searchUrl.searchParams.append('maxResults', limit.toString());
            searchUrl.searchParams.append('order', 'date');
            searchUrl.searchParams.append('type', 'video');
            searchUrl.searchParams.append('key', this.apiKey);

            const searchRes = await this.fetchWithTimeout(searchUrl.toString());
            const searchData = await searchRes.json();

            if (!searchRes.ok || !searchData.items || searchData.items.length === 0) {
                return [];
            }

            const itemsMap = new Map();
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const videoIds = searchData.items.map((item: any) => {
                const id = item.id.videoId;
                if (!id) return;
                itemsMap.set(id, item.snippet);
                return id;
            }).filter(Boolean);

            if (videoIds.length === 0) return [];

            // Step 2: Fetch statistics and category for those videos
            const videosUrl = new URL(`${this.baseUrl}/videos`);
            videosUrl.searchParams.append('part', 'statistics,snippet');
            videosUrl.searchParams.append('id', videoIds.join(','));
            videosUrl.searchParams.append('key', this.apiKey);

            const videosRes = await this.fetchWithTimeout(videosUrl.toString());
            const videosData = await videosRes.json();

            if (!videosRes.ok || !videosData.items) {
                return [];
            }

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return videosData.items.map((video: any) => {
                const snip = video.snippet || itemsMap.get(video.id);
                return {
                    id: video.id,
                    title: snip?.title,
                    description: snip?.description,
                    publishedAt: snip?.publishedAt,
                    thumbnailUrl: snip?.thumbnails?.medium?.url || snip?.thumbnails?.default?.url,
                    viewCount: video.statistics?.viewCount,
                    likeCount: video.statistics?.likeCount,
                    commentCount: video.statistics?.commentCount,
                    categoryId: video.snippet?.categoryId,
                };
            });

        } catch (error) {
            console.error('Error fetching recent videos:', error);
            return [];
        }
    }

    async estimateEngagementRate(channelId: string): Promise<number | null> {
        try {
            const recentVideos = await this.getRecentVideos(channelId, 5);
            if (recentVideos.length === 0) return null;

            let totalLikes = 0;
            let totalComments = 0;
            let totalViews = 0;

            recentVideos.forEach(video => {
                totalLikes += parseInt(video.likeCount || '0', 10);
                totalComments += parseInt(video.commentCount || '0', 10);
                totalViews += parseInt(video.viewCount || '0', 10);
            });

            if (totalViews === 0) return 0; // Prevent division by zero

            const engagementRate = ((totalLikes + totalComments) / totalViews) * 100;
            return parseFloat(engagementRate.toFixed(2));
        } catch (error) {
            console.error('Error estimating engagement rate:', error);
            return null;
        }
    }

    async getSimilarChannels(channelId: string, limit: number = 3): Promise<YouTubeChannel[]> {
        if (!this.apiKey) throw new Error('API Key is required');

        try {
            // Step 1: Search for the channel to get context
            const baseChannel = await this.getChannelAnalytics(channelId);
            if (!baseChannel) return [];

            const keywordsArray = baseChannel.brandingSettings?.channel?.keywords?.split(' ').map(k => k.replace(/"/g, '')) || [];
            const topKeywords = keywordsArray.slice(0, 3).join('|');

            let query = topKeywords;
            if (!query) {
                query = baseChannel.title;
            }

            // Step 2: Use our existing powerful search method which already filters subscribers and details cleanly.
            const baseSubs = parseInt(baseChannel.statistics?.subscriberCount || '0', 10);

            // Aim for 50% to 200% of the base channel's subscribers
            const minSubs = baseSubs > 0 ? Math.floor(baseSubs * 0.5) : undefined;
            const maxSubs = baseSubs > 0 ? Math.floor(baseSubs * 2.0) : undefined;

            const { channels } = await this.searchChannels({
                q: query,
                maxResults: limit + 5, // fetch a bit more in case we hit the same channel or dead channels
                mode: 'broad',
                minSubs,
                maxSubs
            });

            // Exclude the original channel and slice
            const similarChannels = channels.filter(c => c.id !== channelId).slice(0, limit);
            return similarChannels;

        } catch (error) {
            console.error('Error fetching similar channels:', error);
            return [];
        }
    }

    async getAgencyInsights(channel: YouTubeChannel) {
        const videos = await this.getRecentVideos(channel.id, 10);
        if (videos.length === 0) return null;

        const sponsorshipKeywords = ['sponsored', 'partnership', 'partnership', 'affiliate', 'discount code', 'brand deal', 'paid promotion', '#ad', '#sponsored'];
        const detectedSponsorships = videos.filter(v =>
            sponsorshipKeywords.some(key => v.description.toLowerCase().includes(key))
        ).map(v => v.title);

        const categoryCounts: Record<string, number> = {};
        videos.forEach(v => {
            if (v.categoryId) {
                categoryCounts[v.categoryId] = (categoryCounts[v.categoryId] || 0) + 1;
            }
        });

        // Simple revenue estimation logic
        const avgViews = videos.reduce((acc, v) => acc + parseInt(v.viewCount || '0'), 0) / videos.length;
        const estCPM = 5; // Typical $5 CPM for broad estimation
        const estimatedMonthlyRevenue = (avgViews * videos.length * (estCPM / 1000)); // Est based on recent activity

        return {
            detectedSponsorships,
            categoryBreakdown: categoryCounts,
            estimatedValue: {
                min: Math.round(estimatedMonthlyRevenue * 0.7),
                max: Math.round(estimatedMonthlyRevenue * 1.5)
            }
        };
    }

    static getCategoryName(id: string): string {
        const categories: Record<string, string> = {
            '1': 'Film & Animation', '2': 'Autos & Vehicles', '10': 'Music', '15': 'Pets & Animals',
            '17': 'Sports', '18': 'Short Movies', '19': 'Travel & Events', '20': 'Gaming',
            '21': 'Videoblogging', '22': 'People & Blogs', '23': 'Comedy', '24': 'Entertainment',
            '25': 'News & Politics', '26': 'Howto & Style', '27': 'Education', '28': 'Science & Technology',
            '29': 'Nonprofits & Activism', '30': 'Movies', '31': 'Anime/Animation', '32': 'Action/Adventure',
            '33': 'Classics', '34': 'Comedy', '35': 'Documentary', '36': 'Drama', '37': 'Family',
            '38': 'Foreign', '39': 'Horror', '40': 'Sci-Fi/Fantasy', '41': 'Thriller', '42': 'Shorts',
            '43': 'Shows', '44': 'Trailers'
        };
        return categories[id] || 'Other';
    }
}
