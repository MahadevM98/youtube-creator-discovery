import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { YouTubeService } from '../services/youtube';

// Mock global fetch
const fetchMock = vi.fn();
global.fetch = fetchMock;

describe('YouTubeService Body Timeout', () => {
    beforeEach(() => {
        vi.useFakeTimers();
        fetchMock.mockReset();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('should throw an error if the body read times out', async () => {
        const service = new YouTubeService('test-key');

        // Mock fetch to resolve headers immediately, but body hangs
        fetchMock.mockImplementation((_url, options) => {
            return Promise.resolve({
                ok: true,
                status: 200,
                json: async () => {
                    return new Promise((resolve, reject) => {
                        // If signal is aborted, reject immediately
                        if (options?.signal?.aborted) {
                           return reject(new DOMException('The user aborted a request.', 'AbortError'));
                        }
                        options?.signal?.addEventListener('abort', () => {
                           reject(new DOMException('The user aborted a request.', 'AbortError'));
                        });
                        // Hang forever (unless aborted)
                    });
                }
            });
        });

        const searchPromise = service.searchChannels({ q: 'test' });

        // Allow fetch to resolve headers (flush microtasks)
        // We need enough ticks for fetchWithTimeout to resume and call clearTimeout
        await vi.waitUntil(() => fetchMock.mock.results.length > 0);
        await Promise.resolve();
        await Promise.resolve();
        await Promise.resolve();

        // Advance timers past the timeout (10s)
        vi.advanceTimersByTime(11000);

        // Expect the promise to reject with timeout error.
        await expect(searchPromise).rejects.toThrow('Request timed out');
    }, 1000);
});
