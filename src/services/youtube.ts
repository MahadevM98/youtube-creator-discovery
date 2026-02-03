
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
}

export interface SearchFilters {
    q: string;
    relevanceLanguage?: string; // ISO 639-1 two-letter language code
    regionCode?: string; // ISO 3166-1 alpha-2
    videoCategoryId?: string;
    order?: 'date' | 'rating' | 'relevance' | 'title' | 'videoCount' | 'viewCount';
    minSubs?: number;
    maxSubs?: number;
    maxResults?: number;
    advanced?: boolean;
    pageToken?: string;
}

export class YouTubeService {
    private apiKey: string;
    private baseUrl = 'https://www.googleapis.com/youtube/v3';

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    async searchChannels(filters: SearchFilters): Promise<{ channels: YouTubeChannel[], nextPageToken?: string, totalResults?: number }> {
        if (!this.apiKey) throw new Error('API Key is required');

        const targetResults = filters.maxResults || 50;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let videoItems: any[] = [];
        let nextTokenToReturn: string | undefined = undefined;
        let currentLoopToken: string | undefined = filters.pageToken;
        let totalResultsFound: number | undefined = undefined;

        // "Advanced" search uses video type to find content deep inside videos
        // "Standard" search uses channel type
        const isAdvanced = filters.advanced === true || !!filters.videoCategoryId;
        const searchType = isAdvanced ? 'video' : 'channel';

        // Multiplier: Advanced needs ~3x to account for duplicate channels.
        // If we have filters (minSubs/maxSubs), we need to fetch significantly MORE raw items
        // because client-side filtering will drop many of them.
        let multiplier = 1;
        if (isAdvanced) multiplier = 3;

        // If filtering by subs, increase multiplier significantly to ensure we have enough items left after filtering
        if (filters.minSubs !== undefined || filters.maxSubs !== undefined) {
            multiplier = Math.max(multiplier, 5);
        }

        // We fetch enough items to hopefully satisfy "targetResults" after client-side filtering
        const itemsToFetch = targetResults * multiplier;
        // Cap max fetch to avoid runaway quotas. Increased cap to 300 to better handle heavy filtering.
        const safeItemsToFetch = Math.min(itemsToFetch, 300);

        const pagesToFetch = Math.ceil(safeItemsToFetch / 50);

        // Fetch loop for this "Page" request
        for (let i = 0; i < pagesToFetch; i++) {
            const searchUrl = new URL(`${this.baseUrl}/search`);
            searchUrl.searchParams.append('part', 'snippet');
            searchUrl.searchParams.append('type', searchType);
            searchUrl.searchParams.append('q', filters.q);
            searchUrl.searchParams.append('maxResults', '50');
            searchUrl.searchParams.append('key', this.apiKey);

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

            const searchRes = await fetch(searchUrl.toString());
            const searchData = await searchRes.json();

            if (!searchRes.ok) {
                console.warn('YouTube Search API Warning:', searchData.error?.message);
                break;
            }

            // Capture total results from the first successful response
            if (totalResultsFound === undefined && searchData.pageInfo?.totalResults) {
                totalResultsFound = searchData.pageInfo.totalResults;
            }

            const items = searchData.items || [];
            videoItems = [...videoItems, ...items];

            currentLoopToken = searchData.nextPageToken;
            nextTokenToReturn = currentLoopToken; // The token for the NEXT batch of user actions

            if (!currentLoopToken) break;
        }

        if (videoItems.length === 0) return { channels: [], totalResults: 0 };

        // Deduplication & Channel ID extraction
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const channelIds = Array.from(new Set(videoItems.map((item: any) => item.snippet.channelId).filter(Boolean)));

        if (channelIds.length === 0) return { channels: [], nextPageToken: nextTokenToReturn, totalResults: totalResultsFound };

        // Optimization: YouTube 'channels' endpoint allows max 50 IDs.
        const headerChunks = [];
        for (let i = 0; i < channelIds.length; i += 50) {
            headerChunks.push(channelIds.slice(i, i + 50));
        }

        const allChannels: YouTubeChannel[] = [];

        for (const chunk of headerChunks) {
            const channelsUrl = new URL(`${this.baseUrl}/channels`);
            channelsUrl.searchParams.append('part', 'snippet,statistics');
            channelsUrl.searchParams.append('id', chunk.join(','));
            channelsUrl.searchParams.append('key', this.apiKey);

            const channelsRes = await fetch(channelsUrl.toString());
            const channelsData = await channelsRes.json();

            if (!channelsRes.ok) {
                throw new Error(channelsData.error?.message || 'YouTube Channels API Error');
            }

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const chunkChannels = channelsData.items.map((item: any) => ({
                id: item.id,
                title: item.snippet.title,
                description: item.snippet.description,
                customUrl: item.snippet.customUrl,
                publishedAt: item.snippet.publishedAt,
                thumbnailUrl: item.snippet.thumbnails?.default?.url,
                country: item.snippet.country,
                statistics: item.statistics
            }));

            allChannels.push(...chunkChannels);
        }

        let channels = allChannels;

        // 3. Filter by subscribers
        if (filters.minSubs !== undefined || filters.maxSubs !== undefined) {
            channels = channels.filter(ch => {
                const subs = parseInt(ch.statistics?.subscriberCount || '0', 10);
                if (ch.statistics?.hiddenSubscriberCount) return false;

                if (filters.minSubs !== undefined && subs < filters.minSubs) return false;
                if (filters.maxSubs !== undefined && subs > filters.maxSubs) return false;
                return true;
            });
        }

        // 4. Limit to requested max results - BUT try not to over-prune if we just fetched exactly what was needed
        // Since we are paginating, we generally want to return everything we found in this batch that matches criteria.
        // However, we want to respect 'targetResults' per visual page.
        if (channels.length > targetResults) {
            channels = channels.slice(0, targetResults);
        }

        return { channels, nextPageToken: nextTokenToReturn, totalResults: totalResultsFound };
    }

}
