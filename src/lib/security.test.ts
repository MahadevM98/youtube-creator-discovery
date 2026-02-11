import { describe, it, expect } from 'vitest';
import { safeJsonStringify } from './security';

describe('safeJsonStringify', () => {
    it('should correctly stringify simple objects', () => {
        const obj = { name: 'test', value: 123 };
        expect(safeJsonStringify(obj)).toBe('{"name":"test","value":123}');
    });

    it('should escape HTML tags to prevent script injection', () => {
        const malicious = {
            description: '</script><script>alert("XSS")</script>'
        };
        const output = safeJsonStringify(malicious);

        // Ensure < is replaced with \u003c
        expect(output).toContain('\\u003c/script>');
        expect(output).not.toContain('</script>');

        // Ensure it is still valid JSON (ignoring the escape sequence for a moment)
        // JSON.parse handles unicode escapes fine.
        const parsed = JSON.parse(output);
        expect(parsed.description).toBe('</script><script>alert("XSS")</script>');
    });

    it('should handle special characters correctly', () => {
        const special = { text: 'Line\nBreak and "quotes"' };
        const output = safeJsonStringify(special);
        expect(output).toBe('{"text":"Line\\nBreak and \\"quotes\\""}');
    });
});
