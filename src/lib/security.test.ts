import { describe, it, expect } from 'vitest';
import { safeJsonStringify } from './security';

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
});
