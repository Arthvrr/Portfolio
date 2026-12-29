// js/portfolio-extras.js
// Ajouts du dashboard : mode confidentiel (floutage), journal des mouvements, watchlist.
// Tout le DOM est construit avec textContent (aucune donnée injectée en HTML).

const MARKET_API = 'https://stockspickeur-api.onrender.com/api';
export const TX_TYPES = ['Achat', 'Vente', 'Dépôt', 'Retrait'];

const eur = v => Number(v || 0).toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const usd = v => Number(v).toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' $';
const pct = v => (v > 0 ? '+' : '') + Number(v).toLocaleString('fr-BE', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' %';

function el(tag, cls = '', text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
}

// Transactions de départ (import du Google Sheet), utilisées tant que Firestore n'en contient pas
export async function loadSeedTransactions() {
    try {
        const r = await fetch('./data/transactions-seed.json', { cache: 'no-store' });
        return r.ok ? await r.json() : [];
    } catch { return []; }
}

export function sortTransactions(list) {
    return [...list].sort((a, b) => (b.date + (b.time || '')).localeCompare(a.date + (a.time || '')));
}

// ---------------------------------------------------------------------------------
// MODE CONFIDENTIEL : floute tous les chiffres (textes, tableaux, axes et infobulles des graphiques)
// ---------------------------------------------------------------------------------
const PRIVATE_KEY = 'sp-private-mode';
const SKIP = 'script,style,canvas,nav,h1,h2,h3,.section-head,button,label,input,select,textarea,summary';

function markNumbers() {
    const roots = [document.getElementById('intro'), document.querySelector('main')].filter(Boolean);
    roots.forEach(root => {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = walker.nextNode())) {
            const t = n.nodeValue.trim();
            if (!t || t.length > 40 || !/\d/.test(t)) continue;
            const p = n.parentElement;
            if (!p || p.closest(SKIP) || p.closest('#sp-editor')) continue;
            p.classList.add('sp-num');
        }
    });
}

function setChartsPrivate(on) {
    const C = window.Chart;
    if (!C || !C.instances) return;
    Object.values(C.instances).forEach(chart => {
        // options « brutes » de la config (chart.options est un proxy résolu, à ne pas modifier)
        const o = chart.config && chart.config.options;
        if (!o) return;
        if (on && !chart.$spSaved) {
            o.plugins = o.plugins || {};
            o.plugins.tooltip = o.plugins.tooltip || {};
            o.scales = o.scales || {};
            chart.$spSaved = { tooltip: o.plugins.tooltip.enabled, ticks: {} };
            // on masque les axes de valeurs, on garde les libellés (tickers, années, mois)
            Object.entries(chart.scales || {}).forEach(([id, scale]) => {
                if (!['linear', 'logarithmic', 'radialLinear'].includes(scale.type)) return;
                o.scales[id] = o.scales[id] || {};
                o.scales[id].ticks = o.scales[id].ticks || {};
                chart.$spSaved.ticks[id] = o.scales[id].ticks.display;
                o.scales[id].ticks.display = false;
            });
            o.plugins.tooltip.enabled = false;
            chart.update('none');
        } else if (!on && chart.$spSaved) {
            Object.entries(chart.$spSaved.ticks).forEach(([id, v]) => {
                if (v === undefined) delete o.scales[id].ticks.display; else o.scales[id].ticks.display = v;
            });
            if (chart.$spSaved.tooltip === undefined) delete o.plugins.tooltip.enabled; else o.plugins.tooltip.enabled = chart.$spSaved.tooltip;
            delete chart.$spSaved;
            chart.update('none');
        }
    });
}

