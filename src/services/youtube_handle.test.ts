import { describe, it, expect, vi, beforeEach } from 'vitest';
import { YouTubeService } from './youtube';

// Mock global fetch
const fetchMock = vi.fn();
global.fetch = fetchMock;

describe('YouTubeService.getChannelByHandle', () => {
    beforeEach(() => {
        fetchMock.mockReset();
    });

    it('should fetch channel by handle correctly', async () => {
        const service = new YouTubeService('test-key');
        const handle = '@testchannel';

        // Mock API Response
        fetchMock.mockResolvedValueOnce({
            ok: true,
            json: async () => ({
                items: [
                    {
                        id: 'UC12345',
                        snippet: {
                            title: 'Test Channel',
                            description: 'A test channel',
                            customUrl: '@testchannel',
                            publishedAt: '2023-01-01T00:00:00Z',
                            thumbnails: { default: { url: 'http://thumb.url' } },
                            country: 'US'
                        },
                        statistics: {
                            viewCount: '1000',
                            subscriberCount: '500',
                            videoCount: '10',
                            hiddenSubscriberCount: false
                        },
                        brandingSettings: {
                            image: { bannerExternalUrl: 'http://banner.url' }
                        },
                        topicDetails: { topicCategories: [] },
                        contentDetails: {}
                    }
                ]
            })
        });

        const channel = await service.getChannelByHandle(handle);

        expect(channel).not.toBeNull();
        expect(channel?.id).toBe('UC12345');
        expect(channel?.customUrl).toBe('@testchannel');
        expect(channel?.title).toBe('Test Channel');

        // Verify the URL called
        const calledUrl = fetchMock.mock.calls[0][0];
        expect(calledUrl).toContain('channels');
        expect(calledUrl).toContain(`forHandle=${encodeURIComponent(handle)}`);
        expect(calledUrl).toContain('key=test-key');
    });

    it('should return null if channel not found', async () => {
        const service = new YouTubeService('test-key');
        const handle = '@nonexistent';

        // Mock API Response
        fetchMock.mockResolvedValueOnce({
            ok: true,
            json: async () => ({
                items: []
            })
        });

        const channel = await service.getChannelByHandle(handle);

        expect(channel).toBeNull();
    });

    it('should handle API errors gracefully', async () => {
        const service = new YouTubeService('test-key');
        const handle = '@error';

        // Mock API Response
        fetchMock.mockResolvedValueOnce({
            ok: false,
            json: async () => ({
                error: { message: 'Some API error' }
            })
        });

        const channel = await service.getChannelByHandle(handle);

        expect(channel).toBeNull();
    });
});
