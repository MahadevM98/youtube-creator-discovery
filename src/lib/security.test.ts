import { describe, it, expect } from 'vitest';
import { safeJsonStringify, sanitizeForCsv, validateSearchQuery, validateGoogleApiKey } from './security';

describe('security', () => {
    describe('validateGoogleApiKey', () => {
        it('should accept valid API keys', () => {
            const validKey = 'AIzaSyA_1234567890abcdefghijklmnopqrstU';
            expect(() => validateGoogleApiKey(validKey)).not.toThrow();
        });

        it('should reject empty keys', () => {
            expect(() => validateGoogleApiKey('')).toThrow('API Key is required');
        });

        it('should reject keys not starting with AIza', () => {
            const invalidKey = 'BIzaSyA_1234567890abcdefghijklmnopqrstU';
            expect(() => validateGoogleApiKey(invalidKey)).toThrow('Invalid API Key: Must start with "AIza"');
        });

        it('should reject keys with incorrect length', () => {
            const shortKey = 'AIzaSyA_123';
            expect(() => validateGoogleApiKey(shortKey)).toThrow('Invalid API Key: Must be exactly 39 characters');

            const longKey = 'AIzaSyA_1234567890abcdefghijklmnopqrstuvwxyz';
            expect(() => validateGoogleApiKey(longKey)).toThrow('Invalid API Key: Must be exactly 39 characters');
        });

        it('should reject keys with invalid characters', () => {
            // 39 chars, but includes $
            const invalidCharKey = 'AIzaSyA_1234567890abcdefghijklmnopqrs$1';
            expect(() => validateGoogleApiKey(invalidCharKey)).toThrow('Invalid API Key: Contains invalid characters');
        });
    });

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
});