export function setupPrivacy() {
    const btn = document.getElementById('privacy-toggle');
    if (!btn) return;
    let on = localStorage.getItem(PRIVATE_KEY) === '1';
    let observer = null, pending = null;

    const apply = () => {
        document.body.classList.toggle('sp-private', on);
        btn.setAttribute('aria-pressed', String(on));
        const label = on ? 'Afficher les montants' : 'Masquer les montants';
        btn.setAttribute('aria-label', label);
        btn.title = label;
        // (les SVG n'ont pas de propriété .hidden : on passe par l'attribut)
        btn.querySelector('[data-eye="open"]').toggleAttribute('hidden', on);
        btn.querySelector('[data-eye="closed"]').toggleAttribute('hidden', !on);
        if (on) {
            markNumbers();
            setChartsPrivate(true);
            // les cours arrivent en direct : on re-marque les nouveaux chiffres
            if (!observer) {
                observer = new MutationObserver(() => {
                    clearTimeout(pending);
                    pending = setTimeout(() => { markNumbers(); setChartsPrivate(true); }, 150);
                });
                observer.observe(document.body, { childList: true, subtree: true, characterData: true });
            }
        } else {
            if (observer) { observer.disconnect(); observer = null; }
            setChartsPrivate(false);
        }
    };
    btn.addEventListener('click', () => {
        on = !on;
        localStorage.setItem(PRIVATE_KEY, on ? '1' : '0');
        apply();
    });
    apply();
    // les graphiques sont dessinés après le chargement des données
    setTimeout(() => { if (on) { markNumbers(); setChartsPrivate(true); } }, 1500);
    setTimeout(() => { if (on) { markNumbers(); setChartsPrivate(true); } }, 5000);
}

// ---------------------------------------------------------------------------------
// JOURNAL DES MOUVEMENTS
// ---------------------------------------------------------------------------------
const TYPE_STYLE = {
    'Achat': 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    'Vente': 'bg-rose-50 text-rose-700 ring-rose-200',
    'Dépôt': 'bg-indigo-50 text-indigo-700 ring-indigo-200',
    'Retrait': 'bg-amber-50 text-amber-700 ring-amber-200'
};
export function renderJournal(transactions) {
    const root = document.getElementById('journal-root');
    if (!root) return;
    const all = sortTransactions(transactions || []);
    const state = { type: '', from: '', to: '', q: '' };

    const typeSel = el('select', 'journal-input');
    [['', 'Tous les types'], ...TX_TYPES.map(t => [t, t])].forEach(([v, l]) => { const o = el('option', '', l); o.value = v; typeSel.appendChild(o); });
    const years = [...new Set(all.map(t => t.date.slice(0, 4)))].sort().reverse();
    const yearSel = el('select', 'journal-input');
    [['', 'Période…'], ...years.map(y => [y, y])].forEach(([v, l]) => { const o = el('option', '', l); o.value = v; yearSel.appendChild(o); });
    const dateInput = label => {
        const wrap = el('label', 'flex items-center gap-2 text-xs font-semibold text-slate-500');
        const i = el('input', 'journal-input'); i.type = 'date';
        wrap.append(el('span', '', label), i);
        return [wrap, i];
    };
    const [fromWrap, fromInput] = dateInput('Du');
    const [toWrap, toInput] = dateInput('au');
    if (all.length) { fromInput.min = toInput.min = all.at(-1).date; fromInput.max = toInput.max = all[0].date; }
    const search = el('input', 'journal-input flex-1 min-w-[160px]');
    search.type = 'search';
    search.placeholder = 'Rechercher une action…';
    const reset = el('button', 'text-sm font-semibold text-indigo-600 hover:text-indigo-500 px-2', 'Réinitialiser');
    reset.type = 'button';

    const filters = el('div', 'flex flex-wrap items-center gap-2 mb-4');
    filters.append(typeSel, yearSel, fromWrap, toWrap, search, reset);
    const stats = el('div', 'grid grid-cols-2 md:grid-cols-4 gap-3 mb-4');
    const tableWrap = el('div', 'journal-scroll');
    const foot = el('p', 'text-xs text-slate-400 mt-2');
    root.replaceChildren(filters, stats, tableWrap, foot);

    const statCard = (label, value, sub) => {
        const c = el('div', 'rounded-xl border border-slate-200 p-3');
        c.append(el('div', 'text-[11px] font-bold uppercase tracking-wider text-slate-400', label),
                 el('div', 'text-lg font-extrabold text-slate-900 tabular-nums mt-1', value));
        if (sub) c.append(el('div', 'text-xs text-slate-500 tabular-nums', sub));
        return c;
    };

    function draw() {
        const q = state.q.toLowerCase();
        const rows = all.filter(t => (!state.type || t.type === state.type)
            && (!state.from || t.date >= state.from)
            && (!state.to || t.date <= state.to)
            && (!q || (t.product || '').toLowerCase().includes(q)));

        const sum = type => rows.filter(t => t.type === type).reduce((s, t) => s + Number(t.amount || 0), 0);
        const count = type => rows.filter(t => t.type === type).length;
        const fees = rows.reduce((s, t) => s + Number(t.tob || 0) + Number(t.degiro || 0) + Number(t.other || 0), 0);
        stats.replaceChildren(
            statCard('Achats', eur(sum('Achat')), `${count('Achat')} ordres`),
            statCard('Ventes', eur(sum('Vente')), `${count('Vente')} ordres`),
            statCard('Dépôts nets', eur(sum('Dépôt') - sum('Retrait')), `${count('Dépôt')} dépôts, ${count('Retrait')} retraits`),
            statCard('Frais payés', eur(fees), `${rows.length} mouvements`)
        );

        if (!rows.length) {
            tableWrap.replaceChildren(el('p', 'text-sm text-slate-500 py-10 text-center', 'Aucun mouvement pour ces filtres.'));
            foot.textContent = '';
            return;
        }
        tableWrap.replaceChildren(transactionsTable(rows));
        foot.textContent = `${rows.length} mouvement${rows.length > 1 ? 's' : ''} affiché${rows.length > 1 ? 's' : ''}, du plus récent au plus ancien.`;
    }

    typeSel.addEventListener('change', () => { state.type = typeSel.value; draw(); });
    yearSel.addEventListener('change', () => {
        const y = yearSel.value;
        fromInput.value = y ? `${y}-01-01` : '';
        toInput.value = y ? `${y}-12-31` : '';
        state.from = fromInput.value; state.to = toInput.value; draw();
    });
    fromInput.addEventListener('change', () => { state.from = fromInput.value; yearSel.value = ''; draw(); });
    toInput.addEventListener('change', () => { state.to = toInput.value; yearSel.value = ''; draw(); });
    search.addEventListener('input', () => { state.q = search.value; draw(); });
    reset.addEventListener('click', () => {
        Object.assign(state, { type: '', from: '', to: '', q: '' });
        typeSel.value = yearSel.value = fromInput.value = toInput.value = search.value = '';
        draw();
    });
    draw();
}

