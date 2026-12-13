# Security Policy

## Supported versions

Only the latest release on the default branch receives security fixes.

## Reporting a vulnerability

Please **do not open a public issue** for security problems. Use GitHub's **[private vulnerability reporting](../../security/advisories/new)** (Security tab → *Report a vulnerability*), or email **[INSERT CONTACT EMAIL]**.

Include a description, reproduction steps, affected version/URL and impact. You can expect an acknowledgement within 7 days and a status update as the fix progresses. We ask that you allow reasonable time to fix the issue before public disclosure, and we will credit reporters who wish to be named.

## Scope and design notes

HTTP Reference is a static site. The developer tools (URL parser, Cache-Control and Cookie builders, status lookup) run **entirely in the browser**; user input is never sent to a server. Favorites, recent pages and theme are stored in `localStorage`. Reports about XSS, unsafe handling of tool input, service-worker cache issues or vulnerable dependencies are in scope.

Content inaccuracies are not security issues; please use the *Content correction* template instead.
