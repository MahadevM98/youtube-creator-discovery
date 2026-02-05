import { describe, it, expect, vi, beforeEach } from 'vitest';
import { YouTubeService } from './youtube';

// Mock global fetch
const fetchMock = vi.fn();
global.fetch = fetchMock;

describe('YouTubeService', () => {
    beforeEach(() => {
        fetchMock.mockReset();
    });

    it('should continue fetching pages until maxResults is met when filtering by country', async () => {
        const service = new YouTubeService('test-key');

        // Setup Mock Responses for Search List
        // Page 1
        fetchMock.mockResolvedValueOnce({
            ok: true,
            json: async () => ({
                items: [
                    { id: { kind: 'youtube#channel', channelId: 'CH_US_1' }, snippet: { channelId: 'CH_US_1' } },
                    { id: { kind: 'youtube#channel', channelId: 'CH_UK_1' }, snippet: { channelId: 'CH_UK_1' } }
                ],
                nextPageToken: 'token_page_2',
                pageInfo: { totalResults: 100 }
            })
        });

        // Channel Details for Page 1
        fetchMock.mockResolvedValueOnce({
            ok: true,
            json: async () => ({
                items: [
                    {
                        id: 'CH_US_1',
                        snippet: { title: 'US Channel', country: 'US', description: 'desc' },
                        statistics: { subscriberCount: '1000', hiddenSubscriberCount: false }
                    },
                    {
                        id: 'CH_UK_1',
                        snippet: { title: 'UK Channel', country: 'UK', description: 'desc' },
                        statistics: { subscriberCount: '1000', hiddenSubscriberCount: false }
                    }
                ]
            })
        });

        // Page 2
        fetchMock.mockResolvedValueOnce({
            ok: true,
            json: async () => ({
                items: [
                    { id: { kind: 'youtube#channel', channelId: 'CH_US_2' }, snippet: { channelId: 'CH_US_2' } }
                ],
                nextPageToken: 'token_page_3',
                pageInfo: { totalResults: 100 }
            })
        });

        // Channel Details for Page 2
        fetchMock.mockResolvedValueOnce({
            ok: true,
            json: async () => ({
                items: [
                    {
                        id: 'CH_US_2',
                        snippet: { title: 'US Channel 2', country: 'US', description: 'desc' },
                        statistics: { subscriberCount: '1000', hiddenSubscriberCount: false }
                    }
                ]
            })
        });

        // User wants 2 results from US
        const results = await service.searchChannels({
            q: 'test',
            maxResults: 2,
            allowedCountries: ['US']
        });

        // Strict assertion: We want 2 results, both US.
        // CURRENT CODE: Will return 2 results: US_1 and UK_1 (because it ignores allowedCountries).
        // DESIRED CODE: Will return 2 results: US_1 and US_2.

        expect(results.channels.length).toBe(2);
        expect(results.channels[0].country).toBe('US');
        expect(results.channels[1].country).toBe('US'); // This should FAIL on current code
    });

    it('should robustly extract channelId from different structures', async () => {
         const service = new YouTubeService('test-key');

         // 1. Search List (Mix of formats)
         fetchMock.mockResolvedValueOnce({
            ok: true,
            json: async () => ({
                items: [
                    { id: { kind: 'youtube#channel', channelId: 'ID_FROM_ID_OBJ' }, snippet: { } }, // Missing snippet.channelId
                    { id: { kind: 'youtube#video', videoId: 'vid1' }, snippet: { channelId: 'ID_FROM_SNIPPET' } } // Video type
                ],
                nextPageToken: null
            })
        });

        // 2. Channel Details
        // The service currently fetches details for whatever IDs it found.
        // If it only found 1 ID, this mock needs to handle that or return both.
        // I'll return both to be safe, but the service will only map what it requested.
        fetchMock.mockResolvedValueOnce({
            ok: true,
            json: async () => ({
                items: [
                    { id: 'ID_FROM_ID_OBJ', snippet: { title: 'A', country: 'US' }, statistics: { subscriberCount: '100' } },
                    { id: 'ID_FROM_SNIPPET', snippet: { title: 'B', country: 'US' }, statistics: { subscriberCount: '100' } }
                ]
            })
        });

        const results = await service.searchChannels({ q: 'test', maxResults: 10 });

        // Assertion: Both IDs should be present in results.
        // CURRENT CODE: ID_FROM_ID_OBJ is lost.
        const ids = results.channels.map(c => c.id);
        expect(ids).toContain('ID_FROM_ID_OBJ'); // This should FAIL on current code
        expect(ids).toContain('ID_FROM_SNIPPET');
    });
});