// Tableau de mouvements (réutilisé dans les fiches des actions)
export function transactionsTable(rows, { compact = false } = {}) {
    const table = el('table', 'w-full text-sm');
    const head = el('tr', 'text-left text-[11px] font-bold uppercase tracking-wider text-slate-400');
    const cols = compact ? ['Date', 'Type', 'Qté', 'Montant', 'Frais'] : ['Date', 'Type', 'Produit', 'Qté', 'Montant', 'Frais'];
    cols.forEach(h => {
        const mobileHidden = h === 'Frais' || (h === 'Qté' && !compact) || (h === 'Type' && !compact);
        head.appendChild(el('th', `py-2 px-3 ${['Qté', 'Montant', 'Frais'].includes(h) ? 'text-right' : ''} ${mobileHidden ? 'hidden sm:table-cell' : ''}`, h));
    });
    const thead = el('thead'); thead.appendChild(head);
    const tbody = el('tbody');
    rows.forEach(t => {
        const tr = el('tr', 'border-b border-slate-100 last:border-0 hover:bg-slate-50');
        const d = new Date(t.date + 'T00:00:00');
        const dateCell = el('td', 'py-2 px-3 whitespace-nowrap tabular-nums text-slate-600',
            d.toLocaleDateString('fr-BE', { day: '2-digit', month: '2-digit', year: '2-digit' }));
        const badge = el('span', `inline-block px-2 py-0.5 rounded-full text-xs font-bold ring-1 ${TYPE_STYLE[t.type] || 'bg-slate-50 text-slate-600 ring-slate-200'}`, t.type);
        const typeCell = el('td', `py-2 px-3 ${compact ? '' : 'hidden sm:table-cell'}`); typeCell.appendChild(badge);
        const fee = Number(t.tob || 0) + Number(t.degiro || 0) + Number(t.other || 0);
        const sign = t.type === 'Achat' || t.type === 'Retrait' ? '−' : '+';
        const amountCls = t.type === 'Vente' || t.type === 'Dépôt' ? 'text-emerald-600' : 'text-slate-900';
        const cells = [dateCell, typeCell];
        if (!compact) {
            const productCell = el('td', 'py-2 px-3 font-medium text-slate-800', t.type === 'Dépôt' || t.type === 'Retrait' ? 'Liquidités' : t.product);
            const mobileType = badge.cloneNode(true);
            mobileType.classList.add('sm:hidden', 'mt-1');
            productCell.append(el('br', 'sm:hidden'), mobileType);
            cells.push(productCell);
        }
        cells.push(
            el('td', `py-2 px-3 text-right tabular-nums ${compact ? '' : 'hidden sm:table-cell'}`, t.qty ?? '–'),
            el('td', `py-2 px-3 text-right tabular-nums font-semibold whitespace-nowrap ${amountCls}`, `${sign} ${eur(t.amount)}`),
            el('td', 'py-2 px-3 text-right tabular-nums text-slate-500 hidden sm:table-cell whitespace-nowrap', fee ? eur(fee) : '–'));
        tr.append(...cells);
        tbody.appendChild(tr);
    });
    table.append(thead, tbody);
    return table;
}

