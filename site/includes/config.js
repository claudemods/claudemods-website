/** Copyright (c) 2023-2026 claudemods
 * Shared settings for every page (JavaScript version of includes/config.php).
 * Change a value here once and it updates everywhere.
 */
(function (w) {
    var CM = w.CM = w.CM || {};
    CM.vars = { site_version: "v4.5", copyright: "Copyright (c) 2023-2026 claudemods" };

    // Same idea as PHP asset(): a ?v= stamp from the file's modified time (Last-Modified), so a re-uploaded
    // CSS/JS file is fetched fresh instead of served from cache. Falls back to the site version.
    var stamps = {};
    CM.asset = function (p) {
        if (!(p in stamps)) {
            var v = CM.vars.site_version || '1';
            try {
                var x = new XMLHttpRequest(); x.open('HEAD', p, false); x.send();
                var lm = x.getResponseHeader('Last-Modified');
                if (x.status === 200 && lm) v = String(Math.floor(new Date(lm).getTime() / 1000));
            } catch (e) { /* offline or file:// - keep the version stamp */ }
            stamps[p] = v;
        }
        return p + '?v=' + encodeURIComponent(stamps[p]);
    };
    CM.script = function (p) { document.write('<script src="' + CM.asset(p) + '"><\/script>'); };

    // date() in Europe/London, like claudemodsnews.php (date_default_timezone_set('Europe/London'))
    CM.ukTime = function () {
        var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(new Date()), o = {};
        p.forEach(function (x) { o[x.type] = x.value; });
        return o.day + '-' + o.month + '-' + o.year + ' ' + o.hour + ':' + o.minute + ':' + o.second;
    };
    CM.year = function () { return new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric' }).format(new Date()); };

    // fill every <span data-cm="name"> (the places where the PHP pages echoed a variable)
    function fill() {
        var P = w.PAGE || {};
        document.querySelectorAll('[data-cm]').forEach(function (n) {
            var k = n.getAttribute('data-cm'), v = k === 'uktime' ? CM.ukTime() : k === 'year' ? CM.year() : (k in P ? P[k] : CM.vars[k]);
            if (v !== undefined) n.textContent = v;
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})(window);
