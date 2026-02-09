import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { YouTubeService } from './youtube';

// Mock global fetch
const fetchMock = vi.fn();
global.fetch = fetchMock;

describe('YouTubeService Timeout', () => {
    beforeEach(() => {
        vi.useFakeTimers();
        fetchMock.mockReset();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('should throw an error if the request times out', async () => {
        const service = new YouTubeService('test-key');

        // Mock fetch to simulate a hanging request, BUT respect the abort signal
        fetchMock.mockImplementation((_url, options) => {
            return new Promise((_resolve, reject) => {
                if (options?.signal) {
                    if (options.signal.aborted) {
                        reject(new DOMException('The user aborted a request.', 'AbortError'));
                    } else {
                        options.signal.addEventListener('abort', () => {
                            const error = new Error('The user aborted a request.');
                            error.name = 'AbortError';
                            reject(error);
                        });
                    }
                }
                // Never resolve if not aborted
            });
        });

        const searchPromise = service.searchChannels({ q: 'test' });

        // Fast-forward time past the default timeout (10s)
        vi.advanceTimersByTime(11000);

        await expect(searchPromise).rejects.toThrow('Request timed out');
    });

    it('should succeed if the request completes within the timeout', async () => {
        const service = new YouTubeService('test-key');

        // Mock fetch to resolve after 1s
        fetchMock.mockImplementation(() => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve({
                        ok: true,
                        json: async () => ({ items: [] })
                    });
                }, 1000);
            });
        });

        const searchPromise = service.searchChannels({ q: 'test' });

        // Fast-forward time just enough for the request to complete
        vi.advanceTimersByTime(1000);

        await expect(searchPromise).resolves.not.toThrow();
    });
});
