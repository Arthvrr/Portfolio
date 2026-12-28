/* js/layout.js
 * Header et footer communs à toutes les pages.
 * ➜ Pour modifier le menu, le footer ou les liens sociaux : c'est ICI, une seule fois pour tout le site.
 *
 * Dans chaque page :
 *   <header id="site-header" class="…" data-accent="indigo"></header>
 *   <script src="js/layout.js"></script>          (../js/layout.js dans formation/)
 *   …
 *   <footer id="site-footer" class="…"></footer>
 *
 * Le header est écrit tout de suite (script synchrone, pas de saut de mise en page),
 * le footer au chargement de la page.
 */
(function () {
    var script = document.currentScript;
    var ROOT = new URL('..', script.src).href; // racine du site, quelle que soit la profondeur de la page

    var NAV = [
        ['portfolio', 'portfolio.html', 'Portefeuille'],
        ['moatpicks', 'moatpicks.html', 'Analyses'],
        ['resources', 'resources.html', 'Ressources'],
        ['articles', 'articles.html', 'Articles'],
        ['formation', 'formation.html', 'Formation'],
        ['about', 'about.html', 'À Propos']
    ];
    var SOCIAL = [
        ['X', 'https://x.com/StocksPickeur', '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 5.964H5.078z" fill="currentColor"/>'],
        ['Instagram', 'https://www.instagram.com/stockspickeur/', '<rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>'],
        ['LinkedIn', 'https://www.linkedin.com/company/stockspickeur', '<path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>']
    ];

    var path = location.pathname;
    var page = (path.split('/').pop() || 'index.html').replace('.html', '') || 'index';
    var current = path.indexOf('/formation/') !== -1 ? 'formation' : page;

    // Indice de connexion (posé par auth-guard.js) : cache les appels « Créer un compte » sans clignotement
    try { if (localStorage.getItem('sp-logged-in') === '1') document.documentElement.classList.add('sp-logged-in'); } catch (e) {}
    var css = document.createElement('style');
    css.textContent = 'html.sp-logged-in .sp-guest-only{display:none!important}';
    document.head.appendChild(css);

    function u(p) { return ROOT + p; }

    // ------------------------------------------------------------------ HEADER
    function renderHeader(el) {
        var accent = el.getAttribute('data-accent') || 'indigo';
        var hover = accent === 'slate' ? 'hover:text-slate-900' : 'hover:text-' + accent + '-600';
        var desk = NAV.map(function (n) {
            var on = n[0] === current;
            return '<a href="' + u(n[1]) + '"' + (on ? ' aria-current="page"' : '') + ' class="' + (on
                ? 'text-sm font-bold text-' + (accent === 'slate' ? 'slate-900' : accent + '-600') + ' transition relative after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-' + (accent === 'slate' ? 'slate-900' : accent + '-600')
                : 'text-sm font-medium text-slate-600 ' + hover + ' transition') + '">' + n[2] + '</a>';
        }).join('');
        var mob = NAV.map(function (n) {
            var on = n[0] === current;
            return '<a href="' + u(n[1]) + '"' + (on ? ' aria-current="page"' : '') + ' class="' + (on
                ? 'text-base font-bold text-indigo-600 bg-indigo-50 p-2 rounded-lg transition'
                : 'text-base font-medium text-slate-700 ' + hover + ' hover:bg-slate-50 p-2 rounded-lg transition') + '">' + n[2] + '</a>';
        }).join('');

        el.innerHTML =
            '<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex justify-between items-center h-20">' +
            '<a href="' + u('index.html') + '" class="flex items-center gap-3 group" aria-label="StocksPickeur, accueil">' +
            '<img src="' + u('media/Logo/Logo-White.png') + '" alt="Logo StocksPickeur" width="40" height="40" class="h-10 w-auto filter invert group-hover:opacity-80 transition">' +
            '<span class="font-heading font-bold text-xl text-slate-900 tracking-tight">StocksPickeur</span></a>' +
            '<div class="hidden xl:flex items-center gap-8"><nav class="flex gap-6" aria-label="Navigation principale">' + desk + '</nav>' +
            '<div class="h-6 w-px bg-slate-200"></div>' +
            '<a href="' + u('account.html') + '" id="header-auth-btn" class="bg-slate-900 text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-slate-800 transition shadow-lg shadow-slate-900/20 flex items-center gap-2 transform hover:-translate-y-0.5">' +
            '<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" /></svg>Connexion</a></div>' +
            '<div class="xl:hidden flex items-center"><button id="mobile-menu-btn" type="button" aria-label="Ouvrir le menu" aria-controls="mobile-menu" aria-expanded="false" class="text-slate-500 hover:text-slate-900 focus:outline-none p-2">' +
            '<svg class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg></button></div>' +
            '</div></div>' +
            '<div id="mobile-menu" class="hidden xl:hidden bg-white border-b border-slate-200 shadow-xl absolute w-full z-40"><nav class="flex flex-col px-4 pt-2 pb-6 space-y-3" aria-label="Navigation mobile">' + mob +
            '<div class="border-t border-slate-100 pt-3 mt-2"><a href="' + u('account.html') + '" id="mobile-auth-btn" class="flex justify-center w-full bg-slate-900 text-white font-bold px-5 py-3 rounded-xl hover:bg-slate-800 transition"><span id="mobile-nav-username">Connexion Espace Membre</span></a></div>' +
            '</nav></div>';
    }

    // Menu mobile : géré ici pour toutes les pages (en phase de capture, pour ne pas doubler un ancien script de page)
    document.addEventListener('click', function (e) {
        var btn = e.target.closest && e.target.closest('#mobile-menu-btn');
        if (!btn) return;
        e.stopPropagation();
        var menu = document.getElementById('mobile-menu');
        if (!menu) return;
        var open = menu.classList.toggle('hidden') === false;
        btn.setAttribute('aria-expanded', String(open));
    }, true);

    // ------------------------------------------------------------------ FOOTER
    var NO_CTA = ['login', 'account', 'pricing', 'portfolio', 'send_mail', 'formation'];
    function signupCta() {
        if (current === 'formation' || NO_CTA.indexOf(page) !== -1) return '';
        return '<section class="sp-guest-only bg-gradient-to-br from-indigo-600 to-purple-700 text-white">' +
            '<div class="max-w-5xl mx-auto px-4 py-14 flex flex-col md:flex-row items-center justify-between gap-8">' +
            '<div class="max-w-2xl text-center md:text-left">' +
            '<h2 class="font-heading font-bold text-2xl md:text-3xl mb-3">Suivez mon portefeuille en temps réel, gratuitement.</h2>' +
            '<p class="text-indigo-100 leading-relaxed">Créez votre compte en 30 secondes et accédez à mes positions, à mon journal des mouvements et à ma watchlist. Et si vous le souhaitez, recevez ma newsletter hebdomadaire Market Five. Sans carte bancaire.</p></div>' +
            '<div class="flex flex-col items-center gap-3 shrink-0">' +
            '<a href="' + u('login.html#inscription') + '" class="bg-white text-indigo-700 font-bold px-7 py-3.5 rounded-full shadow-lg hover:-translate-y-0.5 transition transform">Créer mon compte gratuit</a>' +
            '<a href="' + u('login.html') + '" class="text-sm text-indigo-100 hover:text-white underline underline-offset-4">Déjà membre ? Se connecter</a>' +
            '</div></div></section>';
    }

    function renderFooter(el) {
        var social = SOCIAL.map(function (s) {
            return '<a href="' + s[1] + '" target="_blank" rel="noopener" aria-label="StocksPickeur sur ' + s[0] + '" class="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition">' +
                '<svg viewBox="0 0 24 24" class="w-4 h-4" aria-hidden="true">' + s[2] + '</svg></a>';
        }).join('');
        var links = NAV.map(function (n) { return '<a href="' + u(n[1]) + '" class="hover:text-white transition">' + n[2] + '</a>'; }).join('');
        el.innerHTML =
            '<div class="max-w-7xl mx-auto px-4 text-center">' +
            '<div class="flex items-center justify-center gap-3 mb-6 opacity-60 filter grayscale hover:grayscale-0 transition duration-500"><img src="' + u('media/Logo/Logo-White.png') + '" alt="StocksPickeur" width="32" height="32" class="h-8" loading="lazy"></div>' +
            '<nav class="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400 mb-6" aria-label="Plan du site">' + links + '</nav>' +
            '<div class="flex justify-center gap-3 mb-8">' + social + '</div>' +
            '<div class="max-w-4xl mx-auto text-xs text-slate-500 leading-relaxed mb-8"><strong class="text-slate-400">Avertissement :</strong> Le contenu de ce site est fourni à titre informatif et éducatif uniquement. StocksPickeur partage ses opinions personnelles et ses propres investissements. Cela ne constitue en aucun cas un conseil en investissement, une recommandation d\'achat ou de vente, ni une sollicitation. Investir en bourse comporte des risques, y compris la perte totale du capital investi. Faites vos propres recherches ou consultez un conseiller financier agréé avant de prendre toute décision.</div>' +
            '<div class="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-slate-500 mb-4">' +
            '<a href="' + u('legal.html') + '" class="hover:text-slate-300 transition">Mentions légales</a>' +
            '<a href="' + u('legal.html#confidentialite') + '" class="hover:text-slate-300 transition">Confidentialité</a>' +
            '<a href="' + u('legal.html#cookies') + '" class="hover:text-slate-300 transition">Cookies</a>' +
            '<button type="button" data-cookie-settings class="hover:text-slate-300 transition underline-offset-2">Gérer mes cookies</button></div>' +
            '<p class="text-slate-600 text-sm font-medium">&copy; ' + new Date().getFullYear() + ' StocksPickeur. Fait avec passion en Belgique 🇧🇪</p></div>';
        var cta = signupCta();
        if (cta) el.insertAdjacentHTML('beforebegin', cta);
    }

    document.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('[data-cookie-settings]') && window.SP_cookieSettings) window.SP_cookieSettings();
    });

    var header = document.getElementById('site-header');
    if (header) renderHeader(header);
    function footerNow() { var f = document.getElementById('site-footer'); if (f && !f.childElementCount) renderFooter(f); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', footerNow); else footerNow();
})();