// ---------------------------------------------------------------------------------
// WATCHLIST (prix en direct via le backend, comme les positions)
// ---------------------------------------------------------------------------------
async function fetchQuote(symbol) {
    try {
        const url = `${MARKET_API}/quote?symbol=${encodeURIComponent(symbol)}`;
        const d = window.SP_cachedJSON ? await window.SP_cachedJSON(url, { isValid: x => x && x.price })
                                       : await (await fetch(url)).json();
        return d && d.price ? d : null;
    } catch { return null; }
}

export function renderWatchlist(list) {
    const root = document.getElementById('watchlist-root');
    if (!root) return;
    const items = (list || []).filter(w => w && w.ticker);
    if (!items.length) {
        root.replaceChildren(el('p', 'text-sm text-slate-500 py-6 text-center',
            'La watchlist est vide pour le moment.'));
        return;
    }

    const table = el('table', 'w-full text-sm');
    const head = el('tr', 'text-left text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200');
    ['Action', 'Prix actuel', 'Prix cible', 'Écart au prix cible', 'Score qualité', 'Statut'].forEach((h, i) =>
        head.appendChild(el('th', `py-2 px-2 ${i > 0 && i < 5 ? 'text-right' : ''}`, h)));
    const thead = el('thead'); thead.appendChild(head);
    const tbody = el('tbody');

    const rows = items.map(w => {
        const tr = el('tr', 'border-b border-slate-100');
        const name = el('td', 'py-3 px-2');
        name.append(el('div', 'font-bold text-slate-900', w.ticker));
        if (w.note) name.append(el('div', 'text-xs text-slate-500', w.note));
        const price = el('td', 'py-3 px-2 text-right tabular-nums text-slate-400', '…');
        const target = el('td', 'py-3 px-2 text-right tabular-nums', w.targetPrice ? usd(w.targetPrice) : '–');
        const gap = el('td', 'py-3 px-2 text-right tabular-nums text-slate-400', '…');
        const scoreCell = el('td', 'py-3 px-2 text-right');
        if (w.score != null && w.score !== '') {
            const s = Number(w.score);
            const ratio = Math.max(0, Math.min(1, s / 30));
            const wrap = el('div', 'flex items-center justify-end gap-2');
            const bar = el('div', 'w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden');
            const fill = el('div', `h-full rounded-full ${ratio >= 0.75 ? 'bg-emerald-500' : ratio >= 0.5 ? 'bg-amber-400' : 'bg-rose-400'}`);
            fill.style.width = `${ratio * 100}%`;
            bar.appendChild(fill);
            wrap.append(bar, el('span', 'tabular-nums font-semibold text-slate-800', `${s}/30`));
            scoreCell.appendChild(wrap);
        } else scoreCell.textContent = '–';
        const status = el('td', 'py-3 px-2');
        tr.append(name, price, target, gap, scoreCell, status);
        tbody.appendChild(tr);
        return { w, price, gap, status, tr };
    });
    table.append(thead, tbody);
    const wrap = el('div', 'overflow-x-auto'); wrap.appendChild(table);
    root.replaceChildren(wrap,
        el('p', 'text-xs text-slate-400 mt-3', 'Écart = (prix actuel − prix cible) / prix cible. Négatif : l\'action cote sous ton prix cible. Cours en dollars, mis à jour à chaque visite.'));

    rows.forEach(async ({ w, price, gap, status, tr }) => {
        const q = await fetchQuote(w.ticker);
        if (!q) {
            price.textContent = 'indisponible';
            gap.textContent = '–';
            return;
        }
        price.className = 'py-3 px-2 text-right tabular-nums font-semibold text-slate-900';
        price.textContent = usd(q.price);
        if (q.changePct != null) {
            price.appendChild(el('div', `text-xs font-medium ${q.changePct >= 0 ? 'text-emerald-600' : 'text-rose-600'}`, `${pct(q.changePct)} auj.`));
        }
        if (!w.targetPrice) { gap.textContent = '–'; return; }
        const g = (q.price - w.targetPrice) / w.targetPrice * 100;
        gap.className = `py-3 px-2 text-right tabular-nums font-bold ${g <= 0 ? 'text-emerald-600' : 'text-slate-700'}`;
        gap.textContent = pct(g);
        const badge = g <= 0
            ? el('span', 'inline-block px-2 py-0.5 rounded-full text-xs font-bold ring-1 bg-emerald-50 text-emerald-700 ring-emerald-200', 'Sous le prix cible')
            : g <= 10
                ? el('span', 'inline-block px-2 py-0.5 rounded-full text-xs font-bold ring-1 bg-amber-50 text-amber-700 ring-amber-200', 'Proche (< 10 %)')
                : el('span', 'inline-block px-2 py-0.5 rounded-full text-xs font-bold ring-1 bg-slate-50 text-slate-600 ring-slate-200', 'Trop cher');
        status.appendChild(badge);
        if (g <= 0) tr.classList.add('bg-emerald-50/40');
    });
}

