// js/portfolio-data.js
// Charge les données du portefeuille depuis Firestore (portfolio/main) et,
// pour le compte administrateur uniquement, affiche un panneau d'édition.
// La vraie protection est la règle Firestore : seul l'UID admin peut écrire portfolio/*.

import { auth, db, doc, getDoc, setDoc, onAuthStateChanged } from './firebase-config.js';
import { renderJournal, renderWatchlist, setupPrivacy, loadSeedTransactions, sortTransactions, setupPositionFiches, TX_TYPES } from './portfolio-extras.js';

const ADMIN_UID = "Kb06OilqAFbpB0gPWAWaWaDaWlf1";
const PORTFOLIO_REF = doc(db, "portfolio", "main");

setupPrivacy();

// Réveille le backend Render tout de suite, pendant que Firebase vérifie la connexion
fetch('https://stockspickeur-api.onrender.com/', { mode: 'no-cors' }).catch(() => {});

let loaded = false;
onAuthStateChanged(auth, async (user) => {
    if (!user || loaded) return;
    loaded = true;
    let data = null;
    try {
        const snap = await getDoc(PORTFOLIO_REF);
        if (snap.exists()) data = snap.data();
    } catch (e) {
        console.error("Lecture du portefeuille impossible, valeurs par défaut utilisées :", e);
    }
    window.SP_runPortfolio(data);
    const lu = document.getElementById("last-update");
    if (lu && data && data.updatedAt) {
        lu.textContent = new Date(data.updatedAt).toLocaleDateString("fr-BE", { day: "numeric", month: "long", year: "numeric" });
    }
    // Journal : Firestore si déjà enregistré, sinon import initial du Google Sheet
    const transactions = Array.isArray(data?.transactions) ? data.transactions : await loadSeedTransactions();
    window.SP_setTransactions && window.SP_setTransactions(transactions);
    renderJournal(transactions);
    setupPositionFiches(transactions);
    renderWatchlist(Array.isArray(data?.watchlist) ? data.watchlist : []);
    if (user.uid === ADMIN_UID) setupEditor(data, transactions);
});

// ---------------------------------------------------------------------------------
// PANNEAU D'ÉDITION (admin)
// ---------------------------------------------------------------------------------

const SEGMENTS = ["Bases", "Croissance", "Rentabilité", "Solvabilité", "Dividende"];

// Tableaux par action : [champ, libellé, type]
const POSITION_TABLES = [
    ["Positions et dividendes", [
        ["shares", "Quantité"], ["pru", "PRU $"], ["dividendPerShare", "Dividende/an par action $"],
        ["dividendGrowth5y", "Croissance div. 5 ans %"], ["dividendMonths", "Mois de versement", "months"],
        ["taxes", "Volume échangé historique €"]
    ]],
    ["Valorisation", [
        ["gurufocusPrice", "Prix GuruFocus $"], ["tipranksPrice", "Prix TipRanks $"],
        ["targetPrice", "Prix cible $"], ["peMedian10y", "PE médian 10 ans"], ["forwardPE", "PE forward", "optional"], ["usaSalesPct", "Part ventes USA (0 à 1)"]
    ]],
    ["Qualité (ScoreCard)", [
        ["score", "Score /30"],
        ...SEGMENTS.map((seg, i) => [`cotation.${i}`, `${seg} %`])
    ]]
];

const CURRENT_FIELDS = [
    ["year", "Année"], ["startValue", "Valeur au 1er janvier €"], ["invested", "Investi cette année €"],
    ["dividendsReceived", "Dividendes nets reçus €"], ["buys", "Achats"], ["sells", "Ventes"],
    ["deposits", "Dépôts"], ["withdrawals", "Retraits"]
];

const HISTORY_FIELDS = [
    ["years", "Année"], ["returnEuro", "Retour €"], ["returnPercent", "Retour %"],
    ["sp500ReturnPercent", "S&P 500 %"], ["dividendsReceived", "Dividendes nets €"],
    ["invested", "Investi €"], ["walletEndYear", "Valeur fin d'année €"],
    ["transactions", "Transactions"], ["buys", "Achats"], ["sells", "Ventes"],
    ["deposits", "Dépôts"], ["withdrawals", "Retraits"]
];

