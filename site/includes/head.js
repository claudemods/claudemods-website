/** Shared <head> tags for every page (JavaScript version of includes/head.php).
 * Set window.PAGE = { page_title: '...' } before loading this file.
 */
(function (w) {
    var P = w.PAGE || {}, h = document.head;
    function add(tag, attrs) { var e = document.createElement(tag); for (var k in attrs) e.setAttribute(k, attrs[k]); h.appendChild(e); return e; }
    if (!document.querySelector('meta[charset]')) add('meta', { charset: 'UTF-8' });
    add('meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' });
    add('meta', { name: 'theme-color', content: '#00568f' });
    document.title = P.page_title || document.title;
    add('link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' });
    add('link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' });
    add('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap' });
    // written with document.write so the stylesheet blocks rendering exactly like the PHP include did (no flash of unstyled page)
    document.write('<link rel="stylesheet" href="' + CM.asset('assets/css/style.css') + '">');
})(window);