// ---------------------------------------------------------------------------------
// FICHE D'UNE ACTION : tous les chiffres connus, ajoutés en haut du panneau dépliable
// ---------------------------------------------------------------------------------
// Nom de l'action tel qu'il apparaît dans le journal (colonne Produit)
const JOURNAL_NAMES = { ASML: 'ASML', GOOGL: 'Alphabet', MA: 'Mastercard', MSFT: 'Microsoft', NVDA: 'NVIDIA', TSM: 'TSMC', V: 'Visa' };
const SEGMENTS = ['Bases', 'Croissance', 'Rentabilité', 'Solvabilité', 'Dividende'];
const ok = v => v != null && Number.isFinite(Number(v));
const f2 = v => Number(v).toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const show = (v, fmt) => ok(v) ? fmt(Number(v)) : '–';

export function transactionsForTicker(transactions, ticker) {
    const key = (JOURNAL_NAMES[ticker] || ticker).toLowerCase();
    return sortTransactions((transactions || []).filter(t =>
        (t.type === 'Achat' || t.type === 'Vente') && (t.product || '').toLowerCase().includes(key)));
}

function kpiGroup(title, items) {
    const box = el('div', 'rounded-2xl border border-slate-200 bg-slate-50/60 p-4');
    box.appendChild(el('div', 'text-xs font-extrabold uppercase tracking-wider text-indigo-600 mb-3', title));
    const dl = el('dl', 'grid grid-cols-2 gap-2');
    items.forEach(([label, value, cls, wide]) => {
        const k = el('div', `fiche-kpi ${wide ? 'col-span-2' : ''}`);
        k.append(el('dt', '', label), el('dd', cls || '', value));
        dl.appendChild(k);
    });
    box.appendChild(dl);
    return box;
}