const FEE_FIELDS = [
    ["tob", "TOB €"], ["degiro", "Frais Degiro €"], ["other", "Autres frais €"],
    ["oldStocksTaxes", "Volume échangé anciennes lignes €"],
    ["stocksVsNotPF.0", "Frais positions actuelles €"], ["stocksVsNotPF.1", "Frais anciennes lignes €"],
    ["transactionAmountsPerType.0", "Montant achats €"], ["transactionAmountsPerType.1", "Montant ventes €"],
    ["transactionAmountsPerType.2", "Montant dépôts €"], ["transactionAmountsPerType.3", "Montant retraits €"]
];

const SETTINGS_FIELDS = [
    ["safetyMargin", "Marge de sécurité (0,10 = 10 %)"],
    ["netDividendRatio", "Ratio dividendes nets (0,85 = 15 % retenus)"],
    ["qualityCriteria", "Nombre de critères de qualité (accueil)"]
];

const MONTHS = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];

// --- petits utilitaires DOM (textContent / value uniquement, pas d'innerHTML) ---
function el(tag, attrs = {}, children = []) {
    const e = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
        if (k === "text") e.textContent = v; else e.setAttribute(k, v);
    });
    children.forEach(c => e.appendChild(c));
    return e;
}
function input(value, cls = "") {
    const i = el("input", { type: "text", class: `w-full border border-slate-300 rounded-lg px-2 py-1 text-sm ${cls}` });
    i.value = value ?? "";
    return i;
}
function toNumber(v, what) {
    const n = Number(String(v).replace(/\s/g, "").replace(",", "."));
    if (String(v).trim() === "" || !Number.isFinite(n)) throw new Error(`Valeur invalide pour « ${what} » : « ${v} »`);
    return n;
}
function getPath(obj, path) {
    return path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
}
function setPath(obj, path, value) {
    const keys = path.split(".");
    let o = obj;
    keys.slice(0, -1).forEach((k, i) => {
        if (o[k] == null) o[k] = /^\d+$/.test(keys[i + 1]) ? [] : {};
        o = o[k];
    });
    o[keys[keys.length - 1]] = value;
}
function parseMonths(text, what) {
    const list = text.split(/[,;]/).map(s => s.trim()).filter(Boolean).map(m => {
        const found = MONTHS.find(x => x.toLowerCase() === m.toLowerCase());
        if (!found) throw new Error(`Mois inconnu pour ${what} : « ${m} » (ex. Mars, Juin, Septembre, Décembre)`);
        return found;
    });
    return list;
}
function labelled(text, field) {
    return el("label", { class: "block text-xs font-semibold text-slate-600 space-y-1" }, [el("span", { text }), field]);
}
function section(title, content, hint) {
    const s = el("details", { class: "border border-slate-200 rounded-xl p-4", open: "" },
        [el("summary", { class: "font-bold text-slate-800 cursor-pointer", text: title })]);
    const body = el("div", { class: "space-y-2 mt-3" });
    if (hint) body.appendChild(el("p", { class: "text-xs text-slate-500", text: hint }));
    body.appendChild(content);
    s.appendChild(body);
    return s;
}
function fieldsGrid(fields, source, store, cols = "md:grid-cols-5") {
    const grid = el("div", { class: `grid grid-cols-2 ${cols} gap-3` });
    fields.forEach(([k, label]) => {
        store[k] = input(getPath(source, k));
        grid.append(labelled(label, store[k]));
    });
    return grid;
}

// Le bouton est créé tout de suite, mais le panneau (plus de 1 000 champs) n'est construit
// qu'au premier clic : sinon il ralentit fortement le chargement de la page.
function setupEditor(existing, transactions = []) {
    const openBtn = el("button", { type: "button",
        text: existing ? "✏️ Modifier le portefeuille" : "☁️ Créer les données dans Firestore",
        style: "right: max(1.5rem, calc((100vw - 80rem) / 2 + 2rem))", class: "fixed bottom-6 z-50 bg-indigo-600 text-white font-bold px-5 py-3 rounded-full shadow-lg hover:bg-indigo-500" });
    document.body.appendChild(openBtn);
    let overlay = null;
    openBtn.addEventListener("click", () => {
        if (!overlay) overlay = buildEditor(existing, transactions);
        overlay.classList.remove("hidden");
    });
}

