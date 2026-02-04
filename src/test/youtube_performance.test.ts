import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { YouTubeService } from '../services/youtube';

// Helper to generate mock items
const generateItems = (start: number, count: number) => {
    return Array.from({ length: count }, (_, i) => ({
        id: { kind: 'youtube#channel', channelId: `channel_${start + i}` },
        snippet: {
            channelId: `channel_${start + i}`,
            title: `Channel ${start + i}`,
            description: `Description ${start + i}`,
            thumbnails: { default: { url: 'http://example.com/img.jpg' } },
            country: 'US',
            publishedAt: '2020-01-01T00:00:00Z',
            customUrl: `@channel${start + i}`
        },
        statistics: {
            viewCount: '1000',
            subscriberCount: '1000',
            videoCount: '10',
            hiddenSubscriberCount: false
        }
    }));
};

describe('YouTubeService Performance Optimizations', () => {
    let service: YouTubeService;

    beforeEach(() => {
        service = new YouTubeService('test_api_key');
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('correctly accumulates results using push across batches', async () => {
        const fetchMock = vi.fn();
        global.fetch = fetchMock;

        // Simulate 2 batches of search results
        let batchCount = 0;
        fetchMock.mockImplementation(async (url: string) => {
            if (url.includes('/search')) {
                batchCount++;
                const start = (batchCount - 1) * 50;
                return {
                    ok: true,
                    json: async () => ({
                        items: generateItems(start, 50),
                        nextPageToken: batchCount < 2 ? 'next_token' : undefined,
                        pageInfo: { totalResults: 100 }
                    })
                };
            } else if (url.includes('/channels')) {
                const urlObj = new URL(url);
                const ids = urlObj.searchParams.get('id')?.split(',') || [];
                const items = ids.map(id => {
                     const num = id.split('_')[1];
                     return {
                        id: id,
                        snippet: {
                            title: `Channel ${num}`,
                            description: `Description ${num}`,
                            country: 'US',
                            publishedAt: '2020-01-01T00:00:00Z',
                            customUrl: `@channel${num}`,
                            thumbnails: { default: { url: 'http://example.com/img.jpg' } }
                        },
                        statistics: {
                             viewCount: '1000',
                             subscriberCount: '1000',
                             videoCount: '10',
                             hiddenSubscriberCount: false
                        }
                     };
                });
                return {
                    ok: true,
                    json: async () => ({ items })
                };
            }
            return { ok: false, status: 404, json: async () => ({}) };
        });

        // Search for 100 items (should trigger 2 batches)
        const result = await service.searchChannels({ q: 'test', maxResults: 100 });

        expect(result.channels.length).toBe(100);
        expect(result.channels[0].id).toBe('channel_0');
        expect(result.channels[99].id).toBe('channel_99');
    });
});