function fillFiche(card, transactions) {
    const G = window;
    const ticker = card.querySelector('.accordion #ticker')?.textContent.trim();
    const inner = card.querySelector('.panel > .p-6');
    const i = (G.tickerOfShares || []).indexOf(ticker);
    if (!ticker || !inner || i < 0) return;

    let root = inner.querySelector('.fiche-root');
    if (!root) {
        root = el('div', 'fiche-root mb-8 space-y-4');
        const nav = inner.firstElementChild;
        nav ? nav.after(root) : inner.prepend(root);
    }

    const price = G.stocksPrice?.[i], shares = G.numberOfShares[i], pru = G.pruOfShares[i];
    const valueEur = G.finalValueOfStocks?.[i];
    const rate = ok(valueEur) && ok(price) && price ? valueEur / (price * shares) : null;
    const costEur = ok(rate) ? pru * shares * rate : null;
    const gainEur = ok(costEur) ? valueEur - costEur : null;
    const gainPct = ok(price) ? (price / pru - 1) * 100 : null;
    const up = v => ok(v) ? (v >= 0 ? 'text-emerald-600' : 'text-rose-600') : '';

    const dps = G.dividendPerShares[i];
    const annualDiv = G.totalDividendPerShares?.[i];
    const netRatio = G.SP_settings?.netDividendRatio ?? 0.85;
    const target = G.targetPrices[i], fair = G.stocksFairPrice?.[i];
    const pe = G.stocksPERatio?.[i], pe10 = G.tenyearsPERatio[i];
    const gapTarget = ok(price) && target ? (price - target) / target * 100 : null;
    const gapFair = ok(price) && ok(fair) ? (price - fair) / fair * 100 : null;
    const cot = G.stocksCotation?.[i] || [];

    const txs = transactionsForTicker(transactions, ticker);
    const buys = txs.filter(t => t.type === 'Achat'), sells = txs.filter(t => t.type === 'Vente');
    const sumAmt = l => l.reduce((s, t) => s + Number(t.amount || 0), 0);
    const fees = txs.reduce((s, t) => s + Number(t.tob || 0) + Number(t.degiro || 0) + Number(t.other || 0), 0);
    const longDate = d => new Date(d + 'T00:00:00').toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' });
    const firstBuy = buys.at(-1)?.date;

    const grid = el('div', 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4');
    grid.append(
        kpiGroup('Position', [
            ['Quantité', show(shares, v => String(v))],
            ['Poids', show(G.weightOfStocks?.[i] * 100, v => f2(v) + ' %')],
            ['PRU', show(pru, v => f2(v) + ' $')],
            ['Cours', show(price, v => f2(v) + ' $')],
            ['Valeur', show(valueEur, eur)],
            ['Investi (taux actuel)', show(costEur, eur)],
            ['Plus-value', show(gainEur, v => (v > 0 ? '+' : '') + eur(v)), up(gainEur)],
            ['Performance', show(gainPct, v => pct(v)), up(gainPct)]
        ]),
        kpiGroup('Dividende', [
            ['Dividende / action', show(dps, v => f2(v) + ' $')],
            ['Croissance 5 ans', show(G.stocksDividendGrowth[i], v => f2(v) + ' %')],
            ['Brut annuel', show(annualDiv, eur)],
            ['Net annuel estimé', show(annualDiv * netRatio, eur)],
            ['Rendement actuel', show(ok(price) && price ? dps / price * 100 : null, v => f2(v) + ' %')],
            ['Rendement sur PRU', show(dps / pru * 100, v => f2(v) + ' %')],
            ['Mois de versement', (G.dividendMonthsOfShares?.[i] || []).join(', ') || '–', 'text-sm', true]
        ]),
        kpiGroup('Valorisation', [
            ['PER actuel', show(pe, f2)],
            ['PER médian 10 ans', show(pe10, f2)],
            ['GuruFocus', show(G.gurufocusPrice[i], v => f2(v) + ' $')],
            ['TipRanks', show(G.tipsrankPrice[i], v => f2(v) + ' $')],
            ['Prix juste (marge incl.)', show(fair, v => f2(v) + ' $')],
            ['Écart au prix juste', show(gapFair, pct), gapFair <= 0 ? 'text-emerald-600' : 'text-rose-600'],
            ['Prix cible', show(target, v => f2(v) + ' $')],
            ['Écart au prix cible', show(gapTarget, pct), gapTarget <= 0 ? 'text-emerald-600' : 'text-rose-600']
        ]),
        kpiGroup('Qualité et exposition', [
            ['Score qualité', show(G.stocksScore?.[i], v => `${v}/30`)],
            ['Ventes aux USA', show(G.USASalesPercentage[i] * 100, v => f2(v) + ' %')],
            ...SEGMENTS.map((s, k) => [s, show(cot[k], v => `${v} %`)])
        ])
    );

    const histo = el('div', 'rounded-2xl border border-slate-200 bg-white p-4');
    const head = el('div', 'flex flex-wrap items-baseline justify-between gap-2 mb-3');
    head.append(el('div', 'text-xs font-extrabold uppercase tracking-wider text-indigo-600', `Mes mouvements sur ${ticker}`),
        el('div', 'text-xs text-slate-500', firstBuy ? `Premier achat le ${longDate(firstBuy)}` : 'Aucun mouvement trouvé dans le journal'));
    histo.appendChild(head);
    if (txs.length) {
        const sumRow = el('dl', 'grid grid-cols-2 md:grid-cols-5 gap-2 mb-3');
        [['Ordres d\'achat', String(buys.length)], ['Montant acheté', eur(sumAmt(buys))],
         ['Ordres de vente', String(sells.length)], ['Montant vendu', eur(sumAmt(sells))], ['Frais payés', eur(fees)]]
            .forEach(([l, v]) => { const k = el('div', 'fiche-kpi'); k.append(el('dt', '', l), el('dd', '', v)); sumRow.appendChild(k); });
        const scroll = el('div', 'journal-scroll');
        scroll.style.maxHeight = '260px';
        scroll.appendChild(transactionsTable(txs, { compact: true }));
        histo.append(sumRow, scroll);
    }

    root.replaceChildren(el('h4', 'font-bold text-slate-900', 'Chiffres clés'), grid, histo);

    // « Détenue depuis » calculé à partir du journal
    if (firstBuy) {
        [...inner.querySelectorAll('div')].filter(d => d.firstChild?.nodeValue?.includes('Détenue depuis'))
            .forEach(d => { const span = d.querySelector('span'); if (span) span.textContent = longDate(firstBuy); });
    }
}

export function setupPositionFiches(transactions) {
    const cards = () => [...document.querySelectorAll('.position-card')];
    // Phase de capture : la fiche est remplie avant que l'accordéon calcule sa hauteur
    document.addEventListener('click', e => {
        const acc = e.target.closest?.('.position-card .accordion');
        if (acc) fillFiche(acc.closest('.position-card'), transactions);
    }, true);
    // « Détenue depuis » à jour dès le chargement
    cards().forEach(card => {
        const ticker = card.querySelector('.accordion #ticker')?.textContent.trim();
        const buys = transactionsForTicker(transactions, ticker).filter(t => t.type === 'Achat');
        const first = buys.at(-1)?.date;
        if (!first) return;
        card.querySelectorAll('.panel div').forEach(d => {
            if (d.firstChild?.nodeValue?.includes('Détenue depuis')) {
                const span = d.querySelector('span');
                if (span) span.textContent = new Date(first + 'T00:00:00').toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' });
            }
        });
    });
}
