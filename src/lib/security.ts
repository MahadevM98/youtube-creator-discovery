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
        // Regex checks for strings starting with =, +, -, or @
        if (/^[=+\-@]/.test(value)) {
            return `'${value}`;
        }
    }
    return value;
}
