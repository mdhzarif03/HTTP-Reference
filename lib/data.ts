export type Item={s:string;t:string;c:string;d:string;p:[string,string][];ex?:string;rel:string[];spec:string;href:string};
export const sl=(x:string)=>x.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const CAT:Record<number,string>={1:'1xx Informational',2:'2xx Successful',3:'3xx Redirection',4:'4xx Client Error',5:'5xx Server Error'};
const sc=(n:number,ph:string,d:string,use:string,rel:number[],spec:string,hd='',ex?:string):Item=>({s:String(n),t:`${n} ${ph}`,c:CAT[Math.floor(n/100)],d,p:[['Common uses',use],...(hd?[['Relevant headers',hd] as [string,string]]:[])],ex,rel:rel.map(r=>'/status-codes/'+r),spec,href:'/status-codes/'+n});
const R='RFC 9110 §';
export const STATUS:Item[]=[
sc(100,'Continue','The initial part of the request was received and the client should continue (or ignore this if the request is already finished).','Client sends Expect: 100-continue before a large body to learn whether the server will accept it.',[101,417 as number].slice(0,1),R+'15.2.1','Expect'),
sc(101,'Switching Protocols','The server is switching to the protocol named in the request\'s Upgrade header.','Upgrading an HTTP/1.1 connection to WebSocket.',[100],R+'15.2.2','Upgrade, Connection','GET /chat HTTP/1.1\nHost: example.com\nUpgrade: websocket\nConnection: Upgrade\n\nHTTP/1.1 101 Switching Protocols\nUpgrade: websocket\nConnection: Upgrade'),
sc(200,'OK','The request succeeded. The meaning of the content depends on the method used.','GET returns the resource; POST returns the result of the action.',[201,204],R+'15.3.1','Content-Type, Content-Length'),
sc(201,'Created','The request succeeded and one or more new resources were created.','Typical response to POST (or PUT) that creates a resource.',[200,202],R+'15.3.2','Location, ETag','HTTP/1.1 201 Created\nLocation: /users/42\nContent-Type: application/json\n\n{"id":42}'),
sc(202,'Accepted','The request was accepted for processing, but processing has not been completed.','Asynchronous jobs; the response should point to a way to check status.',[200,201],R+'15.3.3','Location'),
sc(204,'No Content','The request succeeded and there is no content to send in the response body.','Successful DELETE or PUT/PATCH where no body is needed.',[200,205 as number].slice(0,1),R+'15.3.5'),
sc(206,'Partial Content','The server is delivering only part of the resource, as requested with a Range header.','Resumable downloads, video seeking.',[200,416 as number].slice(0,1),R+'15.3.7','Content-Range, Accept-Ranges','GET /video.mp4 HTTP/1.1\nRange: bytes=0-1023\n\nHTTP/1.1 206 Partial Content\nContent-Range: bytes 0-1023/146515'),
sc(301,'Moved Permanently','The target resource has been assigned a new permanent URI. Clients may change POST to GET when following it; use 308 to forbid that.','Permanent URL changes, HTTP→HTTPS or domain migrations.',[302,308],R+'15.4.2','Location','HTTP/1.1 301 Moved Permanently\nLocation: https://example.com/new'),
sc(302,'Found','The resource temporarily resides under a different URI. Clients may change POST to GET; use 307 to forbid that.','Temporary redirects, e.g. after login.',[301,303,307],R+'15.4.3','Location'),
sc(303,'See Other','The server redirects the client to a different resource, to be retrieved with GET.','Redirect after a POST (Post/Redirect/Get pattern).',[302,307],R+'15.4.4','Location'),
sc(304,'Not Modified','A conditional GET or HEAD found the resource unchanged, so no body is sent and the cached copy can be reused.','Cache revalidation with If-None-Match or If-Modified-Since.',[200,412],R+'15.4.5','ETag, Cache-Control, Vary','GET /app.css HTTP/1.1\nIf-None-Match: "v1"\n\nHTTP/1.1 304 Not Modified\nETag: "v1"'),
sc(307,'Temporary Redirect','Like 302, but the client must repeat the request with the same method and body.','Temporary redirect of POST/PUT requests.',[302,308],R+'15.4.8','Location'),
sc(308,'Permanent Redirect','Like 301, but the client must repeat the request with the same method and body.','Permanent redirect of non-GET endpoints.',[301,307],R+'15.4.9','Location'),
sc(400,'Bad Request','The server cannot or will not process the request due to something perceived as a client error (malformed syntax, invalid framing, etc.).','Malformed JSON, invalid parameters.',[422,415],R+'15.5.1'),
sc(401,'Unauthorized','The request lacks valid authentication credentials. The response must include a WWW-Authenticate header.','Missing or expired token; despite the name it concerns authentication.',[403],R+'15.5.2','WWW-Authenticate','HTTP/1.1 401 Unauthorized\nWWW-Authenticate: Bearer realm="api"'),
sc(403,'Forbidden','The server understood the request but refuses to fulfil it; re-authenticating will not help.','Authenticated user lacks permission.',[401,404],R+'15.5.4'),
sc(404,'Not Found','The origin server did not find a current representation of the target resource, or will not disclose that one exists.','Unknown URL; deliberately hiding private resources.',[410,403],R+'15.5.5'),
sc(405,'Method Not Allowed','The method is known but not supported by the target resource. The response must include an Allow header.','POST to a read-only endpoint.',[501,404],R+'15.5.6','Allow','HTTP/1.1 405 Method Not Allowed\nAllow: GET, HEAD'),
sc(409,'Conflict','The request conflicts with the current state of the target resource.','Edit conflicts, duplicate unique keys.',[412,422],R+'15.5.10'),
sc(410,'Gone','The target resource is no longer available at the origin and this is likely permanent.','Intentionally removed content.',[404],R+'15.5.11'),
sc(412,'Precondition Failed','One or more conditions in the request headers (e.g. If-Match) evaluated to false.','Optimistic concurrency with ETag and If-Match.',[304,409],R+'15.5.13','If-Match, If-Unmodified-Since, ETag'),
sc(413,'Content Too Large','The request content is larger than the server is willing or able to process.','Upload exceeds size limit.',[400],R+'15.5.14','Retry-After'),
sc(415,'Unsupported Media Type','The content format or content coding of the request is not supported by the target resource.','Sending XML to a JSON-only endpoint.',[400,422],R+'15.5.16','Content-Type, Accept'),
sc(422,'Unprocessable Content','The content is syntactically correct and of a supported type, but its instructions could not be processed.','Semantic validation errors on well-formed JSON.',[400,409],R+'15.5.21'),
sc(429,'Too Many Requests','The user has sent too many requests in a given time ("rate limiting"). Defined in RFC 6585.','API rate limits.',[503],'RFC 6585 §4','Retry-After','HTTP/1.1 429 Too Many Requests\nRetry-After: 60'),
sc(500,'Internal Server Error','The server encountered an unexpected condition that prevented it from fulfilling the request.','Unhandled exception.',[502,503],R+'15.6.1'),
sc(501,'Not Implemented','The server does not support the functionality required to fulfil the request, e.g. an unrecognised method.','Unknown request method.',[405],R+'15.6.2'),
sc(502,'Bad Gateway','A gateway or proxy received an invalid response from an inbound server.','Reverse proxy cannot get a valid reply from the app server.',[503,504],R+'15.6.3'),
sc(503,'Service Unavailable','The server is currently unable to handle the request, e.g. overload or maintenance.','Maintenance windows, overload.',[502,504,429],R+'15.6.4','Retry-After'),
sc(504,'Gateway Timeout','A gateway or proxy did not receive a timely response from an upstream server.','Slow upstream behind a proxy.',[502,503],R+'15.6.5'),
];
const m=(n:string,spec:string,d:string,safe:string,idem:string,cache:string,body:string,use:string,mis:string,ex:string,rel:string[]):Item=>({s:n.toLowerCase(),t:n,c:safe==='Yes'?'Safe':'Unsafe',d,p:[['Safe',safe],['Idempotent',idem],['Cacheable',cache],['Request body',body],['Typical use',use],['Common mistake',mis]],ex,rel:rel.map(r=>'/methods/'+r),spec,href:'/methods/'+n.toLowerCase()});
export const METHODS:Item[]=[
m('GET',R+'9.3.1','Requests a representation of the target resource. Requests using GET should only retrieve data.','Yes','Yes','Yes','No defined semantics','Fetching pages, API reads.','Putting state-changing actions behind GET, or relying on a request body.','GET /users/42 HTTP/1.1\nHost: api.example.com\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{"id":42}',['head','post']),
m('HEAD',R+'9.3.2','Identical to GET but the server must not send content in the response; headers should match GET.','Yes','Yes','Yes','No defined semantics','Checking size, type or freshness without downloading.','Expecting a body, or headers inconsistent with GET.','HEAD /file.zip HTTP/1.1\nHost: example.com\n\nHTTP/1.1 200 OK\nContent-Length: 10485760',['get']),
m('POST',R+'9.3.3','Asks the target resource to process the enclosed content according to its own semantics.','No','No','Only with explicit freshness info (rarely used)','Yes','Creating resources, form submission, actions.','Retrying blindly and creating duplicates; use idempotency keys.','POST /users HTTP/1.1\nContent-Type: application/json\n\n{"name":"Ada"}\n\nHTTP/1.1 201 Created\nLocation: /users/43',['put','patch']),
m('PUT',R+'9.3.4','Replaces the state of the target resource with the enclosed representation.','No','Yes','No','Yes','Full replacement or creation at a known URL.','Sending a partial document (use PATCH).','PUT /users/43 HTTP/1.1\nContent-Type: application/json\n\n{"name":"Ada","email":"ada@example.com"}\n\nHTTP/1.1 204 No Content',['patch','post']),
m('PATCH','RFC 5789','Applies a partial modification to a resource.','No','Not guaranteed (depends on patch format)','Rarely','Yes','Partial updates.','Assuming idempotency; ignoring the patch media type (e.g. application/merge-patch+json, RFC 7396).','PATCH /users/43 HTTP/1.1\nContent-Type: application/merge-patch+json\n\n{"email":"new@example.com"}\n\nHTTP/1.1 200 OK',['put']),
m('DELETE',R+'9.3.5','Removes the association between the target resource and its current functionality.','No','Yes','No','No defined semantics','Deleting resources.','Returning 404 on a repeated delete and treating it as failure.','DELETE /users/43 HTTP/1.1\n\nHTTP/1.1 204 No Content',['get']),
m('OPTIONS',R+'9.3.7','Describes the communication options for the target resource.','Yes','Yes','No','Optional','Discovering Allow, and CORS preflight.','Not answering preflights with the needed Access-Control-* headers.','OPTIONS /users HTTP/1.1\n\nHTTP/1.1 204 No Content\nAllow: GET, POST, OPTIONS',['get']),
m('CONNECT',R+'9.3.6','Establishes a tunnel to the server identified by the target, typically through a proxy.','No','No','No','No defined semantics','HTTPS through a forward proxy.','Allowing open tunnels to arbitrary ports on a proxy.','CONNECT example.com:443 HTTP/1.1\nHost: example.com:443\n\nHTTP/1.1 200 Connection Established',['options']),
m('TRACE',R+'9.3.8','Performs a message loop-back test along the path to the target resource.','Yes','Yes','No','No','Diagnostics.','Leaving it enabled; it is usually disabled for security reasons.','TRACE / HTTP/1.1\nHost: example.com',['get']),
];
const h=(n:string,c:string,st:string,d:string,syn:string,ex:string,ctx:string,rel:string[],sec:string,spec:string):Item=>({s:sl(n),t:n,c,d,p:[['Status',st],['Context',ctx],['Syntax',syn],['Example',ex],['Security',sec]],rel:rel.map(r=>'/headers/'+sl(r)),spec,href:'/headers/'+sl(n)});
export const HEADERS:Item[]=[
h('Content-Type','Representation','Standard','Indicates the media type of the content.','Content-Type: <media-type>[; charset=<charset>]','Content-Type: application/json; charset=utf-8','Request and response',['Accept','X-Content-Type-Options'],'Wrong types enable MIME sniffing attacks; pair with nosniff.',R+'8.3'),
h('Accept','Request','Standard','Lists the media types the client can handle (proactive content negotiation).','Accept: <type>/<subtype>[;q=<weight>], ...','Accept: application/json, text/html;q=0.8','Request',['Content-Type','Vary'],'None specific.',R+'12.5.1'),
h('Authorization','Authentication','Standard','Carries credentials to authenticate the client with a server.','Authorization: <scheme> <credentials>','Authorization: Bearer <token>','Request',['Cookie'],'Send only over HTTPS; never log or put in URLs.',R+'11.6.2'),
h('Cache-Control','Caching','Standard','Directives controlling caching in requests and responses.','Cache-Control: <directive>[=<value>], ...','Cache-Control: public, max-age=31536000, immutable','Request and response',['ETag','Vary'],'Use private/no-store for personalised or sensitive responses.','RFC 9111 §5.2'),
h('ETag','Caching','Standard','An opaque validator identifying a specific version of a resource.','ETag: [W/]"<value>"','ETag: "33a64df5"','Response',['Cache-Control'],'Avoid values that leak internal information.',R+'8.8.3'),
h('Host','Request','Standard','Identifies the host and port of the target URI; required in HTTP/1.1 requests.','Host: <host>[:<port>]','Host: example.com','Request',['Origin'],'Validate against an allow-list to prevent host-header injection.',R+'7.2'),
h('Origin','CORS','Standard','Indicates the origin (scheme, host, port) that initiated the request.','Origin: <scheme>://<host>[:<port>]','Origin: https://app.example.com','Request',['Access-Control-Allow-Origin'],'Check it server-side for CSRF/CORS decisions.','RFC 6454; WHATWG Fetch'),
h('Referer','Request','Standard','The URL of the page that linked to the request. The misspelling is historical.','Referer: <url>','Referer: https://example.com/page','Request',['Origin'],'May leak URLs; control with Referrer-Policy.',R+'10.1.3'),
h('Set-Cookie','Response','Standard','Sends a cookie from the server to the user agent.','Set-Cookie: <name>=<value>[; attributes]','Set-Cookie: sid=abc; Path=/; HttpOnly; Secure; SameSite=Lax','Response',['Cookie'],'Use HttpOnly, Secure and SameSite for session cookies.','RFC 6265'),
h('Cookie','Request','Standard','Contains stored cookies the client sends back to the server.','Cookie: <name>=<value>; <name>=<value>','Cookie: sid=abc','Request',['Set-Cookie'],'Cookies are sent automatically; defend against CSRF.','RFC 6265'),
h('Location','Response','Standard','Indicates the URI to redirect to or the URI of a newly created resource.','Location: <uri-reference>','Location: /users/43','Response (3xx, 201)',['Content-Type'],'Validate redirect targets to prevent open redirects.',R+'10.2.2'),
h('User-Agent','Request','Standard','Identifies the client software making the request.','User-Agent: <product>/<version> ...','User-Agent: curl/8.5.0','Request',['Accept'],'Easily spoofed; do not use for security decisions.',R+'10.1.5'),
h('Vary','Caching','Standard','Lists request headers that influenced the response, so caches key on them.','Vary: <header>, ... | *','Vary: Accept-Encoding, Accept','Response',['Accept','Cache-Control'],'Missing Vary can cause caches to serve the wrong variant.',R+'12.5.5'),
h('Access-Control-Allow-Origin','CORS','Standard','Indicates whether the response can be shared with code from the given origin.','Access-Control-Allow-Origin: * | <origin>','Access-Control-Allow-Origin: https://app.example.com','Response',['Origin'],'* cannot be used with credentials; do not reflect arbitrary origins.','WHATWG Fetch'),
h('Content-Security-Policy','Security','Standard','Declares which sources of content the browser may load, mitigating XSS.','Content-Security-Policy: <directive> <sources>; ...','Content-Security-Policy: default-src \'self\'; object-src \'none\'','Response',['X-Content-Type-Options'],'Avoid unsafe-inline and unsafe-eval where possible.','W3C CSP Level 3'),
h('X-Content-Type-Options','Security','Non-standard (de facto; defined in WHATWG Fetch)','With value nosniff, tells browsers not to guess the MIME type.','X-Content-Type-Options: nosniff','X-Content-Type-Options: nosniff','Response',['Content-Type'],'Recommended on all responses.','WHATWG Fetch'),
h('Strict-Transport-Security','Security','Standard','Tells browsers to only use HTTPS for this host.','Strict-Transport-Security: max-age=<seconds>[; includeSubDomains][; preload]','Strict-Transport-Security: max-age=63072000; includeSubDomains','Response',['Location'],'Only honoured over HTTPS; test before enabling preload.','RFC 6797'),
];
const mt=(t:string,e:string,c:string,tx:string,d:string,spec:string,note:string):Item=>({s:sl(t),t,c,d,p:[['Extension',e],['Format',tx],['Browser notes',note]],rel:[],spec,href:'/mime-types/'+sl(t)});
export const MIMES:Item[]=[
mt('application/json','.json','Application','Textual','JSON data; the default format for web APIs.','RFC 8259','No charset parameter is defined; always UTF-8.'),
mt('application/pdf','.pdf','Application','Binary','Portable Document Format.','RFC 8118','Rendered inline by most browsers.'),
mt('application/octet-stream','(any)','Application','Binary','Arbitrary binary data; the default for unknown types.','RFC 2046 §4.5.1','Browsers typically download it.'),
mt('application/x-www-form-urlencoded','(none)','Application','Textual','Default HTML form encoding: key=value pairs joined by &.','WHATWG URL Standard','Used by forms without enctype.'),
mt('text/html','.html .htm','Text','Textual','HTML documents.','WHATWG HTML Standard','Specify charset or use a meta tag.'),
mt('text/css','.css','Text','Textual','Cascading Style Sheets.','RFC 2318','Browsers may refuse stylesheets with wrong type in strict mode.'),
mt('text/javascript','.js .mjs','Text','Textual','JavaScript source; the standard type.','RFC 9239','Module scripts require a JavaScript MIME type.'),
mt('text/plain','.txt','Text','Textual','Plain text.','RFC 2046 §4.1.3','Shown as text, not interpreted.'),
mt('image/png','.png','Image','Binary','Portable Network Graphics.','RFC 2083 / W3C PNG','Supported everywhere.'),
mt('image/jpeg','.jpg .jpeg','Image','Binary','JPEG images.','RFC 2046 §4.2','Supported everywhere.'),
mt('image/svg+xml','.svg','Image','Textual','Scalable Vector Graphics (XML).','W3C SVG; IANA registry','Can contain scripts; sanitise user uploads.'),
mt('image/webp','.webp','Image','Binary','WebP images.','IANA registry','Supported by all current major browsers.'),
mt('audio/mpeg','.mp3','Audio','Binary','MP3 audio.','RFC 3003','Widely supported.'),
mt('video/mp4','.mp4','Video','Binary','MP4 container.','RFC 4337','Supports range requests for seeking.'),
mt('font/woff2','.woff2','Font','Binary','Web Open Font Format 2.','RFC 8081','Preferred web font format.'),
mt('multipart/form-data','(none)','Multipart','Mixed','Form submissions with files; parts separated by a boundary.','RFC 7578','Boundary is set automatically by the browser.'),
];
export const SECTIONS:Record<string,{title:string;desc:string;items:Item[]}>={
'status-codes':{title:'Status Codes',desc:'Three-digit codes describing the result of an HTTP request.',items:STATUS},
methods:{title:'Methods',desc:'Request methods and their semantics: safety, idempotency and cacheability.',items:METHODS},
headers:{title:'Headers',desc:'Standard and common HTTP header fields.',items:HEADERS},
'mime-types':{title:'MIME Types',desc:'Media types used in Content-Type and Accept.',items:MIMES}};
export const TOOLS=[
{s:'status-lookup',t:'Status Code Lookup',d:'Enter a status code to see its documentation.'},
{s:'url-parser',t:'URL Parser',d:'Break a URL into scheme, host, port, path, query and fragment.'},
{s:'cache-control-builder',t:'Cache-Control Builder',d:'Pick directives and generate a Cache-Control header.'},
{s:'cookie-builder',t:'Cookie Builder',d:'Configure attributes and generate a Set-Cookie header.'}];
export const ALL:Item[]=[...STATUS,...METHODS,...HEADERS,...MIMES,...TOOLS.map(x=>({s:x.s,t:x.t,c:'Tool',d:x.d,p:[],rel:[],spec:'',href:'/tools/'+x.s}))];
export const sectionOf=(href:string)=>href.split('/')[1];
export const sum=(d:string)=>d.split(/(?<=\.)\s/)[0];