function buildEditor(existing, transactions) {
    const defaults = window.SP_DEFAULT_DATA;
    const data = JSON.parse(JSON.stringify(existing || defaults));
    // Champs ajoutés après la création du document : on complète avec les valeurs par défaut
    data.current = { ...defaults.current, ...(data.current || {}) };
    data.settings = { ...defaults.settings, ...(data.settings || {}) };
    data.fees = { ...defaults.fees, ...(data.fees || {}) };
    data.positions = (data.positions || []).map(pos => {
        const def = defaults.positions.find(d => d.ticker === pos.ticker) || {};
        const merged = { ...def, ...pos };
        if (!Array.isArray(merged.dividendMonths) || merged.dividendMonths.length === 0) merged.dividendMonths = def.dividendMonths || [];
        return merged;
    });
    const history = data.history || {};
    const nbYears = (history.returnEuro || []).length;
    // years contient les années passées + l'année en cours en dernier
    if (data.current && data.current.year == null) {
        data.current.year = (history.years || [])[nbYears] ?? new Date().getFullYear();
    }


    const overlay = el("div", { id: "sp-editor", class: "fixed inset-0 z-50 bg-slate-900/60 hidden overflow-y-auto p-4" });
    const panel = el("div", { class: "max-w-6xl mx-auto bg-white rounded-2xl p-6 space-y-4 my-8" });
    overlay.appendChild(panel);
    document.body.appendChild(overlay);

    panel.appendChild(el("h2", { class: "text-2xl font-bold text-slate-900", text: "Modifier le portefeuille" }));
    panel.appendChild(el("p", { class: "text-sm text-slate-500",
        text: "Visible uniquement par ton compte. Les décimales peuvent s'écrire avec une virgule ou un point. Après enregistrement, la page se recharge pour tout le monde." }));

    // Général + année en cours + paramètres
    const general = {}, current = {}, settings = {}, fees = {};
    panel.append(section("Général", fieldsGrid([["totalInvested", "Total investi €"], ["cash", "Cash disponible €"]], data, general, "md:grid-cols-4")));
    panel.append(section("Année en cours", fieldsGrid(CURRENT_FIELDS, data.current || {}, current),
        "Chaque janvier : ajoute une ligne dans l'historique pour l'année écoulée, puis remets ces compteurs à zéro et change l'année."));

    // Objectifs : 2 barres de progression, métrique au choix
    const METRICS = window.SP_GOAL_METRICS || {};
    const startGoals = (Array.isArray(data.goals) && data.goals.length >= 2) ? data.goals
        : [{ metric: "walletValue", target: data.current?.walletGoal ?? 50000 }, { metric: "dividendsYear", target: data.current?.dividendGoal ?? 100 }];
    const goalInputs = [];
    const goalsGrid = el("div", { class: "grid md:grid-cols-2 gap-4" });
    startGoals.slice(0, 2).forEach((g, n) => {
        const sel = el("select", { class: "w-full border border-slate-300 rounded-lg px-2 py-1.5 text-sm bg-white" });
        Object.entries(METRICS).forEach(([k, m]) => {
            const o = el("option", { value: k, text: `${m.label} (${m.unit || "nombre"})` });
            if (k === g.metric) o.selected = true;
            sel.appendChild(o);
        });
        const tgt = input(g.target);
        goalInputs.push({ sel, tgt });
        goalsGrid.append(el("div", { class: "space-y-2 bg-slate-50 rounded-xl p-3" }, [
            el("div", { class: "text-xs font-bold text-indigo-600 uppercase tracking-wider", text: `Barre ${n + 1}` }),
            labelled("Ce qu'on mesure", sel), labelled("Objectif à atteindre", tgt)
        ]));
    });
    panel.append(section("Objectifs (barres de progression)", goalsGrid,
        "Choisis ce que chaque barre suit et la valeur visée. Les % s'écrivent en nombre (15 = 15 %)."));

    // Tableaux par action
    const positions = data.positions || [];
    const posInputs = positions.map(() => ({}));
    POSITION_TABLES.forEach(([title, fields]) => {
        const table = el("table", { class: "w-full text-sm" });
        table.appendChild(el("thead", {}, [el("tr", {}, [
            el("th", { class: "text-left p-1", text: "Action" }),
            ...fields.map(([, l]) => el("th", { class: "text-left p-1 text-xs font-semibold text-slate-600", text: l }))
        ])]));
        const tbody = el("tbody");
        positions.forEach((pos, i) => {
            const row = el("tr", {}, [el("td", { class: "p-1 font-bold", text: pos.ticker })]);
            fields.forEach(([k, , type]) => {
                const v = type === "months" ? (pos.dividendMonths || []).join(", ") : getPath(pos, k);
                posInputs[i][k] = input(v, type === "months" ? "min-w-[230px]" : "min-w-[80px]");
                row.appendChild(el("td", { class: "p-1" }, [posInputs[i][k]]));
            });
            tbody.appendChild(row);
        });
        table.appendChild(tbody);
        const hint = title.startsWith("Positions")
            ? "Mois de versement : séparés par des virgules (ex. Mars, Juin, Septembre, Décembre). Ajouter ou retirer une action demande encore de modifier portfolio.html."
            : title.startsWith("Qualité") ? "Note de 0 à 100 pour chaque segment de la ScoreCard."
            : title.startsWith("Valorisation") ? "PE forward : cours divisé par le bénéfice par action attendu sur les 12 prochains mois (ex. sur GuruFocus ou Yahoo Finance). Laisser vide si inconnu." : null;
        panel.append(section(title, el("div", { class: "overflow-x-auto" }, [table]), hint));
    });

    // Historique annuel (une ligne par année)
    const histTable = el("table", { class: "w-full text-sm" });
    histTable.appendChild(el("thead", {}, [el("tr", {},
        [...HISTORY_FIELDS.map(([, l]) => el("th", { class: "text-left p-1 text-xs font-semibold text-slate-600", text: l })),
         el("th")])]));
    const histBody = el("tbody");
    histTable.appendChild(histBody);
    function addHistoryRow(values = {}) {
        const row = el("tr");
        HISTORY_FIELDS.forEach(([k]) => row.appendChild(el("td", { class: "p-1" }, [input(values[k], "min-w-[75px]")])));
        const del = el("button", { type: "button", text: "✕", title: "Supprimer cette année",
            class: "text-red-500 font-bold px-2" });
        del.addEventListener("click", () => row.remove());
        row.appendChild(el("td", {}, [del]));
        histBody.appendChild(row);
    }
    for (let i = 0; i < nbYears; i++) {
        addHistoryRow(Object.fromEntries(HISTORY_FIELDS.map(([k]) => [k, (history[k] || [])[i]])));
    }
    const addYearBtn = el("button", { type: "button", text: "+ Ajouter une année",
        class: "text-indigo-600 font-semibold text-sm" });
    addYearBtn.addEventListener("click", () => addHistoryRow());
    panel.append(section("Historique annuel", el("div", { class: "overflow-x-auto space-y-2" }, [histTable, addYearBtn]),
        "Années terminées uniquement. L'année en cours est calculée automatiquement à partir du bloc « Année en cours »."));

    // Watchlist
    const wlBody = el("tbody");
    const wlTable = el("table", { class: "w-full text-sm" }, [
        el("thead", {}, [el("tr", {}, ["Ticker", "Prix cible $", "Score /30", "Note (facultatif)", ""].map(h =>
            el("th", { class: "text-left p-1 text-xs font-semibold text-slate-600", text: h })))]),
        wlBody
    ]);
    function addWatchRow(w = {}) {
        const row = el("tr");
        [[w.ticker, "min-w-[90px] uppercase"], [w.targetPrice, "min-w-[90px]"], [w.score, "min-w-[70px]"], [w.note, "min-w-[220px]"]]
            .forEach(([v, cls]) => row.appendChild(el("td", { class: "p-1" }, [input(v, cls)])));
        const del = el("button", { type: "button", text: "✕", title: "Retirer de la watchlist", class: "text-red-500 font-bold px-2" });
        del.addEventListener("click", () => row.remove());
        row.appendChild(el("td", {}, [del]));
        wlBody.appendChild(row);
    }
    (data.watchlist || []).forEach(addWatchRow);
    const addWatchBtn = el("button", { type: "button", text: "+ Ajouter une action", class: "text-indigo-600 font-semibold text-sm" });
    addWatchBtn.addEventListener("click", () => addWatchRow());
    panel.append(section("Watchlist", el("div", { class: "overflow-x-auto space-y-2" }, [wlTable, addWatchBtn]),
        "Ticker américain tel qu'utilisé par Finnhub (ex. COST, ADBE, SPGI). Le prix en direct est récupéré automatiquement."));

    // Journal des mouvements
    const txBody = el("tbody");
    const TX_HEAD = ["Date", "Heure", "Type", "Qté", "Produit", "Montant €", "TOB €", "Degiro €", "Autres €", ""];
    const txTable = el("table", { class: "w-full text-sm" }, [
        el("thead", {}, [el("tr", {}, TX_HEAD.map(h => el("th", { class: "text-left p-1 text-xs font-semibold text-slate-600", text: h })))]),
        txBody
    ]);
    function addTxRow(t = {}, atTop = false) {
        const row = el("tr", { class: "border-b border-slate-100" });
        const date = input(t.date, "min-w-[140px]"); date.type = "date";
        const time = input(t.time, "min-w-[95px]"); time.type = "time";
        const type = el("select", { class: "border border-slate-300 rounded-lg px-2 py-1 text-sm" });
        TX_TYPES.forEach(x => { const o = el("option", { text: x }); o.value = x; type.appendChild(o); });
        type.value = TX_TYPES.includes(t.type) ? t.type : "Achat";
        const cells = [date, time, type, input(t.qty, "min-w-[60px]"), input(t.product, "min-w-[200px]"),
            input(t.amount, "min-w-[90px]"), input(t.tob ?? 0, "min-w-[60px]"), input(t.degiro ?? 0, "min-w-[60px]"), input(t.other ?? 0, "min-w-[60px]")];
        cells.forEach(c => row.appendChild(el("td", { class: "p-1" }, [c])));
        const del = el("button", { type: "button", text: "✕", title: "Supprimer ce mouvement", class: "text-red-500 font-bold px-2" });
        del.addEventListener("click", () => row.remove());
        row.appendChild(el("td", {}, [del]));
        if (atTop) txBody.prepend(row); else txBody.appendChild(row);
        return row;
    }
    sortTransactions(transactions).forEach(t => addTxRow(t));
    const addTxBtn = el("button", { type: "button", text: "+ Ajouter une transaction", class: "text-indigo-600 font-semibold text-sm" });
    addTxBtn.addEventListener("click", () => {
        const today = new Date().toISOString().slice(0, 10);
        addTxRow({ date: today }, true).querySelector("input").focus();
    });
    const txSection = section(`Journal des mouvements (${transactions.length})`,
        el("div", { class: "space-y-2" }, [addTxBtn, el("div", { class: "overflow-x-auto max-h-[480px] overflow-y-auto" }, [txTable])]),
        "Montant toujours positif : le type indique le sens. Dépôt ou retrait : laisse la quantité vide. Le produit doit être écrit pareil à chaque fois pour une même action (ex. « Microsoft Corp »).");
    txSection.removeAttribute("open");
    panel.append(txSection);

    // Frais et paramètres
    panel.append(section("Frais et transactions", fieldsGrid(FEE_FIELDS, data.fees || {}, fees)));
    panel.append(section("Paramètres de calcul", fieldsGrid(SETTINGS_FIELDS, data.settings || {}, settings, "md:grid-cols-3"),
        "Le nombre de critères, le nombre de lignes, les années d'expérience et la performance de la dernière année terminée sont recopiés sur la page d'accueil à chaque enregistrement."));

    // Actions
    const status = el("p", { class: "text-sm" });
    const saveBtn = el("button", { type: "button", text: "💾 Enregistrer",
        class: "bg-emerald-600 text-white font-bold px-5 py-2.5 rounded-lg hover:bg-emerald-500" });
    const cancelBtn = el("button", { type: "button", text: "Annuler",
        class: "bg-slate-100 text-slate-700 font-bold px-5 py-2.5 rounded-lg hover:bg-slate-200" });
    panel.append(el("div", { class: "flex items-center gap-3 sticky bottom-0 bg-white py-3" }, [saveBtn, cancelBtn, status]));

    cancelBtn.addEventListener("click", () => overlay.classList.add("hidden"));

    saveBtn.addEventListener("click", async () => {
        status.className = "text-sm text-slate-600";
        status.textContent = "Enregistrement…";
        saveBtn.disabled = true;
        try {
            const out = {
                totalInvested: toNumber(general.totalInvested.value, "Total investi"),
                cash: toNumber(general.cash.value, "Cash"),
                current: {}, settings: {}, fees: {}, history: {},
                positions: positions.map((pos, i) => {
                    const o = { ticker: pos.ticker, cotation: [] };
                    POSITION_TABLES.forEach(([, fields]) => fields.forEach(([k, label, type]) => {
                        const v = posInputs[i][k].value;
                        setPath(o, k, type === "months" ? parseMonths(v, pos.ticker)
                            : (type === "optional" && String(v).trim() === "") ? null
                            : toNumber(v, `${pos.ticker} – ${label}`));
                    }));
                    return o;
                }),
                updatedAt: new Date().toISOString()
            };
            CURRENT_FIELDS.forEach(([k, l]) => out.current[k] = toNumber(current[k].value, l));
            out.goals = goalInputs.map(({ sel, tgt }, n) => {
                const target = toNumber(tgt.value, `Objectif ${n + 1}`);
                if (target === 0) throw new Error(`Objectif ${n + 1} : la valeur visée ne peut pas être 0`);
                return { metric: sel.value, target };
            });
            SETTINGS_FIELDS.forEach(([k, l]) => out.settings[k] = toNumber(settings[k].value, l));
            FEE_FIELDS.forEach(([k, l]) => setPath(out.fees, k, toNumber(fees[k].value, l)));

            HISTORY_FIELDS.forEach(([k]) => out.history[k] = []);
            [...histBody.querySelectorAll("tr")].forEach(row => {
                const cells = row.querySelectorAll("input");
                HISTORY_FIELDS.forEach(([k, l], j) => out.history[k].push(toNumber(cells[j].value, `Historique – ${l}`)));
            });
            // years = années terminées + année en cours (utilisé pour les axes des graphiques)
            out.history.years.push(out.current.year);

            out.watchlist = [...wlBody.querySelectorAll("tr")].map(row => {
                const [t, target, score, note] = [...row.querySelectorAll("input")].map(i => i.value.trim());
                const ticker = t.toUpperCase();
                if (!/^[A-Z0-9.\-]{1,10}$/.test(ticker)) throw new Error(`Watchlist : ticker invalide « ${t} »`);
                return {
                    ticker,
                    targetPrice: toNumber(target, `Watchlist ${ticker} – prix cible`),
                    score: score === "" ? null : toNumber(score, `Watchlist ${ticker} – score`),
                    note
                };
            });

            out.transactions = [...txBody.querySelectorAll("tr")].map((row, i) => {
                const [date, time, qty, product, amount, tob, degiro, other] = [...row.querySelectorAll("input")].map(x => x.value.trim());
                const type = row.querySelector("select").value;
                const where = `Mouvement ${date || "#" + (i + 1)}`;
                if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`${where} : date manquante`);
                if (!TX_TYPES.includes(type)) throw new Error(`${where} : type inconnu`);
                const isCash = type === "Dépôt" || type === "Retrait";
                if (!isCash && !product) throw new Error(`${where} : indique le produit`);
                return {
                    date, time, type,
                    qty: qty === "" ? null : toNumber(qty, `${where} – quantité`),
                    product: isCash ? (product || "Liquidités") : product,
                    amount: Math.abs(toNumber(amount, `${where} – montant`)),
                    tob: tob === "" ? 0 : toNumber(tob, `${where} – TOB`),
                    degiro: degiro === "" ? 0 : toNumber(degiro, `${where} – frais Degiro`),
                    other: other === "" ? 0 : toNumber(other, `${where} – autres frais`)
                };
            });
            out.transactions = sortTransactions(out.transactions).reverse(); // ordre chronologique

            await setDoc(PORTFOLIO_REF, out);

            // Chiffres publics de la page d'accueil (lisibles sans connexion)
            let homeWarning = "";
            try {
                const lastIdx = out.history.returnPercent.length - 1; // dernière année terminée
                await setDoc(doc(db, "public", "home"), {
                    linesCount: out.positions.length,
                    experienceYears: out.current.year - out.history.years[0] + 1,
                    qualityCriteria: out.settings.qualityCriteria,
                    lastYear: lastIdx >= 0 ? out.history.years[lastIdx] : null,
                    lastYearPerf: lastIdx >= 0 ? out.history.returnPercent[lastIdx] : null,
                    updatedAt: out.updatedAt
                });
            } catch (e) {
                console.error("Accueil non mis à jour :", e);
                homeWarning = " (accueil non mis à jour : ajoute la règle « public » dans Firestore)";
            }
            status.className = "text-sm text-emerald-600 font-semibold";
            status.textContent = "✅ Enregistré ! Rechargement…" + homeWarning;
            setTimeout(() => location.reload(), homeWarning ? 4000 : 800);
        } catch (e) {
            console.error(e);
            status.className = "text-sm text-red-600 font-semibold";
            status.textContent = `❌ ${e.message}`;
            saveBtn.disabled = false;
        }
    });
    return overlay;
}
