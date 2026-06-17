import { describe, it, expect, vi, beforeEach } from 'vitest';
import { YouTubeService } from './youtube';

// Mock global fetch
const fetchMock = vi.fn();
global.fetch = fetchMock;

describe('YouTubeService Security', () => {
    beforeEach(() => {
        fetchMock.mockReset();
        // Default response for fetch
        fetchMock.mockResolvedValue({
            ok: true,
            json: async () => ({ items: [] })
        });
    });

    it('should sanitize pipe operator in specific mode (prevent OR logic bypass)', async () => {
        const service = new YouTubeService('test-key');
        await service.searchChannels({
            q: 'cat | dog',
            mode: 'specific'
        });

        const callUrl = new URL(fetchMock.mock.calls[0][0] as string);
        const q = callUrl.searchParams.get('q');

        // In specific mode, we expect AND logic (spaces), not OR logic (pipes).
        // If the implementation is vulnerable, it will contain '|'.
        // If fixed, it should NOT contain '|'.
        expect(q).not.toContain('|');
        expect(q).toBe('cat dog'); // Should replace pipe with space
    });

    it('should throw error for overly long queries', async () => {
        const service = new YouTubeService('test-key');
        const longQuery = 'a'.repeat(501);

        // Service should now throw an error
        await expect(service.searchChannels({
            q: longQuery
        })).rejects.toThrow('Search query too long');
    });
});
