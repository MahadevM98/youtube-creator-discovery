## 2025-02-24 - Fix XSS Vulnerability in Blog Posts
**Vulnerability:** The application was vulnerable to Cross-Site Scripting (XSS) in the blog post rendering logic (`src/pages/BlogPost.tsx`) because it directly injected un-sanitized content into the DOM using `dangerouslySetInnerHTML`.
**Learning:** Even static content from predefined data files must be sanitized when rendered with `dangerouslySetInnerHTML` to protect against potential XSS attacks, especially if the data source might ever change to user-generated input or an external CMS.
**Prevention:** Always use `DOMPurify.sanitize()` when utilizing `dangerouslySetInnerHTML`.
