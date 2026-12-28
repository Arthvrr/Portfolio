// js/portfolio-data.js
// Charge les données du portefeuille depuis Firestore (portfolio/main) et,
// pour le compte administrateur uniquement, affiche un panneau d'édition.
// La vraie protection est la règle Firestore : seul l'UID admin peut écrire portfolio/*.

import { auth, db, doc, getDoc, setDoc, onAuthStateChanged } from './firebase-config.js';

const ADMIN_UID = "Kb06OilqAFbpB0gPWAWaWaDaWlf1";
const PORTFOLIO_REF = doc(db, "portfolio", "main");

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
    if (user.uid === ADMIN_UID) setupEditor(data);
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
        ["taxes", "Frais payés €"]
    ]],
    ["Valorisation", [
        ["gurufocusPrice", "Prix GuruFocus $"], ["tipranksPrice", "Prix TipRanks $"],
        ["targetPrice", "Prix cible $"], ["peMedian10y", "PE médian 10 ans"], ["usaSalesPct", "Part ventes USA (0 à 1)"]
    ]],
    ["Qualité (ScoreCard)", [
        ["score", "Score /30"],
        ...SEGMENTS.map((seg, i) => [`cotation.${i}`, `${seg} %`])
    ]]
];

const CURRENT_FIELDS = [
    ["year", "Année"], ["startValue", "Valeur au 1er janvier €"], ["invested", "Investi cette année €"],
    ["dividendsReceived", "Dividendes nets reçus €"], ["buys", "Achats"], ["sells", "Ventes"],
    ["deposits", "Dépôts"], ["withdrawals", "Retraits"],
    ["walletGoal", "Objectif portefeuille €"], ["dividendGoal", "Objectif dividendes nets €"]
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
    ["oldStocksTaxes", "Frais anciennes actions €"],
    ["stocksVsNotPF.0", "Frais actions actuelles €"], ["stocksVsNotPF.1", "Frais anciennes positions €"],
    ["transactionAmountsPerType.0", "Montant achats €"], ["transactionAmountsPerType.1", "Montant ventes €"],
    ["transactionAmountsPerType.2", "Montant dépôts €"], ["transactionAmountsPerType.3", "Montant retraits €"]
];

const SETTINGS_FIELDS = [
    ["safetyMargin", "Marge de sécurité (0,10 = 10 %)"],
    ["netDividendRatio", "Ratio dividendes nets (0,85 = 15 % retenus)"]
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

function setupEditor(existing) {
    const data = JSON.parse(JSON.stringify(existing || window.SP_DEFAULT_DATA));
    const history = data.history || {};
    const nbYears = (history.returnEuro || []).length;
    // years contient les années passées + l'année en cours en dernier
    if (data.current && data.current.year == null) {
        data.current.year = (history.years || [])[nbYears] ?? new Date().getFullYear();
    }

    const openBtn = el("button", { type: "button",
        text: existing ? "✏️ Modifier le portefeuille" : "☁️ Créer les données dans Firestore",
        class: "fixed bottom-6 right-6 z-50 bg-indigo-600 text-white font-bold px-5 py-3 rounded-full shadow-lg hover:bg-indigo-500" });
    document.body.appendChild(openBtn);

    const overlay = el("div", { class: "fixed inset-0 z-50 bg-slate-900/60 hidden overflow-y-auto p-4" });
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
            : title.startsWith("Qualité") ? "Note de 0 à 100 pour chaque segment de la ScoreCard." : null;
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

    // Frais et paramètres
    panel.append(section("Frais et transactions", fieldsGrid(FEE_FIELDS, data.fees || {}, fees)));
    panel.append(section("Paramètres de calcul", fieldsGrid(SETTINGS_FIELDS, data.settings || {}, settings, "md:grid-cols-2")));

    // Actions
    const status = el("p", { class: "text-sm" });
    const saveBtn = el("button", { type: "button", text: "💾 Enregistrer",
        class: "bg-emerald-600 text-white font-bold px-5 py-2.5 rounded-lg hover:bg-emerald-500" });
    const cancelBtn = el("button", { type: "button", text: "Annuler",
        class: "bg-slate-100 text-slate-700 font-bold px-5 py-2.5 rounded-lg hover:bg-slate-200" });
    panel.append(el("div", { class: "flex items-center gap-3 sticky bottom-0 bg-white py-3" }, [saveBtn, cancelBtn, status]));

    openBtn.addEventListener("click", () => overlay.classList.remove("hidden"));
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
                        setPath(o, k, type === "months" ? parseMonths(v, pos.ticker) : toNumber(v, `${pos.ticker} – ${label}`));
                    }));
                    return o;
                }),
                updatedAt: new Date().toISOString()
            };
            CURRENT_FIELDS.forEach(([k, l]) => out.current[k] = toNumber(current[k].value, l));
            SETTINGS_FIELDS.forEach(([k, l]) => out.settings[k] = toNumber(settings[k].value, l));
            FEE_FIELDS.forEach(([k, l]) => setPath(out.fees, k, toNumber(fees[k].value, l)));

            HISTORY_FIELDS.forEach(([k]) => out.history[k] = []);
            [...histBody.querySelectorAll("tr")].forEach(row => {
                const cells = row.querySelectorAll("input");
                HISTORY_FIELDS.forEach(([k, l], j) => out.history[k].push(toNumber(cells[j].value, `Historique – ${l}`)));
            });
            // years = années terminées + année en cours (utilisé pour les axes des graphiques)
            out.history.years.push(out.current.year);

            await setDoc(PORTFOLIO_REF, out);
            status.className = "text-sm text-emerald-600 font-semibold";
            status.textContent = "✅ Enregistré ! Rechargement…";
            setTimeout(() => location.reload(), 800);
        } catch (e) {
            console.error(e);
            status.className = "text-sm text-red-600 font-semibold";
            status.textContent = `❌ ${e.message}`;
            saveBtn.disabled = false;
        }
    });
}
