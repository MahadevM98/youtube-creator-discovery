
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
}

interface YouTubeApiItem {
    id: string | { kind: string; channelId?: string; videoId?: string };
    snippet: {
        channelId?: string;
        title: string;
        description: string;
        customUrl?: string;
        publishedAt: string;
        thumbnails?: {
            default?: {
                url: string;
            };
        };
        country?: string;
    };
    statistics?: {
        viewCount: string;
        subscriberCount: string;
        videoCount: string;
        hiddenSubscriberCount: boolean;
    };
}

export class YouTubeService {
    private apiKey: string;
    private baseUrl = 'https://www.googleapis.com/youtube/v3';

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    async searchChannels(filters: SearchFilters): Promise<YouTubeChannel[]> {
        if (!this.apiKey) throw new Error('API Key is required');

        const targetResults = filters.maxResults || 50;
        let videoItems: YouTubeApiItem[] = [];
        let nextPageToken: string | undefined = undefined;

        // "Advanced" search uses video type to find content deep inside videos (more costly, needs deduplication)
        // "Standard" search uses channel type (faster, cleaner results directly)
        // If a category is selected, we MUST use 'video' type because 'channel' type doesn't support videoCategoryId
        const isAdvanced = filters.advanced === true || !!filters.videoCategoryId;
        const searchType = isAdvanced ? 'video' : 'channel';

        // Multiplier: Advanced needs ~3x to account for duplicate channels in results. Standard is 1:1.
        const multiplier = isAdvanced ? 3 : 1;
        const itemsToFetch = targetResults * multiplier;
        // Cap max fetch to avoid runaway quotas (e.g. max 500 items checked)
        const safeItemsToFetch = Math.min(itemsToFetch, 500);

        const pagesToFetch = Math.ceil(safeItemsToFetch / 50);

        for (let i = 0; i < pagesToFetch; i++) {
            const searchUrl = new URL(`${this.baseUrl}/search`);
            searchUrl.searchParams.append('part', 'snippet');
            searchUrl.searchParams.append('type', searchType);
            searchUrl.searchParams.append('q', filters.q);
            searchUrl.searchParams.append('maxResults', '50'); // Max allowed by API per page
            searchUrl.searchParams.append('key', this.apiKey);

            if (filters.videoCategoryId) {
                searchUrl.searchParams.append('videoCategoryId', filters.videoCategoryId);
            }

            if (nextPageToken) {
                searchUrl.searchParams.append('pageToken', nextPageToken);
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
                // If we hit quota or other error, stop but return what we have so far
                console.warn('YouTube Search API Warning:', searchData.error?.message);
                break;
            }

            const items = searchData.items || [];
            videoItems = [...videoItems, ...items];

            nextPageToken = searchData.nextPageToken;
            if (!nextPageToken) break;
        }

        if (videoItems.length === 0) return [];

        // Extract unique Channel IDs from the video results
        const channelIds = Array.from(new Set(videoItems.map((item: YouTubeApiItem) => item.snippet.channelId).filter((id): id is string => !!id)));

        // Optimization: YouTube 'channels' endpoint allows max 50 IDs.
        // We need to chunk the requests if we have more than 50 unique channels.
        const headerChunks = [];
        for (let i = 0; i < channelIds.length; i += 50) {
            headerChunks.push(channelIds.slice(i, i + 50));
        }

        const chunksPromises = headerChunks.map(async (chunk) => {
            const channelsUrl = new URL(`${this.baseUrl}/channels`);
            channelsUrl.searchParams.append('part', 'snippet,statistics');
            channelsUrl.searchParams.append('id', chunk.join(','));
            channelsUrl.searchParams.append('key', this.apiKey);

            const channelsRes = await fetch(channelsUrl.toString());
            const channelsData = await channelsRes.json();

            if (!channelsRes.ok) {
                throw new Error(channelsData.error?.message || 'YouTube Channels API Error');
            }

            return channelsData.items.map((item: YouTubeApiItem) => ({
                id: typeof item.id === 'string' ? item.id : (item.id.channelId || ''),
                title: item.snippet.title,
                description: item.snippet.description,
                customUrl: item.snippet.customUrl,
                publishedAt: item.snippet.publishedAt,
                thumbnailUrl: item.snippet.thumbnails?.default?.url,
                country: item.snippet.country,
                statistics: item.statistics
            }));
        });

        const chunksResults = await Promise.all(chunksPromises);
        const allChannels: YouTubeChannel[] = chunksResults.flat();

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

        // 4. Limit to requested max results
        if (channels.length > targetResults) {
            channels = channels.slice(0, targetResults);
        }

        return channels;
    }

}
