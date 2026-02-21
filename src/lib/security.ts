/**
 * Sanitizes a value for CSV export to prevent formula injection (CSV Injection).
 * If a string value starts with =, +, -, or @, it prepends a single quote.
 * This forces Excel to treat the cell as text.
 *
 * @param value The value to sanitize
 * @returns The sanitized value
 */
export function sanitizeForCsv(value: unknown): unknown {
    if (typeof value === 'string') {
        // Regex checks for strings starting with =, +, -, @, Tab, or CR
        if (/^[=+\-@\t\r]/.test(value)) {
            return `'${value}`;
        }
    }
    return value;
}

/**
 * Validates and sanitizes a search query.
 *
 * @param query The raw search query
 * @param maxLength Maximum allowed length (default 500)
 * @returns The sanitized query
 * @throws Error if the query is too long
 */
export function validateSearchQuery(query: string, maxLength = 500): string {
    if (!query) return '';

    if (query.length > maxLength) {
        throw new Error('Search query too long');
    }

    // Remove control characters (ASCII 0-31), but keep standard whitespace (Tab, LF, CR)
    // ASCII 0-31: \x00-\x1F
    // \x09 (Tab), \x0A (LF), \x0D (CR) are allowed.
    // So remove \x00-\x08, \x0B, \x0C, \x0E-\x1F.
    // Also remove \x7F (DEL).
    // eslint-disable-next-line no-control-regex
    return query.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
}

/**
 * Safely stringifies a JSON object for use in dangerouslySetInnerHTML (e.g., JSON-LD).
 * Escapes HTML entities to prevent XSS.
 *
 * @param value The value to stringify
 * @returns The safe JSON string
 */
export function safeJsonStringify(value: unknown): string {
    const json = JSON.stringify(value);
    if (!json) return '';
    return json.replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
}

/**
 * Validates a Google API Key format.
 * Google API keys typically start with 'AIza' and are 39 characters long.
 * They contain alphanumeric characters, underscores, and hyphens.
 *
 * @param apiKey The API key to validate
 * @throws Error with specific message if the key is invalid
 */
export function validateApiKey(apiKey: string): void {
    if (!apiKey) {
        throw new Error('API Key is required');
    }

    // Check prefix
    if (!apiKey.startsWith('AIza')) {
        throw new Error('Invalid API Key: Must start with "AIza"');
    }

    // Check length
    if (apiKey.length !== 39) {
        throw new Error('Invalid API Key: Must be exactly 39 characters');
    }

    // Check characters (base64url safe: A-Z, a-z, 0-9, -, _)
    if (!/^[A-Za-z0-9_-]+$/.test(apiKey)) {
        throw new Error('Invalid API Key: Contains invalid characters');
    }
}
