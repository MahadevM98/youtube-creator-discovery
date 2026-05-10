## 2025-02-18 - XSS in dangerouslySetInnerHTML
**Vulnerability:** Raw HTML content from blog posts was rendered using dangerouslySetInnerHTML without sanitization, leading to a Cross-Site Scripting (XSS) vulnerability.
**Learning:** Even though content may come from an internal CMS or static file, any use of dangerouslySetInnerHTML must be accompanied by a sanitization process.
**Prevention:** Always use DOMPurify.sanitize() when rendering HTML content in React via dangerouslySetInnerHTML.
