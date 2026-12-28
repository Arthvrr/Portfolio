// js/theme.js — mode clair / sombre pour tout le site.
// Chargé dans le <head> (sans defer) pour appliquer le thème avant l'affichage : pas de flash blanc.
(function () {
    var KEY = 'sp-theme';
    var root = document.documentElement;

    function preferred() {
        var saved = null;
        try { saved = localStorage.getItem(KEY); } catch (e) {}
        if (saved === 'dark' || saved === 'light') return saved;
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    function isDark() { return root.classList.contains('dark'); }

    // Couleurs par défaut des graphiques Chart.js selon le thème
    function chartTheme(C) {
        if (!C || !C.defaults) return;
        var dark = isDark();
        C.defaults.color = dark ? '#94a3b8' : '#64748b';
        C.defaults.borderColor = dark ? 'rgba(148,163,184,.14)' : 'rgba(148,163,184,.18)';
        if (C.defaults.plugins && C.defaults.plugins.title) C.defaults.plugins.title.color = dark ? '#e2e8f0' : '#0f172a';
        if (C.defaults.plugins && C.defaults.plugins.legend) C.defaults.plugins.legend.labels.color = dark ? '#cbd5e1' : '#475569';
        if (C.defaults.elements && C.defaults.elements.arc) C.defaults.elements.arc.borderColor = dark ? '#111a2e' : '#fff';
        var scales = C.defaults.scales || {};
        Object.keys(scales).forEach(function (k) {
            var s = scales[k];
            if (s && s.grid) s.grid.color = dark ? 'rgba(148,163,184,.12)' : 'rgba(0,0,0,0.1)';
            if (s && s.angleLines) s.angleLines.color = dark ? 'rgba(148,163,184,.16)' : 'rgba(0,0,0,0.1)';
            if (s && s.ticks) s.ticks.backdropColor = dark ? 'rgba(17,26,46,.75)' : 'rgba(255,255,255,0.75)';
        });
    }
    window.SP_chartTheme = chartTheme;

    // Applique le thème aux graphiques dès que Chart.js est chargé (la bibliothèque arrive plus bas dans la page)
    var chartLib;
    try {
        Object.defineProperty(window, 'Chart', {
            configurable: true,
            get: function () { return chartLib; },
            set: function (v) { chartLib = v; try { chartTheme(v); } catch (e) {} }
        });
    } catch (e) {}

    function refreshCharts() {
        var C = window.Chart;
        if (!C || !C.instances) return;
        chartTheme(C);
        Object.keys(C.instances).forEach(function (id) {
            var chart = C.instances[id];
            try { chart.update('none'); } catch (e) {}
        });
    }

    function apply(theme, persist) {
        root.classList.toggle('dark', theme === 'dark');
        root.style.colorScheme = theme;
        if (persist) { try { localStorage.setItem(KEY, theme); } catch (e) {} }
        document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
            var dark = theme === 'dark';
            b.setAttribute('aria-pressed', String(dark));
            b.setAttribute('aria-label', dark ? 'Passer en mode clair' : 'Passer en mode sombre');
            b.title = dark ? 'Mode clair' : 'Mode sombre';
        });
        refreshCharts();
        try { window.dispatchEvent(new CustomEvent('sp-themechange', { detail: { theme: theme } })); } catch (e) {}
    }

    apply(preferred(), false);

    // Suit le réglage du système tant que le visiteur n'a pas choisi lui-même
    if (window.matchMedia) {
        var mq = window.matchMedia('(prefers-color-scheme: dark)');
        var onChange = function () {
            var saved = null;
            try { saved = localStorage.getItem(KEY); } catch (e) {}
            if (!saved) apply(mq.matches ? 'dark' : 'light', false);
        };
        if (mq.addEventListener) mq.addEventListener('change', onChange);
    }

    var SUN = '<svg xmlns="http://www.w3.org/2000/svg" class="sp-icon-sun h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
    var MOON = '<svg xmlns="http://www.w3.org/2000/svg" class="sp-icon-moon h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

    function makeButton() {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'sp-theme-toggle';
        b.setAttribute('data-theme-toggle', '');
        b.innerHTML = MOON + SUN; // icônes statiques, aucune donnée externe
        b.addEventListener('click', function () { apply(isDark() ? 'light' : 'dark', true); });
        return b;
    }

    function injectButtons() {
        var header = document.querySelector('header');
        if (!header || header.querySelector('[data-theme-toggle]')) return;
        // Ordinateur : juste avant le séparateur / le bouton Connexion
        var auth = header.querySelector('#header-auth-btn');
        var desktopAnchor = auth ? (auth.previousElementSibling && auth.previousElementSibling.matches('.w-px') ? auth.previousElementSibling : auth) : null;
        if (desktopAnchor) {
            desktopAnchor.parentNode.insertBefore(makeButton(), desktopAnchor);
        } else {
            var nav = header.querySelector('nav');
            if (nav) nav.parentNode.insertBefore(makeButton(), nav.nextSibling);
        }
        // Mobile : à gauche du bouton menu
        var burger = header.querySelector('#mobile-menu-btn');
        if (burger) {
            var m = makeButton();
            m.classList.add('sp-theme-toggle--mobile');
            burger.parentNode.insertBefore(m, burger);
        }
        apply(isDark() ? 'dark' : 'light', false);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectButtons);
    else injectButtons();
})();
