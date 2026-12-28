/* js/consent.js
 * Consentement cookies (RGPD / APD belge) + Google Analytics.
 * Google Analytics n'est chargé QU'APRÈS un clic sur « Accepter ». « Refuser » est aussi simple qu'« Accepter ».
 * Le choix est gardé 6 mois, puis redemandé. Le lien « Gérer mes cookies » du footer rouvre le bandeau.
 */
(function () {
    var GA_ID = 'G-5QFGNT3V2F';
    var KEY = 'sp-consent';
    var MAX_AGE = 182 * 24 * 3600 * 1000; // 6 mois

    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });

    var loaded = false;
    function loadGA() {
        if (loaded) return;
        loaded = true;
        gtag('consent', 'update', { analytics_storage: 'granted' });
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
        document.head.appendChild(s);
        gtag('js', new Date());
        gtag('config', GA_ID, { cookie_expires: 13 * 30 * 24 * 3600 }); // cookies GA limités à 13 mois
    }
    function clearGACookies() {
        var host = location.hostname.replace(/^www\./, '');
        document.cookie.split(';').forEach(function (c) {
            var name = c.split('=')[0].trim();
            if (/^_ga/.test(name)) {
                ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
                    document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
                });
            }
        });
    }

    function read() {
        try {
            var c = JSON.parse(localStorage.getItem(KEY) || 'null');
            if (c && (c.v === 'granted' || c.v === 'denied') && Date.now() - c.t < MAX_AGE) return c.v;
        } catch (e) {}
        return null;
    }
    function save(v) {
        try { localStorage.setItem(KEY, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
        if (v === 'granted') loadGA();
        else {
            gtag('consent', 'update', { analytics_storage: 'denied' });
            clearGACookies();
        }
    }

    var choice = read();
    if (choice === 'granted') loadGA();

    // ------------------------------------------------------------- Bandeau
    var root = new URL('..', document.currentScript.src).href;
    var STYLE = '#sp-cookie{position:fixed;z-index:9999;left:1rem;right:1rem;bottom:1rem;max-width:26rem;background:#fff;color:#334155;border:1px solid #e2e8f0;border-radius:1.25rem;box-shadow:0 20px 50px -12px rgba(15,23,42,.35);padding:1.25rem 1.25rem 1rem;font:14px/1.55 Inter,system-ui,sans-serif}' +
        '#sp-cookie h2{font:700 15px/1.3 "Plus Jakarta Sans",Inter,sans-serif;color:#0f172a;margin:0 0 .4rem}' +
        '#sp-cookie p{margin:0 0 1rem}#sp-cookie a{color:#4f46e5;text-decoration:underline}' +
        '#sp-cookie .row{display:flex;gap:.5rem}#sp-cookie button{flex:1;border:0;border-radius:999px;padding:.65rem 1rem;font-weight:700;font-size:14px;cursor:pointer}' +
        '#sp-cookie .no{background:#f1f5f9;color:#0f172a}#sp-cookie .no:hover{background:#e2e8f0}#sp-cookie .yes{background:#0f172a;color:#fff}#sp-cookie .yes:hover{background:#1e293b}' +
        'html.dark #sp-cookie{background:#0f172a;color:#cbd5e1;border-color:#1e293b}html.dark #sp-cookie h2{color:#f8fafc}html.dark #sp-cookie a{color:#a5b4fc}' +
        'html.dark #sp-cookie .no{background:#1e293b;color:#f1f5f9}html.dark #sp-cookie .yes{background:#6366f1}' +
        '@media(min-width:640px){#sp-cookie{right:auto;left:1.5rem;bottom:1.5rem}}';

    function show() {
        if (document.getElementById('sp-cookie')) return;
        if (!document.getElementById('sp-cookie-css')) {
            var st = document.createElement('style'); st.id = 'sp-cookie-css'; st.textContent = STYLE; document.head.appendChild(st);
        }
        var box = document.createElement('div');
        box.id = 'sp-cookie';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-live', 'polite');
        box.setAttribute('aria-label', 'Cookies');
        box.innerHTML = '<h2>Un petit cookie ? 🍪</h2>' +
            '<p>J\'utilise Google Analytics pour savoir quelles pages sont lues et améliorer le site. Rien n\'est activé sans votre accord, et vous pouvez changer d\'avis à tout moment via « Gérer mes cookies » en bas de page. <a href="' + root + 'legal.html#cookies">En savoir plus</a></p>' +
            '<div class="row"><button type="button" class="no">Refuser</button><button type="button" class="yes">Accepter</button></div>';
        box.querySelector('.no').addEventListener('click', function () { save('denied'); box.remove(); });
        box.querySelector('.yes').addEventListener('click', function () { save('granted'); box.remove(); });
        document.body.appendChild(box);
    }
    window.SP_cookieSettings = show;

    if (!choice) {
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
    }
})();
