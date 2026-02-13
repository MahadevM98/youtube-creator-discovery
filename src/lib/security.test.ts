import { describe, it, expect } from 'vitest';
import { safeJsonStringify, sanitizeForCsv, validateSearchQuery } from './security';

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
        it('should escape values starting with =', () => {
            expect(sanitizeForCsv('=SUM(A1:A2)')).toBe("'=SUM(A1:A2)");
        });

        it('should escape values starting with +', () => {
            expect(sanitizeForCsv('+SUM(A1:A2)')).toBe("'+SUM(A1:A2)");
        });

        it('should escape values starting with -', () => {
            expect(sanitizeForCsv('-SUM(A1:A2)')).toBe("'-SUM(A1:A2)");
        });

        it('should escape values starting with @', () => {
            expect(sanitizeForCsv('@SUM(A1:A2)')).toBe("'@SUM(A1:A2)");
        });

        it('should escape values starting with Tab', () => {
            expect(sanitizeForCsv('\tSUM(A1:A2)')).toBe("'\tSUM(A1:A2)");
        });

        it('should escape values starting with Carriage Return', () => {
            expect(sanitizeForCsv('\rSUM(A1:A2)')).toBe("'\rSUM(A1:A2)");
        });

        it('should not escape safe values', () => {
            expect(sanitizeForCsv('Safe Value')).toBe('Safe Value');
            expect(sanitizeForCsv(123)).toBe(123);
            expect(sanitizeForCsv(null)).toBe(null);
        });
    });

    describe('validateSearchQuery', () => {
        it('should remove control characters', () => {
            const input = 'Hello\x00World';
            expect(validateSearchQuery(input)).toBe('HelloWorld');
        });

        it('should allow standard whitespace', () => {
            const input = 'Hello\tWorld\n';
            expect(validateSearchQuery(input)).toBe('Hello\tWorld\n');
        });

        it('should throw error if query is too long', () => {
            const longQuery = 'a'.repeat(501);
            expect(() => validateSearchQuery(longQuery, 500)).toThrow('Search query too long');
        });
    });
});
