import { describe, it, expect } from 'vitest';
import { safeJsonStringify, sanitizeForCsv, validateSearchQuery, validateGoogleApiKey } from './security';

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
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            expect(validateSearchQuery(null as any)).toBe('');
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            expect(validateSearchQuery(undefined as any)).toBe('');
        });

        it('should throw error if query exceeds maxLength', () => {
            const longString = 'a'.repeat(501);
            expect(() => validateSearchQuery(longString)).toThrow('Search query too long');
        });

        it('should throw error if query exceeds custom maxLength', () => {
            expect(() => validateSearchQuery('abc', 2)).toThrow('Search query too long');
        });

        it('should remove control characters', () => {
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

    describe('validateGoogleApiKey', () => {
        it('should validate correct API key', () => {
            const validKey = 'AIzaSyD_EXAMPLE_KEY_1234567890123456789';
            expect(validKey.length).toBe(39);
            expect(validateGoogleApiKey(validKey)).toBe(true);
        });

        it('should invalidate key with wrong prefix', () => {
            expect(validateGoogleApiKey('BIzaSyD_EXAMPLE_KEY_1234567890123456789')).toBe(false);
        });

        it('should invalidate key that is too short', () => {
            expect(validateGoogleApiKey('AIzaSyD_EXAMPLE')).toBe(false);
        });

        it('should invalidate key that is too long', () => {
            expect(validateGoogleApiKey('AIzaSyD_EXAMPLE_KEY_12345678901234567890')).toBe(false);
        });

        it('should invalidate key with invalid characters', () => {
            expect(validateGoogleApiKey('AIzaSyD_EXAMPLE_KEY_123456789012345678!')).toBe(false); // ! is invalid
            expect(validateGoogleApiKey('AIzaSyD_EXAMPLE_KEY_123456789012345678 ')).toBe(false); // space is invalid
        });

        it('should invalidate empty or null key', () => {
            expect(validateGoogleApiKey('')).toBe(false);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            expect(validateGoogleApiKey(null as any)).toBe(false);
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            expect(validateGoogleApiKey(undefined as any)).toBe(false);
        });
    });
});
