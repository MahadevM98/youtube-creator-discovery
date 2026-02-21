import { describe, it, expect } from 'vitest';
import { safeJsonStringify, sanitizeForCsv, validateSearchQuery, validateApiKey } from './security';

describe('security', () => {
    describe('safeJsonStringify', () => {
        it('should escape <script> tags', () => {
            const data = {
                key: '</script><script>alert("XSS")</script>'
            };
            const json = safeJsonStringify(data);
            expect(json).not.toContain('</script>');
            expect(json).toContain('\\u003c/script\\u003e');
        });

        it('should generally behave like JSON.stringify for safe input', () => {
            const data = { key: 'value' };
            expect(safeJsonStringify(data)).toBe(JSON.stringify(data));
        });
    });

    describe('sanitizeForCsv', () => {
        it('should escape strings starting with =', () => {
            expect(sanitizeForCsv('=SUM(A1:B1)')).toBe("'=SUM(A1:B1)");
        });

        it('should escape strings starting with +', () => {
            expect(sanitizeForCsv('+1+2')).toBe("'+1+2");
        });

        it('should escape strings starting with -', () => {
            expect(sanitizeForCsv('-1-2')).toBe("'-1-2");
        });

        it('should escape strings starting with @', () => {
            expect(sanitizeForCsv('@handle')).toBe("'@handle");
        });

        it('should escape strings starting with Tab', () => {
            expect(sanitizeForCsv('\tMalicious')).toBe("'\tMalicious");
        });

        it('should escape strings starting with Carriage Return', () => {
            expect(sanitizeForCsv('\rMalicious')).toBe("'\rMalicious");
        });

        it('should not escape safe strings', () => {
            expect(sanitizeForCsv('safe string')).toBe('safe string');
        });

        it('should not escape non-string values', () => {
            expect(sanitizeForCsv(123)).toBe(123);
            expect(sanitizeForCsv(null)).toBe(null);
            expect(sanitizeForCsv(undefined)).toBe(undefined);
        });
    });

    describe('validateSearchQuery', () => {
        it('should return empty string for null/undefined/empty input', () => {
            // @ts-expect-error Testing runtime check if TS doesn't catch it or for empty string
            expect(validateSearchQuery('')).toBe('');
            // @ts-expect-error Testing potentially unsafe input
            expect(validateSearchQuery(null)).toBe('');
            // @ts-expect-error Testing potentially unsafe input
            expect(validateSearchQuery(undefined)).toBe('');
        });

        it('should throw error if query exceeds maxLength', () => {
            const longString = 'a'.repeat(501);
            expect(() => validateSearchQuery(longString)).toThrow('Search query too long');
        });

        it('should throw error if query exceeds custom maxLength', () => {
            expect(() => validateSearchQuery('abc', 2)).toThrow('Search query too long');
        });

        it('should remove control characters', () => {
            // \x00 is NULL, \x1F is Unit Separator. Both should be removed.
            const input = 'a\x00b\x1Fc';
            expect(validateSearchQuery(input)).toBe('abc');
        });

        it('should preserve allowed whitespace (Tab, LF, CR)', () => {
            const input = 'a\tb\nc\rd';
            expect(validateSearchQuery(input)).toBe('a\tb\nc\rd');
        });

        it('should handle normal strings correctly', () => {
            const input = 'search query';
            expect(validateSearchQuery(input)).toBe(input);
        });
    });

    describe('validateApiKey', () => {
        it('should allow valid Google API keys', () => {
            const validKey = 'AIzaSyTestKey12345678901234567890123456';
            expect(() => validateApiKey(validKey)).not.toThrow();
        });

        it('should throw if key is missing', () => {
            // @ts-expect-error Testing empty input
            expect(() => validateApiKey('')).toThrow('API Key is required');
        });

        it('should throw if key does not start with AIza', () => {
            const invalidKey = 'BIzaSyTestKey12345678901234567890123456';
            expect(() => validateApiKey(invalidKey)).toThrow('Invalid API Key: Must start with "AIza"');
        });

        it('should throw if key is not exactly 39 characters', () => {
            const shortKey = 'AIzaShortKey';
            const longKey = 'AIzaLongKey1234567890123456789012345678901234567890';
            expect(() => validateApiKey(shortKey)).toThrow('Invalid API Key: Must be exactly 39 characters');
            expect(() => validateApiKey(longKey)).toThrow('Invalid API Key: Must be exactly 39 characters');
        });

        it('should throw if key contains invalid characters', () => {
            const invalidCharKey = 'AIzaSyTestKey1234567890123456789012345$';
            expect(() => validateApiKey(invalidCharKey)).toThrow('Invalid API Key: Contains invalid characters');
        });
    });
});
