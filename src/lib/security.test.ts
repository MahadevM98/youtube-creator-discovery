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
        it('should return trimmed key for valid input', () => {
            const validKey = 'AIzaSyA_ValidKey1234567890abcdefABCDEFG';
            expect(validateApiKey(validKey)).toBe(validKey);
            expect(validateApiKey(`  ${validKey}  `)).toBe(validKey);
        });

        it('should throw error if key is empty', () => {
            expect(() => validateApiKey('')).toThrow('API Key is required');
        });

        it('should throw error if key does not start with AIza', () => {
            const invalidKey = 'BIzaSyA_InvalidKey1234567890abcdefABCDE';
            expect(() => validateApiKey(invalidKey)).toThrow('Invalid API Key: Must start with "AIza"');
        });

        it('should throw error if key length is not 39', () => {
            const shortKey = 'AIzaShort';
            expect(() => validateApiKey(shortKey)).toThrow(/Invalid API Key: Must be exactly 39 characters/);

            const longKey = 'AIzaLongKey' + 'a'.repeat(50);
            expect(() => validateApiKey(longKey)).toThrow(/Invalid API Key: Must be exactly 39 characters/);
        });

        it('should throw error if key contains invalid characters', () => {
            const invalidCharsKey = 'AIzaSyA_InvalidKey1234567890abcdefABCD$';
            expect(() => validateApiKey(invalidCharsKey)).toThrow('Invalid API Key: Contains invalid characters');
        });
    });
});
