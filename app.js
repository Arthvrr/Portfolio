//TRANSITION FLUIDE POUR ALLER À ENDROITS DE LA PAGE
document.querySelectorAll('.link-page a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
document.querySelectorAll('.link-page-asml a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
document.querySelectorAll('.link-page-googl a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
document.querySelectorAll('.link-page-ma a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
document.querySelectorAll('.link-page-msft a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
document.querySelectorAll('.link-page-v a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

//GÉRER L'ACCORDÉON + DEPLIEMENT SMOOTH
document.addEventListener("DOMContentLoaded", function() {
  var accordions = document.getElementsByClassName("accordion");
  
  for (var i = 0; i < accordions.length; i++) {
    accordions[i].addEventListener("click", function() {
      this.classList.toggle("active");
      var panel = this.nextElementSibling;
      
      if (panel.style.display === "block") {
        panel.style.maxHeight = "0";
        setTimeout(function() {
          panel.style.display = "none";
        }, 300); // Temps de la transition en millisecondes
      } else {
        panel.style.display = "block";
        setTimeout(function() {
          panel.style.maxHeight = panel.scrollHeight + "px";
        }, 10); // Petit délai pour permettre l'animation
      }
    });
  }
});


//CHANGER COULEUR BACKGROUND SI POSITIF/NÉGATIF
function changeBackgroundColor(diffEuro,diffPercent){
    // Couleur du gain total et de la performance (vert / rouge), via les classes du dashboard
    const tone = (el, v) => {
        if (!el) return;
        el.classList.remove('is-up', 'is-down');
        if (parseFloat(v) > 0) el.classList.add('is-up');
        else if (parseFloat(v) < 0) el.classList.add('is-down');
    };
    tone(document.getElementById('return-euro'), diffEuro);
    tone(document.getElementById('return-percent'), diffPercent);
}





// Formatage des montants affichés (ex. 28 795,07 €)
function fmtEUR(v) {
    return Number(v).toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
}
function fmtNum(v) {
    return Number(v).toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmtPct(v, signed = false) {
    const n = Number(v);
    return (signed && n > 0 ? '+' : '') + n.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' %';
}

//TOUTES LES VARIABLES UTILISÉES

var totalInvested = 19000; // montant total investi
var totalInvestedCell = document.getElementById("invested");
totalInvestedCell.textContent = fmtEUR(totalInvested);

var CashOnHand = 148.16; // cash disponible
var cashCell = document.getElementById("cash");
cashCell.textContent = fmtEUR(CashOnHand);

var tickerOfShares = ["ASML", "GOOGL","MA", "MSFT","NVDA","TSM", "V"]; // tickers
var numberOfShares = [6, 20, 6, 9, 20,4, 10]; // nombres d'actions
var pruOfShares = [689.615, 166.19625, 439.615833, 368.96, 184.04,451.39, 274.796]; // PRU des actions

var stocksPrice = []; // prix actuels des actions, en $
let totalPRU = 0;
const valueOfStocks = []; // liste pour stocker les valeurs des actions, en $
let totalValue = 0; // valeur actuelle du portefeuille, en $

var finalValueOfStocks = []; // liste pour stocker les valeurs des actions, en €
var finalValue = 0; // valeur actuelle du portefeuille, en €

var averageValuePerStocks //valeur moyenne par action

var diffList = [];
var diffPercentList = [];

var stocksPERatio = []; // PE Ratio de toutes les actions
var tenyearsPERatio = [37.05,27.61,37.76,32.56,52.81,20.5,33.45] // PE Ratio médian des 10 dernières années
var forwardPERatio = []; // PE forward (bénéfices attendus sur 12 mois), saisi à la main dans « Modifier le portefeuille » ; vide = non renseigné
var gurufocusPrice = [1187.73,247.65,671.21,573.25,375.41,375.06,419.22]
var tipsrankPrice = [2391.80,424.83,661,560.52,308.69,883,422.78]
var stocksFairPrice = []; // Liste des scores de prix juste
var valuationScore = []; // Score de valorisation de chaque actions

var dividendPerShares = [7.42, 0.88, 3.04, 3.32, 1,4.07,2.68]; // liste pour stocker les dividendes versés par actions en $

var totalDividendPerShares = []; //liste pour stocker les dividendes versés par action en €

var totalDividend = 0; //motant total des dividendes touchés par an

var yieldOfShares = [];

var yieldOfWallet = 0; //Rendement total du portefeuille

var years = [2022,2023,2024,2025,2026]; // liste des années, pour les graphes de retours annuels et invested vs wallet value

var months = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];

var dividendPerMonth = [];

var dividendPerMonthNet = [];

var annualReturnEuro = [0,442.03,2104.53,3533.41]; // liste des retours annuels, en euro

var annualReturnPercent = [0,8.26,30.76,18.55]; //liste des retours annuels, en pourcent

var annualDividendReceived = [12.35, 41.31,42.4,73.62]; //liste des dividendes annuels nets reçus

var totalGainWithoutDividend = 0; //gain total en bourse des plus-value (sans dividendes reçus)

var annualInvested = [0,5350,6400,16500]; //liste qui stocke le nombres d'euros investi par an

var walletEndYear = [0,5792.03,8946.56,22579.97]; //liste qui stocke la valeur du portefeuille à la fin de chaque année

var ASMLCotation = [67,83,50,100,100];
var GOOGLCotation = [100,67,33,100,67];
var MACotation = [67,100,100,33,100];
var MSFTCotation = [100,67,67,100,67];
var NVDACotation = [100,100,100,100,100];
var TSMCotation = [67,100,83,100,83];
var VCotation = [67,100,83,100,100];
var stocksCotation = [ASMLCotation,GOOGLCotation,MACotation,MSFTCotation,NVDACotation,TSMCotation,VCotation];

var ASMLScore = 24;
var GOOGLScore = 23;
var MAScore = 24;
var MSFTScore = 24;
var NVDAScore = 30;
var TSMScore = 26;
var VScore = 27;
var stocksScore = [ASMLScore, GOOGLScore, MAScore,MSFTScore,NVDAScore,TSMScore,VScore];

var annualMarketReturnPercent = [-19.44,24.23,23.31,15.96]; //retour annuels du S&P500 en pourcent (source : https://www.macrotrends.net/2526/sp-500-historical-annual-returns)
var targetPrices = [1200,250,500,400,170,400,300]

var weightOfStocks = []; //liste qui représente le poids de chaque action du Portefeuille en % (valeurs : [0.24,0.26,0.3,0.2])
var weightedAverages = [];


var dividendData = Array(months.length).fill(0).map(() => Array(tickerOfShares.length).fill(0)); //Matrice qui représente qui pour chaque action le montant versé en dividende pour tout les mois


var stocksDividendGrowth = [14, 0, 15, 10, 16,16, 15]; //Tableau représentant les pourcentages d'augmentation du dividende sur 5 ans des actions du portefeuille
var futureYears = []; //Tableau qui va contenir le nombre des 11 prochaines années (2025,2026,2027,...,2035)
var futureDividendsReceived = []; //Tableau qui va contenir le montant brut estimé des dividendes reçu lors des 11 prochaines années

var USASalesPercentage = [0.125,0.482,0.29,0.515,0.693,0.744,0.391]

var transactionsperYear = [0,70,21,18]
var buysPerYear = [0,37,6,11]
var sellsPerYear = [0,12,1,3]
var depositsPerYear = [0,20,13,4]
var withdrawalsPerYear = [0,1,1,0]

var TOBTax = 129.4;
var DegiroTax = 126.00;
var otherTax = 2.46;

var stocksTaxes = [3637.07, 2944.82, 2384, 2998.43, 3174.7,1616.72, 2495.34, 13997.29] //ASML, GOOGL, MA, MSFT, NVDA, TSM, V, Old Stocks
var stocksVsNotPFTaxes = [105.73,141.47]

var TransactionsAmountPerType = [27871.65, 9053.85, 19110, 110] //Achat, vente, dépôt, retrait

// Mois de versement des dividendes de chaque action (même ordre que tickerOfShares)
var dividendMonthsOfShares = [
    ["Février","Mai","Août","Novembre"],   // ASML
    ["Mars","Juin","Septembre","Décembre"], // GOOGL
    ["Février","Mai","Août","Novembre"],   // MA
    ["Mars","Juin","Septembre","Décembre"], // MSFT
    ["Avril","Juin","Octobre","Décembre"],  // NVDA
    ["Janvier","Avril","Juillet","Octobre"],// TSM
    ["Mars","Juin","Septembre","Décembre"]  // V
];

// Paramètres de calcul
var SP_settings = {
    safetyMargin: 0.10,    // marge de sécurité appliquée au prix juste (10 %)
    netDividendRatio: 0.85, // dividendes nets = bruts x 0,85 (retenue à la source)
    qualityCriteria: 15     // nombre de critères de la ScoreCard (affiché sur l'accueil)
};

// Année en cours (anciennes variables "temp" de main())
var SP_current = {
    startValue: 22579.97,     // valeur du portefeuille au 1er janvier
    invested: 2500,           // montant investi depuis le 1er janvier
    dividendsReceived: 99.59, // dividendes nets reçus cette année
    buys: 3, sells: 0, deposits: 5, withdrawals: 0,
    walletGoal: 50000,        // objectif de valeur du portefeuille
    dividendGoal: 100         // objectif de dividendes nets de l'année
};


// ===================================================================================
// DONNÉES DU PORTEFEUILLE DANS FIRESTORE (document portfolio/main)
// Les valeurs ci-dessus servent de secours si Firestore est indisponible,
// et de point de départ pour créer le document la première fois.
// ===================================================================================

function exportPortfolioData() {
    const oldStocksTaxes = stocksTaxes.length > tickerOfShares.length ? stocksTaxes[stocksTaxes.length - 1] : 0;
    return JSON.parse(JSON.stringify({
        totalInvested: totalInvested,
        cash: CashOnHand,
        current: SP_current,
        settings: SP_settings,
        goals: SP_getGoals(),
        positions: tickerOfShares.map((t, i) => ({
            ticker: t,
            shares: numberOfShares[i],
            pru: pruOfShares[i],
            dividendPerShare: dividendPerShares[i],
            dividendGrowth5y: stocksDividendGrowth[i],
            peMedian10y: tenyearsPERatio[i],
            forwardPE: Number.isFinite(forwardPERatio[i]) ? forwardPERatio[i] : null,
            gurufocusPrice: gurufocusPrice[i],
            tipranksPrice: tipsrankPrice[i],
            targetPrice: targetPrices[i],
            usaSalesPct: USASalesPercentage[i],
            score: stocksScore[i],
            cotation: stocksCotation[i],
            dividendMonths: dividendMonthsOfShares[i],
            taxes: stocksTaxes[i]
        })),
        history: {
            years: years,
            returnEuro: annualReturnEuro,
            returnPercent: annualReturnPercent,
            dividendsReceived: annualDividendReceived,
            invested: annualInvested,
            walletEndYear: walletEndYear,
            sp500ReturnPercent: annualMarketReturnPercent,
            transactions: transactionsperYear,
            buys: buysPerYear,
            sells: sellsPerYear,
            deposits: depositsPerYear,
            withdrawals: withdrawalsPerYear
        },
        fees: {
            tob: TOBTax,
            degiro: DegiroTax,
            other: otherTax,
            oldStocksTaxes: oldStocksTaxes,
            stocksVsNotPF: stocksVsNotPFTaxes,
            transactionAmountsPerType: TransactionsAmountPerType
        }
    }));
}

function applyPortfolioData(d) {
    totalInvested = Number(d.totalInvested);
    CashOnHand = Number(d.cash);
    totalInvestedCell.textContent = fmtEUR(totalInvested);
    cashCell.textContent = fmtEUR(CashOnHand);
    Object.assign(SP_current, d.current || {});
    Object.assign(SP_settings, d.settings || {});
    if (Array.isArray(d.goals) && d.goals.length) SP_goals = d.goals;

    const p = d.positions || [];
    tickerOfShares = p.map(x => x.ticker);
    numberOfShares = p.map(x => Number(x.shares));
    pruOfShares = p.map(x => Number(x.pru));
    dividendPerShares = p.map(x => Number(x.dividendPerShare));
    stocksDividendGrowth = p.map(x => Number(x.dividendGrowth5y));
    tenyearsPERatio = p.map(x => Number(x.peMedian10y));
    forwardPERatio = p.map(x => (x.forwardPE == null || x.forwardPE === '') ? null : Number(x.forwardPE));
    gurufocusPrice = p.map(x => Number(x.gurufocusPrice));
    tipsrankPrice = p.map(x => Number(x.tipranksPrice));
    targetPrices = p.map(x => Number(x.targetPrice));
    USASalesPercentage = p.map(x => Number(x.usaSalesPct));
    stocksScore = p.map(x => Number(x.score));
    stocksCotation = p.map(x => (x.cotation || []).map(Number));
    dividendMonthsOfShares = p.map((x, i) => (x.dividendMonths && x.dividendMonths.length) ? x.dividendMonths : (dividendMonthsOfShares[i] || []));
    dividendData = Array(months.length).fill(0).map(() => Array(p.length).fill(0));
    // Les graphiques par action utilisent ASMLCotation, MSFTCotation, etc.
    p.forEach((x, i) => { window[x.ticker + 'Cotation'] = stocksCotation[i]; });

    const f = d.fees || {};
    stocksTaxes = p.map(x => Number(x.taxes || 0)).concat([Number(f.oldStocksTaxes || 0)]);
    TOBTax = Number(f.tob); DegiroTax = Number(f.degiro); otherTax = Number(f.other);
    if (f.stocksVsNotPF) stocksVsNotPFTaxes = f.stocksVsNotPF.map(Number);
    if (f.transactionAmountsPerType) TransactionsAmountPerType = f.transactionAmountsPerType.map(Number);

    const h = d.history || {};
    if (h.years) years = h.years.map(Number);
    if (h.returnEuro) annualReturnEuro = h.returnEuro.map(Number);
    if (h.returnPercent) annualReturnPercent = h.returnPercent.map(Number);
    if (h.dividendsReceived) annualDividendReceived = h.dividendsReceived.map(Number);
    if (h.invested) annualInvested = h.invested.map(Number);
    if (h.walletEndYear) walletEndYear = h.walletEndYear.map(Number);
    if (h.sp500ReturnPercent) annualMarketReturnPercent = h.sp500ReturnPercent.map(Number);
    if (h.transactions) transactionsperYear = h.transactions.map(Number);
    if (h.buys) buysPerYear = h.buys.map(Number);
    if (h.sells) sellsPerYear = h.sells.map(Number);
    if (h.deposits) depositsPerYear = h.deposits.map(Number);
    if (h.withdrawals) withdrawalsPerYear = h.withdrawals.map(Number);
}

// Copie des valeurs codées en dur, prise avant que main() ne les modifie.
var SP_DEFAULT_DATA = exportPortfolioData();


//FONCTIONS 

// ---------------------------------------------------------------------------------
// CACHE NAVIGATEUR DES DONNÉES DE MARCHÉ (localStorage)
// - moins de 15 min : on réutilise le cache, aucun appel réseau (rechargement instantané)
// - plus vieux mais du même jour : on affiche le cache tout de suite, on rafraîchit en
//   arrière-plan, puis on propose « Actualiser » quand les nouveaux cours sont prêts
// - jour différent : on recharge tout normalement
// Les PER bougent peu : ils restent valables toute la journée.
// ---------------------------------------------------------------------------------
const SP_CACHE_FRESH_MS = 15 * 60 * 1000;
const SP_CACHE_PREFIX = 'sp-cache:';
let SP_staleRefreshes = [];
function SP_sameDay(t) { const a = new Date(t), b = new Date(); return a.toDateString() === b.toDateString(); }
function SP_cacheRead(url, anyDay = false) {
    try { const c = JSON.parse(localStorage.getItem(SP_CACHE_PREFIX + url)); return c && (anyDay || SP_sameDay(c.t)) ? c : null; }
    catch (e) { return null; }
}
const SP_wait = ms => new Promise(r => setTimeout(r, ms));
// Le serveur gratuit renvoie parfois une erreur pendant son réveil (502/503, ou une page sans CORS) :
// on réessaie 3 fois, puis on se rabat sur le dernier cours connu, même d'un jour précédent.
async function SP_fetchAndStore(url, isValid) {
    let lastErr;
    for (const delay of [0, 3000, 6000, 10000]) {
        if (delay) await SP_wait(delay);
        try {
            const r = await fetch(url);
            if (!r.ok) throw new Error('HTTP ' + r.status);
            const data = await r.json();
            if (isValid(data)) {
                try { localStorage.setItem(SP_CACHE_PREFIX + url, JSON.stringify({ t: Date.now(), data })); } catch (e) {}
                return data;
            }
            lastErr = new Error('Réponse incomplète : ' + JSON.stringify(data).slice(0, 120));
        } catch (e) { lastErr = e; }
    }
    const old = SP_cacheRead(url, true);
    if (old) { console.warn('Cours indisponible, dernier cours connu utilisé :', url); window.SP_usedFallback = true; window.SP_cacheTime = Math.min(window.SP_cacheTime || Infinity, old.t); return old.data; }
    console.error('Échec définitif :', url, lastErr);
    throw lastErr;
}
window.SP_cachedJSON = async function (url, { isValid = () => true, freshMs = SP_CACHE_FRESH_MS } = {}) {
    const c = SP_cacheRead(url);
    if (c && Date.now() - c.t < freshMs) return c.data;
    if (c) {
        // Données du jour mais un peu anciennes : affichées tout de suite, rafraîchies en arrière-plan
        SP_staleRefreshes.push(SP_fetchAndStore(url, isValid).catch(() => null));
        window.SP_cacheTime = Math.min(window.SP_cacheTime || Infinity, c.t);
        return c.data;
    }
    return SP_fetchAndStore(url, isValid);
};
// Nettoie les entrées de plus de 7 jours (les plus récentes servent de secours si le serveur ne répond pas)
try { Object.keys(localStorage).filter(k => k.startsWith(SP_CACHE_PREFIX)).forEach(k => { try { if (Date.now() - JSON.parse(localStorage.getItem(k)).t > 7 * 864e5) localStorage.removeItem(k); } catch (e) { localStorage.removeItem(k); } }); } catch (e) {}

// Petit bandeau « Cours de HH:MM » + bouton Actualiser quand des cours plus récents sont prêts
function SP_showCacheNotice() {
    if (window.SP_usedFallback && window.SP_cacheTime) {
        const when = new Date(window.SP_cacheTime).toLocaleString('fr-BE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
        const bar = document.createElement('div');
        bar.setAttribute('role', 'status');
        bar.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-amber-500 text-slate-900 text-sm font-semibold pl-4 pr-2 py-2 rounded-full shadow-xl';
        const t = document.createElement('span'); t.textContent = `Serveur des cours indisponible : derniers cours connus (${when}).`;
        const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Réessayer';
        b.className = 'bg-slate-900 text-white font-bold px-3 py-1 rounded-full';
        b.addEventListener('click', () => location.reload());
        bar.append(t, b); document.body.appendChild(bar);
        return;
    }
    if (!window.SP_cacheTime || window.SP_cacheTime === Infinity || !SP_staleRefreshes.length) return;
    const hhmm = new Date(window.SP_cacheTime).toLocaleTimeString('fr-BE', { hour: '2-digit', minute: '2-digit' });
    const bar = document.createElement('div');
    bar.id = 'sp-cache-notice';
    bar.setAttribute('role', 'status');
    bar.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-slate-900 text-white text-sm font-medium pl-4 pr-2 py-2 rounded-full shadow-xl';
    bar.innerHTML = `<span>Cours de ${hhmm}, mise à jour en cours…</span>`;
    document.body.appendChild(bar);
    Promise.all(SP_staleRefreshes).then(() => {
        bar.innerHTML = '';
        const t = document.createElement('span'); t.textContent = 'Des cours plus récents sont disponibles.';
        const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Actualiser';
        b.className = 'bg-white text-slate-900 font-bold px-3 py-1 rounded-full hover:bg-slate-100';
        b.addEventListener('click', () => location.reload());
        const x = document.createElement('button'); x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', 'Fermer');
        x.className = 'text-slate-400 hover:text-white px-2';
        x.addEventListener('click', () => bar.remove());
        bar.append(t, b, x);
    });
}

//Obtenir le taux de change Dollar-Euro avec ExchangeRate
// (pas de clé nécessaire pour cette API)

async function getExchangeRate() {
    try {
        const data = await SP_cachedJSON(`https://api.exchangerate-api.com/v4/latest/USD`, { isValid: d => d && d.rates && d.rates.EUR });
        
        if (data && data.rates && data.rates.EUR) {
            const exchangeRate = data.rates.EUR;
            return exchangeRate
        } else {
            console.log("Impossible de récupérer le taux de change pour le moment.");
        }
    } catch (error) {
        console.error('Erreur lors de la récupération du taux de change :', error);
    }
}


// Les cours passent par le backend Render : la clé Finnhub n'est plus dans le navigateur.
const MARKET_API = 'https://stockspickeur-api.onrender.com/api';

// Fonction pour récupérer le prix de l'action
async function getStockPrice(symbol, index) {
    try {
        const data = await SP_cachedJSON(`${MARKET_API}/quote?symbol=${encodeURIComponent(symbol)}`, { isValid: d => d && d.price });

        // Vérifier si les données ont été récupérées avec succès
        if (data.price) {
            const price = data.price;
            stocksPrice[index] = price; // Stocker le prix dans l'indice correspondant de stocksPrice
        } else {
            console.log(`Erreur: Impossible de récupérer les données pour ${symbol}.`);
        }
    } catch (error) {
        console.log('Erreur:', error);
    }
}



// Prix du SPY (actuel et début d'année) via le backend, mis en commun pour ne faire qu'un appel
let spyPromise = null;
function getSPYPrices() {
    if (!spyPromise) {
        spyPromise = SP_cachedJSON(`${MARKET_API}/spy`, { isValid: d => d && d.current })
            .catch(error => {
                console.error('Erreur SPY :', error);
                return { current: null, startOfYear: null };
            });
    }
    return spyPromise;
}

async function getCurrentSPYPrice() {
    return (await getSPYPrices()).current;
}

async function getStartSPYPrice() {
    return (await getSPYPrices()).startOfYear;
}

// Ancien code supprimé et remplacé par la version avec proxy CORS

// Fonction pour récupérer le PE ratio de l'action
async function getPERatio(symbol, index) {
    try {
        // Le PER bouge peu : valable toute la journée
        const data = await SP_cachedJSON(`${MARKET_API}/pe?symbol=${encodeURIComponent(symbol)}`, { isValid: d => d && d.pe, freshMs: 24 * 3600 * 1000 });

        // Vérifier si les données ont été récupérées avec succès
        if (data.pe) {
            const peRatio = data.pe;
            stocksPERatio[index] = parseFloat(peRatio.toFixed(2)); // Stocker le PE ratio dans l'indice correspondant
        } else {
            console.log(`Erreur: Impossible de récupérer les données du PE ratio pour ${symbol}.`);
        }
    } catch (error) {
        console.log('Erreur:', error);
    }
}

// Obtenir le P/E ratio de toutes les actions
async function getAllPERatios() {
    // Requêtes en parallèle (avant : l'une après l'autre)
    await Promise.all(tickerOfShares.map((t, i) => getPERatio(t, i)));
}

// Obtenir le prix de toutes les actions
async function getAllStockPrices() {
    // Requêtes en parallèle (avant : l'une après l'autre)
    await Promise.all(tickerOfShares.map((t, i) => getStockPrice(t, i)));

    // Appel de la fonction pour calculer le coût total de chaque action
    calculateTotalCostOfShares();
}

// Fonction pour calculer le coût total de chaque action
function calculateTotalCostOfShares() {
    totalValue = 0; // Réinitialiser la valeur totale du portefeuille
    totalPRU = 0; // Réinitialiser le PRU total
    valueOfStocks.length = 0; // Réinitialiser la liste de valeurs

    for (let i = 0; i < numberOfShares.length; i++) {
        const totalCost = numberOfShares[i] * stocksPrice[i]; // Multiplication
        totalValue += totalCost; // Accumuler la valeur totale du portefeuille
        totalPRU += Number((pruOfShares[i] * numberOfShares[i]).toFixed(2)); // Accumuler le PRU total
        
        // Ajouter la valeur totale de chaque action au tableau valueOfStocks
        valueOfStocks.push(totalCost);
    }
}

// Fonction pour calculer la performance en euro et % de chaque action
function calculatePerformanceForAllStocks(currentPrices, pruList, numberOfSharesList) {
    for (let i = 0; i < pruList.length; i++) {
        const currentPrice = currentPrices[i];
        const pru = pruList[i];
        const numberOfShares = numberOfSharesList[i];
        const diffEuro = ((currentPrice - pru) * numberOfShares).toFixed(2);
        const diffPercent = (((currentPrice - pru) / pru) * 100).toFixed(2);
        diffList.push(Number(diffEuro));
        diffPercentList.push(Number(diffPercent));
    }
    return {
        diffList: diffList,
        diffPercentList: diffPercentList
    };
}


function calculateTotalDividendPerShare(exchangeRate) {
    totalDividendPerShares.length = 0; // Réinitialiser le tableau des totaux de dividendes par action
    
    for (let i = 0; i < numberOfShares.length; i++) {
        const toPush = Number(((numberOfShares[i] * dividendPerShares[i]) * exchangeRate).toFixed(2)); // Calculer le total des dividendes pour cette action
        totalDividendPerShares.push(toPush); // Ajouter le total des dividendes au tableau
        totalDividend += toPush;
        
    }
}

// Fonction pour calculer le rendement de chaque action
function calculateYieldOfShares() {
    yieldOfShares.length = 0; // Réinitialiser le tableau des rendements par action
    
    for (let i = 0; i < numberOfShares.length; i++) {
        const yield = Number((100 * (dividendPerShares[i] / stocksPrice[i])).toFixed(2)); // Calculer le rendement pour cette action
        yieldOfShares.push(yield); // Ajouter le rendement au tableau
    }
}

// fonction pour calculer le montant en dividende brut par mois reçus
function calculateDividendPerMonth() {
    // Les mois de versement de chaque action sont dans dividendMonthsOfShares (modifiables dans le panneau admin)
    for (let i = 0; i < months.length; i++) {
        var monthlyDividend = 0;
        for (let j = 0; j < tickerOfShares.length; j++) {
            const paid = dividendMonthsOfShares[j] || [];
            if (paid.includes(months[i])) monthlyDividend += totalDividendPerShares[j] / paid.length;
        }
        dividendPerMonth.push(Number(monthlyDividend.toFixed(2)));
    }
}
function calculateNetDividendPerMonth() {

    //var dividendPerMonthNet = [];

    var ratio = SP_settings.netDividendRatio; // part nette après retenues à la source

    for (let i = 0; i < dividendPerMonth.length; i++) {
        var netDividend = dividendPerMonth[i] * ratio;
        dividendPerMonthNet.push(Number(netDividend.toFixed(2)));
    }
    return dividendPerMonthNet;
}

function calculateStackedDividendPerMonth() {
    for (let i = 0; i < months.length; i++) {
        for (let j = 0; j < tickerOfShares.length; j++) {
            const paid = dividendMonthsOfShares[j] || [];
            dividendData[i][j] = paid.includes(months[i]) ? Number((totalDividendPerShares[j] / paid.length).toFixed(2)) : 0;
        }
    }
    return dividendData;
}



// Fonction pour remplir le tableau des prix actuels des actions
function fillStockPrices() {
    // Sélectionner tous les éléments <td> avec l'ID "price"
    var priceCells = document.querySelectorAll('#price');

    // Parcourir chaque élément <td> et mettre à jour son contenu avec le prix correspondant
    priceCells.forEach(function(cell, index) {
        // Vérifier si l'index est valide dans le tableau stockPrices
        if (index < stocksPrice.length) {
            // Mettre à jour le contenu de la cellule avec le prix correspondant
            cell.textContent = fmtNum(stocksPrice[index]);
        } else {
            // Afficher un message d'erreur si l'index est en dehors des limites du tableau
            console.error('Index out of range for stock prices array.');
        }
    });
}

// Fonction pour remplir le tableau des PRU
function fillAveragePrices() {
    // Sélectionner tous les éléments <td> avec l'ID "price"
    var priceCells = document.querySelectorAll('#average-price');

    // Parcourir chaque élément <td> et mettre à jour son contenu avec le prix correspondant
    priceCells.forEach(function(cell, index) {
        // Vérifier si l'index est valide dans le tableau stockPrices
        if (index < stocksPrice.length) {
            // Mettre à jour le contenu de la cellule avec le prix correspondant
            cell.textContent = fmtNum(pruOfShares[index]);
        } else {
            // Afficher un message d'erreur si l'index est en dehors des limites du tableau
            console.error('Index out of range for stock prices array.');
        }
    });
}

// Fonction pour remplir le tableau des nombres de positions par action
function fillNumberOfShares() {
    // Sélectionner tous les éléments <td> avec l'ID "price"
    var priceCells = document.querySelectorAll('#shares');

    // Parcourir chaque élément <td> et mettre à jour son contenu avec le prix correspondant
    priceCells.forEach(function(cell, index) {
        // Vérifier si l'index est valide dans le tableau stockPrices
        if (index < stocksPrice.length) {
            // Mettre à jour le contenu de la cellule avec le prix correspondant
            cell.textContent = (numberOfShares[index]);
        } else {
            // Afficher un message d'erreur si l'index est en dehors des limites du tableau
            console.error('Index out of range for stock prices array.');
        }
    });
}

// Fonction pour remplir le tableau de la valeur totale par action
function fillValueOfStocks(stockPrices,exchangeRate) {
    // Sélectionner tous les éléments <td> avec l'ID "price"
    var priceCells = document.querySelectorAll('#value');

    // Parcourir chaque élément <td> et mettre à jour son contenu avec le prix correspondant
    priceCells.forEach(function(cell, index) {
        // Vérifier si l'index est valide dans le tableau stockPrices
        if (index < stocksPrice.length) {
            // Mettre à jour le contenu de la cellule avec le prix correspondant
            toAdd = Number((valueOfStocks[index] * exchangeRate).toFixed(2));
            cell.textContent = fmtEUR(toAdd);
            finalValueOfStocks.push(toAdd);
        } else {
            // Afficher un message d'erreur si l'index est en dehors des limites du tableau
            console.error('Index out of range for stock prices array.');
        }
    });
}

// Fonction pour remplir le tableau du retour sur investissement en euro par action
function fillReturnInEuros(diffListEuro) {
    // Sélectionner tous les éléments <td> avec l'ID "price"
    var priceCells = document.querySelectorAll('#perf-euro');

    // Parcourir chaque élément <td> et mettre à jour son contenu avec le prix correspondant
    priceCells.forEach(function(cell, index) {
        // Vérifier si l'index est valide dans le tableau stockPrices
        if (index < stocksPrice.length) {
            // Mettre à jour le contenu de la cellule avec le prix correspondant
            const diffEuro = parseFloat(diffListEuro[index]);
            cell.textContent = (diffEuro > 0 ? '+' : '') + fmtEUR(diffEuro);
            cell.classList.remove('is-up', 'is-down');
            if (diffEuro > 0) cell.classList.add('is-up');
            else if (diffEuro < 0) cell.classList.add('is-down');


        } else {
            // Afficher un message d'erreur si l'index est en dehors des limites du tableau
            console.error('Index out of range for stock prices array.');
        }
    });
}

// Fonction pour remplir le tableau du retour sur investissement en % par action
function fillReturnInPercent(diffPercentList) {
    // Sélectionner tous les éléments <td> avec l'ID "price"
    var priceCells = document.querySelectorAll('#perf-percent');

    // Parcourir chaque élément <td> et mettre à jour son contenu avec le prix correspondant
    priceCells.forEach(function(cell, index) {
        // Vérifier si l'index est valide dans le tableau stockPrices
        if (index < stocksPrice.length) {
            // Mettre à jour le contenu de la cellule avec le prix correspondant
            const diffPercent = parseFloat(diffPercentList[index]);
            cell.textContent = fmtPct(diffPercent, true);
            cell.classList.remove('is-up', 'is-down');
            if (diffPercent > 0) cell.classList.add('is-up');
            else if (diffPercent < 0) cell.classList.add('is-down');

        } else {
            // Afficher un message d'erreur si l'index est en dehors des limites du tableau
            console.error('Index out of range for stock prices array.');
        }
    });
}

// fonction pour calculer le poids en pourcentage de chaque action du portefeuille
function calculateWeightOfStocks(finalValueOfStocks,finalValue) {

    for (let i = 0; i < tickerOfShares.length; i++){
        var toAdd = Number((finalValueOfStocks[i] / finalValue).toFixed(3));
        weightOfStocks.push(toAdd);
    }
}

// fonction pour calculer le score pondéré de chaque critère de mon portefeuille
function calculateWeightedAverage(stocksCotation) {
        const numberOfStocks = stocksCotation.length;
        const numberOfSectors = stocksCotation[0].length;

        for (let i = 0; i < numberOfSectors; i++) {
            let totalWeightedSum = 0;
            let totalWeight = 0;

            for (let j = 0; j < numberOfStocks; j++) {
                totalWeightedSum += stocksCotation[j][i] * weightOfStocks[j];
                totalWeight += weightOfStocks[j];
            }
            weightedAverages.push(Number((totalWeightedSum / totalWeight).toFixed(2)));
        }
    }

// fonction permettant de remplir le tableau futureYears (du nombre des 10 prochaines années)
function calculateFutureYears() {

    var currentYear = years[(years.length)-1];

    for (let i = 0; i < 10; i++){
        futureYears.push(currentYear);
        currentYear++;
    }
}

// Fonction pour calculer le pourcentage pondéré d'augmentation des dividendes
function calculateWeightedDividendGrowth(stocksDividendGrowth, weightOfStocks) {
    let weightedDividendGrowth = 0; // Initialisation locale

    for (let i = 0; i < stocksDividendGrowth.length; i++) {
        weightedDividendGrowth += stocksDividendGrowth[i] * weightOfStocks[i];
    }

    weightedDividendGrowth = parseFloat(weightedDividendGrowth.toFixed(2));

    return weightedDividendGrowth; // Retourne la valeur calculée
}

// fonction permettant de calculer le montant en dividende reçu estimé lors des 10 prochaines années
function calculateFutureDividends() {

    var growth = calculateWeightedDividendGrowth(stocksDividendGrowth,weightOfStocks);

    var tempDividendReceived  = totalDividend;
    futureDividendsReceived.push(tempDividendReceived); //dividendes bruts actuels la première année

    for (let i = 0; i < 10; i++){
        var toFill = tempDividendReceived + (tempDividendReceived * (growth/100));
        toFill = parseFloat(toFill.toFixed(2));
        tempDividendReceived = toFill;
        futureDividendsReceived.push(toFill);
    }
}


// GRAPHIQUES
// Données pour le premier graphique
function draw1(CashOnHand,finalValue) {
    var ctx = document.getElementById('1Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Cash dispo en €', 'Placements en €'],
            datasets: [{
                data: [CashOnHand, finalValue],
                backgroundColor: [
                    'rgba(255, 215, 0, 0.5)', // Couleur pour Cash On Hand
                    'rgba(54, 162, 235, 0.5)'  // Couleur pour Final Value
                ],
                borderColor: [
                    'rgba(255, 215, 0, 1)', // Couleur de bordure pour Cash On Hand
                    'rgba(54, 162, 235, 1)'  // Couleur de bordure pour Final Value
                ],
                borderWidth: 1
            }]
        },
        options: {
            cutout: '60%',
            maintainAspectRatio: false,
            plugins: {
                legend : {
                    display:true,
                    position:'bottom'
                },
                title : {
                    display:true,
                    text:'Cash disponible VS placement en actions',
                    position : 'top',
                    font: {
                        size: 12
                    }
                }
            }
        }
    });
}

function draw2(totalInvested,diffEuro) {
    var ctx = document.getElementById('2Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Argent Investi en €', 'Gain Total en €'],
            datasets: [{
                data: [totalInvested, diffEuro],
                backgroundColor: [
                    'rgba(200, 200, 200, 0.5)', // Couleur pour totalInvested
                    'rgba(0,99,27, 0.5)'  // Couleur pour Gain
                ],
                borderColor: [
                    'rgba(200, 200, 200, 1)', // Couleur de bordure pour totalInvested
                    'rgba(0,99,27, 1)'  // Couleur de bordure pour Gain
                ],
                borderWidth: 1
            }]
        },
        options: {
            cutout: '60%',
            maintainAspectRatio: false,
            plugins: {
                legend : {
                    display:true,
                    position:'bottom'
                },
                title : {
                    display:true,
                    text:'Source de la valeur actuelle du Portefeuille',
                    position : 'top',
                    font: {
                        size: 12
                    }
                }
            }
        }
    });
}

function draw3(finalValueOfStocks) {
    var ctx = document.getElementById('3Chart').getContext('2d');

    var averageData = Array(tickerOfShares.length).fill(averageValuePerStocks);

    var myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: tickerOfShares,
            datasets: [{
                label:'Valeur par action',
                data: finalValueOfStocks,
                backgroundColor: [
                    // 'rgba(54, 162, 235, 0.5)',
                    'rgba(0, 128, 128, 0.5)',
                    'rgba(255, 99, 132, 0.5)',
                    'rgba(128, 0, 128, 0.5)',
                    'rgba(255, 143, 0, 0.5)',
                    'rgba(210, 180, 140, 0.5)',
                    'rgba(25, 25, 112, 0.5)',
                    'rgba(255, 205, 86, 0.5)'
                ],
                borderColor: [
                    // 'rgba(54, 162, 235, 1)',
                    'rgba(0, 128, 128, 1)',
                    'rgba(255, 99, 132, 1)',
                    'rgba(128, 0, 128, 1)',
                    'rgba(255, 143, 0, 1)',
                    'rgba(210, 180, 140, 1)',
                    'rgba(25, 25, 112, 1)',
                    'rgba(255, 205, 86, 1)'
                ],
                borderWidth: 2
            },
            {
                type: 'line',
                label: 'Valeur Moyenne',
                data: averageData,
                backgroundColor: 'rgba(255, 99, 132, 0.2)', // Couleur de fond pour la ligne
                borderColor: 'rgba(255, 99, 132, 1)', // Couleur de la bordure pour la ligne
                borderWidth: 3,
                borderDash: [5, 5], // Utilisez un trait pointillé
                fill: false, // Ne pas remplir l'espace sous la ligne
                spanGaps:true,
                pointRadius: 0, // Aucun point pour la ligne constante
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend : {
                    display : true,
                    position : 'bottom'
                },
                title : {
                    display:true,
                    text:'Valeur Totale par action en €',
                    position : 'top',
                    font: {
                        size: 14
                    }
                }
            },
            scales: {
                x: {
                    type: 'category',
                    labels: tickerOfShares,
                    offset: true // Pour que la ligne commence et se termine aux bords du graphique
                }
            }
        }
    });
}

function draw4(diffListEuro) {
    var ctx = document.getElementById('4Chart').getContext('2d');

    var backgroundColors = [];
    var borderColors = [];

    for (var i = 0; i < diffListEuro.length; i++) {
        if (diffListEuro[i] >= 0) {
            // Si la valeur est positive, utiliser la couleur verte
            backgroundColors.push('rgba(0, 99, 27,0.5)'); // Vert
            borderColors.push('rgba(0, 99, 27, 1)'); // Bordure verte
        } else {
            // Si la valeur est négative, utiliser la couleur rouge
            backgroundColors.push('rgba(255, 99, 132, 0.5)'); // Rouge
            borderColors.push('rgba(255, 99, 132, 1)'); // Bordure rouge
        }
    }

    var myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: tickerOfShares, // Assurez-vous que tickerOfShares est défini quelque part
            datasets: [{
                label:'Retour en €',
                data: diffListEuro,
                backgroundColor: backgroundColors,
                borderColor: borderColors,
                borderWidth: 2,
                yAxisID:'euro-y-axis'
            },
            {
                label: 'Retour en %',
                data: diffPercentList,
                backgroundColor: 'rgba(0, 128, 128,0.25)', // Bleu
                borderColor: 'rgba(0, 128, 128, 1)', // Bordure bleue
                borderWidth: 2,
                type: 'line', // Utiliser un graphique de type ligne
                fill:true,
                yAxisID:'percent-y-axis',
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend : {
                    display : true,
                    position : 'bottom'
                },
                title : {
                    display:true,
                    text:'Retour sur investissement par action',
                    position : 'top',
                    font: {
                        size: 14
                    }
                }
            }
            ,scales: {
                'euro-y-axis': {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    ticks: {
                        beginAtZero: true
                    }
                },
                'percent-y-axis': {
                    type: 'linear',
                    display: true, // Cacher l'axe Y des pourcentages
                    position: 'right',
                    ticks: {
                        beginAtZero: true
                    },
                    grid: {
                        drawOnChartArea: false // Empêcher les lignes de la grille sur le graphique
                    }
                }
            },
        }
    });
}


function draw5(totalDividendPerShares) {
    var ctx = document.getElementById('5Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: tickerOfShares,
            datasets: [{
                label:'Dividende par action',
                data: totalDividendPerShares,
                backgroundColor: [
                    'rgba(51, 70, 79,0.5)'
                ],
                borderColor: [
                    'rgba(51, 70, 79, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend : {
                    display : true,
                    position : 'bottom'
                },
                title : {
                    display:true,
                    text:'Dividendes reçu par action en €',
                    position : 'top',
                    font: {
                        size: 14
                    }
                }
            }
        }
    });
}


function draw6(yieldOfShares) {

    var averageYieldOfWallet = Array(yieldOfShares.length).fill(yieldOfWallet);

    var ctx = document.getElementById('6Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: tickerOfShares,
            datasets: [{
                label:'Rendement',
                data: yieldOfShares,
                backgroundColor: [
                    'rgba(54, 162, 235, 0.5)',
                    'rgba(0, 128, 128, 0.5)', // Nouvelle couleur
                    'rgba(255, 99, 132, 0.5)',
                    'rgba(128, 0, 128, 0.5)',
                    'rgba(255, 143, 0, 0.5)',
                    'rgba(210, 180, 140, 0.5)',
                    'rgba(25, 25, 112, 0.5)',
                    'rgba(255, 205, 86, 0.5)'
                ],
                borderColor: [
                    'rgba(54, 162, 235, 1)',
                    'rgba(0, 128, 128, 1)', // Nouvelle couleur
                    'rgba(255, 99, 132, 1)',
                    'rgba(128, 0, 128, 1)',
                    'rgba(255, 143, 0, 1)',
                    'rgba(210, 180, 140, 1)',
                    'rgba(25, 25, 112, 1)',
                    'rgba(255, 205, 86, 1)'
                ],
                borderWidth: 3,
                fill:true
            }, {
                type: 'line',
                label: 'Rendement Portefeuille',
                data: averageYieldOfWallet,
                
                borderColor: 'rgba(255, 99, 132, 1)', // Rouge pour la ligne moyenne
                borderWidth: 3,
                borderDash: [5, 5], // Style de la ligne en pointillé
                fill:false,
                pointRadius: 0, // Aucun point pour la ligne constante
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend : {
                    display : true,
                    position : 'bottom'
                },
                title : {
                    display:true,
                    text:'Rendement par action en %',
                    position : 'top',
                    font: {
                        size: 14
                    }
                }
            }
        }
    });
}


function draw7(dividendData) {
    var ctx = document.getElementById('7Chart').getContext('2d');

    var dividendASML = dividendData.map(data => data[0]);
    var dividendGOOGL = dividendData.map(data => data[1]);
    var dividendMA = dividendData.map(data => data[2]);
    var dividendMSFT = dividendData.map(data => data[3]);
    var dividendNVDA = dividendData.map(data => data[4]);
    var dividendTSM = dividendData.map(data => data[5]);
    var dividendV = dividendData.map(data => data[6]);

    var myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months,
            datasets: [
                {
                    label: 'ASML',
                    data: dividendASML,
                    backgroundColor: 'rgba(0, 128, 128, 0.5)', // Couleur pour ASML
                    borderColor: 'rgba(0, 128, 128, 1)',
                    borderWidth: 2
                },
                {
                    label: 'GOOGL',
                    data: dividendGOOGL,
                    backgroundColor: 'rgba(255, 99, 132, 0.5)', // Couleur pour GOOGL
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 2
                },
                {
                    label: 'MA',
                    data: dividendMA,
                    backgroundColor: 'rgba(128, 0, 128, 0.5)', // Couleur pour MA
                    borderColor: 'rgba(128, 0, 128, 1)',
                    borderWidth: 2
                },
                {
                    label: 'MSFT',
                    data: dividendMSFT,
                    backgroundColor: 'rgba(255, 143, 0, 0.5)', // Couleur pour MSFT
                    borderColor: 'rgba(255, 143, 0, 1)',
                    borderWidth: 2
                },
                {
                    label: 'NVDA',
                    data: dividendNVDA,
                    backgroundColor: 'rgba(210, 180, 140, 0.5)', // Couleur pour NVDA
                    borderColor: 'rgba(210, 180, 140, 1)',
                    borderWidth: 2
                },
                {
                    label: 'TSM',
                    data: dividendTSM,
                    backgroundColor: 'rgba(25, 25, 112, 0.5)', // Couleur pour TSM
                    borderColor: 'rgba(25, 25, 112, 1)',
                    borderWidth: 2
                },
                {
                    label: 'V',
                    data: dividendV,
                    backgroundColor: 'rgba(255, 205, 86, 0.5)', // Couleur pour V
                    borderColor: 'rgba(255, 205, 86, 1)',
                    borderWidth: 2
                },

            ]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Dividendes mensuels bruts par action en €',
                    position: 'top',
                    font: {
                        size: 16
                    }
                },
            },
            scales: {
                x: {
                    stacked: true
                },
                y: {
                    stacked: true
                }
            },
        }
    });
}


function draw8(stocksPrice) {
    var ctx = document.getElementById('8Chart').getContext('2d');
    var myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: tickerOfShares,
            datasets: [{
                label : 'PRU',
                data: pruOfShares,
                fill:true,
                backgroundColor: [
                    'rgba(214, 0, 0, 0.5)',
                ],
                borderColor: [
                    'rgba(214, 0, 0, 1)',
                ],
                borderWidth: 2,
            },{
                label : "Prix de l'action",
                data: stocksPrice,
                fill: true,
                backgroundColor: [
                    'rgba(0, 99, 27, 0.5)',
                ],
                borderColor: [
                    'rgba(0, 99, 27, 1)',
                ],
                borderWidth: 2,
            }]
            
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend : {
                    display : true,
                    position : 'bottom'
                },
                title : {
                    display:true,
                    text:'Prix des actions VS PRU en $',
                    position : 'top',
                    font: {
                        size: 16
                    }
                }
            },
        }
    });
}


function draw9() {
    var ctx = document.getElementById('9Chart').getContext('2d');

    // Définition des couleurs en fonction de la valeur
    var backgroundColors = annualReturnEuro.map(value => value >= 0 ? 'rgba(0, 99, 27, 0.5)' : 'rgba(255, 99, 132, 0.5)');
    var borderColors = annualReturnEuro.map(value => value >= 0 ? 'rgba(0, 99, 27, 1)' : 'rgba(255, 99, 132, 1)');

    var myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: years, // Utilisation de la liste "years" pour l'axe x
            datasets: [{
                label: 'Retour Annuel en €',
                data: annualReturnEuro,
                backgroundColor: backgroundColors, // Utilisation des couleurs définies
                borderColor: borderColors, // Utilisation des couleurs de bordure définies
                borderWidth: 2,
                yAxisID: 'euro-y-axis', // Utilisation de l'axe Y des euros
            },
            {
                label: 'Retour Annuel en %',
                data: annualReturnPercent,
                type: 'line', // Type de graphique en ligne pour les pourcentages
                fill: true, // Pas de remplissage sous la ligne
                borderColor: 'rgba(0, 10, 156, 1)', // Couleur de la ligne pour les pourcentages
                borderWidth: 2,
                yAxisID: 'percent-y-axis', // Utilisation de l'axe Y des pourcentages
                hidden:  false, // Cacher la ligne des pourcentages par défaut
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Retours Annuel en Euros et Pourcentage par an', // Modification du titre du graphique
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scales: {
                'euro-y-axis': {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    ticks: {
                        beginAtZero: true
                    }
                },
                'percent-y-axis': {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    ticks: {
                        beginAtZero: true
                    },
                    grid: {
                        drawOnChartArea: false // Empêcher les lignes de la grille sur le graphique
                    }
                }
            },
        }
    });
}


function draw10(annualInvested,walletEndYear) {
    var ctx = document.getElementById('10Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: years,
            datasets: [{
                label : 'Montant Investi en €',
                data: annualInvested,
                backgroundColor: [
                    'rgba(200, 200, 200, 0.5)',
                ],
                fill:true,
                borderColor: [
                    'rgba(200, 200, 200, 1)',
                ],
                borderWidth: 1,
            },{
                label : 'Valeur du Portefeuille en €',
                data: walletEndYear,
                backgroundColor: [
                    'rgba(0, 99, 27, 0.5)',
                ],
                fill:true,
                borderColor: [
                    'rgba(0, 99, 27, 1)',
                ],
                borderWidth: 2,
                fill:'-1'
            }
            
        ]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend : {
                    display : true,
                    position : 'bottom'
                },
                title : {
                    display:true,
                    text:'Montant Investi VS Valeur du Portefeuille par an',
                    position : 'top',
                    font: {
                        size: 16
                    }
                }
            }
        }
    });
}


function draw11(annualDividendReceived) {
    var ctx = document.getElementById('11Chart').getContext('2d');

    // Calculer les pourcentages de variation d'une année à l'autre
    var percentageChanges = [0];
    for (var i = 1; i < annualDividendReceived.length; i++) {
        var change = ((annualDividendReceived[i] - annualDividendReceived[i - 1]) / annualDividendReceived[i - 1]) * 100;
        percentageChanges.push(parseFloat(change.toFixed(2))); // Convertir la chaîne en nombre flottant
    }

    var myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: years,
            datasets: [{
                label: 'Dividende Nets reçus en €',
                data: annualDividendReceived,
                backgroundColor: 'rgba(0, 17, 255, 0.5)',
                borderColor: 'rgba(0, 17, 255, 1)',
                borderWidth: 2,
                yAxisID:'dividend-amount'
            }, {
                label: 'Variation en %',
                data: percentageChanges,
                type: 'line',
                fill: true,
                borderColor: 'rgba(102, 2, 60, 1)', // Rouge pour la ligne de variation
                borderWidth: 2,
                yAxisID:'percent-variation',
                hidden:true
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Dividendes Nets reçus par an',
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scales: {
                'dividend-amount': {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    ticks: {
                        beginAtZero: true
                    }
                },
                'percent-variation': {
                    type: 'linear',
                    display: true, // Cacher l'axe Y des pourcentages
                    position: 'right',
                    ticks: {
                        beginAtZero: true
                    },
                    grid: {
                        drawOnChartArea: false // Empêcher les lignes de la grille sur le graphique
                    }
                }
            }
        }
    });
}


function draw13(stocksCotation) {
    var ctx = document.getElementById('13Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Bases', 'Croissance', 'Rentabilité', 'Solvabilité', 'Dividende'],
            datasets: [{
                label: 'ScoreCard Mastercard',
                data: stocksCotation,
                backgroundColor: 'rgba(128, 0, 128, 0.5)',
                borderColor: 'rgba(128, 0, 128, 1)',
                borderWidth: 1
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false,
                    position: 'bottom'
                },
                title: {
                    display: false,
                    text: "ScoreCard de l'Action",
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scale: {
                ticks: {
                    beginAtZero: true,
                },
                min: 0,
                max: 100,
                stepSize: 20
            }
        }
    });
}


function draw14(stocksCotation) {
    var ctx = document.getElementById('14Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Bases', 'Croissance', 'Rentabilité', 'Solvabilité', 'Dividende'],
            datasets: [{
                label: 'ScoreCard Microsoft',
                data: stocksCotation,
                backgroundColor: 'rgba(255, 143, 0, 0.5)',
                borderColor: 'rgba(255, 143, 0, 1)',
                borderWidth: 1
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false,
                    position: 'bottom'
                },
                title: {
                    display: false,
                    text: "ScoreCard de l'Action",
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scale: {
                ticks: {
                    beginAtZero: true,
                },
                min: 0,
                max: 100,
                stepSize: 20
            }
        }
    });
}


function draw15(stocksCotation) {
    var ctx = document.getElementById('15Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Bases', 'Croissance', 'Rentabilité', 'Solvabilité', 'Dividende'],
            datasets: [{
                label: 'ScoreCard Visa',
                data: stocksCotation,
                backgroundColor: 'rgba(255, 205, 86, 0.5)',
                borderColor: 'rgba(255, 205, 86, 1)',
                borderWidth: 1
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false,
                    position: 'bottom'
                },
                title: {
                    display: false,
                    text: "ScoreCard de l'Action",
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scale: {
                ticks: {
                    beginAtZero: true,
                },
                min: 0,
                max: 100,
                stepSize: 20
            }
        }
    });
}


function draw16(stocksCotation) {
    var ctx = document.getElementById('16Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: tickerOfShares,
            datasets: [
                {
                    label: 'Bases',
                    data: [stocksCotation[0][0], stocksCotation[1][0], stocksCotation[2][0], stocksCotation[3][0], stocksCotation[4][0], stocksCotation[5][0], stocksCotation[6][0]],
                    backgroundColor: 'rgba(255, 99, 132, 0.5)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 2
                },
                {
                    label: 'Croissance',
                    data: [stocksCotation[0][1], stocksCotation[1][1], stocksCotation[2][1], stocksCotation[3][1], stocksCotation[4][1], stocksCotation[5][1], stocksCotation[6][1]],
                    backgroundColor: 'rgba(54, 162, 235, 0.5)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2
                },
                {
                    label: 'Rentabilité',
                    data: [stocksCotation[0][2], stocksCotation[1][2], stocksCotation[2][2], stocksCotation[3][2], stocksCotation[4][2], stocksCotation[5][2], stocksCotation[6][2]],
                    backgroundColor: 'rgba(255, 205, 86, 0.5)',
                    borderColor: 'rgba(255, 205, 86, 1)',
                    borderWidth: 2
                },
                {
                    label: 'Solvabilité',
                    data: [stocksCotation[0][3], stocksCotation[1][3], stocksCotation[2][3], stocksCotation[3][3], stocksCotation[4][3], stocksCotation[5][3], stocksCotation[6][3]],
                    backgroundColor: 'rgba(75, 192, 192, 0.5)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 2
                },
                {
                    label: 'Dividende',
                    data: [stocksCotation[0][4], stocksCotation[1][4], stocksCotation[2][4], stocksCotation[3][4], stocksCotation[4][4], stocksCotation[5][4], stocksCotation[6][4]],
                    backgroundColor: 'rgba(153, 102, 255, 0.5)',
                    borderColor: 'rgba(153, 102, 255, 1)',
                    borderWidth: 2
                }
            ]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: "Qualité par segment de chaque action en %",
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scales: {
                x: {
                    stacked: true,
                },
                y: {
                    stacked: true,
                    // max:500
                }
            }
        }
    });
}


function draw17(stocksCotations) {
    var ctx = document.getElementById('17Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Bases', 'Croissance', 'Rentabilité', 'Solvabilité', 'Dividende'],
            datasets: [
                {
                    label: 'ASML',
                    data: stocksCotations[0],
                    backgroundColor: 'rgba(0, 128, 128, 0.5)',
                    borderColor: 'rgba(0, 128, 128, 1)',
                    tension: 0.5,
                },
                {
                    label: 'GOOGL',
                    data: stocksCotations[1],
                    backgroundColor: 'rgba(255, 99, 132, 0.5)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    tension: 0.5,
                },
                {
                    label: 'MA',
                    data: stocksCotations[2],
                    backgroundColor: 'rgba(128, 0, 128, 0.5)',
                    borderColor: 'rgba(128, 0, 128, 1)',
                    tension: 0.5
                },
                {
                    label: 'MSFT',
                    data: stocksCotations[3],
                    backgroundColor: 'rgba(255, 143, 0, 0.5)',
                    borderColor: 'rgba(255, 143, 0, 1)',
                    tension: 0.5
                },
                {
                    label: 'NVDA',
                    data: stocksCotations[4],
                    backgroundColor: 'rgba(210, 180, 140, 0.5)',
                    borderColor: 'rgba(210, 180, 140, 1)',
                    tension: 0.5
                },
                {
                    label: 'TSM',
                    data: stocksCotations[5],
                    backgroundColor: 'rgba(25, 25, 112, 0.5)',
                    borderColor: 'rgba(25, 25, 112, 1)',
                    tension: 0.5
                },
                {
                    label: 'V',
                    data: stocksCotations[6],
                    backgroundColor: 'rgba(255, 205, 86, 0.5)',
                    borderColor: 'rgba(255, 205, 86, 1)',
                    tension: 0.5
                }
            ]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: "Qualité des actions par segment en %",
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scale: {
                ticks: {
                    beginAtZero: true,
                },
                min: 0,
                max: 120,
                stepSize: 20
            }
        }
    });
}


function draw18(totalDividendReceived,totalGainWithoutDividend){
    var ctx = document.getElementById('18Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Dividendes en €','Plus-Value en €'],
            datasets: [{
                data: [totalDividendReceived, totalGainWithoutDividend],
                backgroundColor: [
                    'rgba(46, 204, 113, 0.5)',
                    'rgba(0, 128, 0, 0.5)'
                ],
                borderColor: [
                    'rgba(46, 204, 113, 1)',
                    'rgba(39, 174, 96, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            cutout: '60%',
            maintainAspectRatio: false,
            plugins: {
                legend : {
                    display:true,
                    position:'bottom'
                },
                title : {
                    display:true,
                    text:'Provenance des gains du Portefeuille',
                    position : 'top',
                    font: {
                        size: 12
                    }
                }
            }
        }
    });
}


function draw19(annualReturnPercent, annualMarketReturnPercent) {
    var ctx = document.getElementById('19Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: years, // Utiliser la liste des années comme étiquettes de l'axe X
            datasets: [{
                label: 'Performance du Portefeuille en %',
                data: annualReturnPercent,
                backgroundColor: 'rgba(255, 160, 122, 0.5)',
                borderColor: 'rgba(255, 160, 122, 1)',
                borderWidth: 2,
            }, {
                label: 'Performance du S&P500 en %',
                data: annualMarketReturnPercent,
                backgroundColor: 'rgba(176, 196, 222, 0.5)',
                borderColor: 'rgba(176, 196, 222, 1)',
                borderWidth: 2
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Retours Annuel du Portefeuille et du S&P 500',
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scales: {
                x: {
                    stacked: false
                },
                y: {
                    stacked: false
                }
            }
        }
    });
}


function draw20(weightedAverages) {
    var ctx = document.getElementById('20Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'polarArea',
        data: {
            labels: ['Bases', 'Croissance', 'Rentabilité', 'Solvabilité', 'Dividende'],
            datasets: [{
                label: 'Score Pondéré',
                data: weightedAverages,
                backgroundColor: [
                    'rgba(255, 99, 132, 0.5)',
                    'rgba(54, 162, 235, 0.5)',
                    'rgba(255, 205, 86, 0.5)',
                    'rgba(75, 192, 192, 0.5)',
                    'rgba(153, 102, 255, 0.5)',
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 205, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                ],
                borderWidth: 2
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: "ScoreCard pondéré du Portefeuille",
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scale: {
                ticks: {
                    beginAtZero: true,
                },
                min: 0,
                max: 100,
                stepSize: 20
            }
        }
    });
}


function draw21(stocksCotation) {
    var ctx = document.getElementById('21Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Bases', 'Croissance', 'Rentabilité', 'Solvabilité', 'Dividende'],
            datasets: [{
                label: 'ScoreCard S&P Global',
                data: stocksCotation,
                backgroundColor: 'rgba(210, 180, 140, 0.5)',
                borderColor: 'rgba(210, 180, 140, 1)',
                borderWidth: 1
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false,
                    position: 'bottom'
                },
                title: {
                    display: false,
                    text: "ScoreCard de l'Action",
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scale: {
                ticks: {
                    beginAtZero: true,
                },
                min: 0,
                max: 100,
                stepSize: 20
            }
        }
    });
}


function draw22(StocksScore) {
    // Calcul de la moyenne des scores
    const averageScore = StocksScore.reduce((a, b) => a + b, 0) / StocksScore.length;

    // Générer un tableau constant pour afficher la ligne moyenne
    const averageData = new Array(StocksScore.length).fill(averageScore);

    var ctx = document.getElementById('22Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: tickerOfShares,
            datasets: [
                {
                    label: "Score global de l'action",
                    data: StocksScore,
                    backgroundColor: 'rgba(50, 205, 50, 0.35)',
                    borderColor: 'rgba(50, 205, 50, 1)',        
                    borderWidth: 1
                },
                {
                    type: 'line', // Ajout de la ligne pour la moyenne
                    label: 'Score Moyen',
                    data: averageData,
                    backgroundColor: 'rgba(255, 99, 132, 0.2)', // Couleur de fond pour la ligne
                    borderColor: 'rgba(255, 99, 132, 1)', // Couleur de la bordure pour la ligne
                    borderWidth: 3,
                    borderDash: [5, 5], // Trait pointillé
                    fill: false, // Pas de remplissage sous la ligne
                    spanGaps: true,
                    pointRadius: 0 // Aucun point sur la ligne
                }
            ]
        },
        options: {
            indexAxis: 'y', // Définit un graphique à barres horizontal
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: "Score Global de Qualité de chaque action",
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    max: 30, //valeur maximale de l'axe X
                    title: {
                        display: false,
                        text: "Score Global"
                    }
                },
                y: {
                    title: {
                        display: false,
                        text: "Ticker"
                    }
                }
            }
        }
    });
}


function draw23(dividendPerMonth, dividendPerMonthNet) {

    var ctx = document.getElementById('23Chart').getContext('2d');
    
    // Créer un graphique à barres
    var myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months, // Axe X: les mois
            datasets: [
                {
                    label: 'Montant Brut', // Légende pour les dividendes bruts
                    data: dividendPerMonth, // Les valeurs des dividendes bruts
                    backgroundColor: 'rgba(0, 51, 204, 0.5)', // Bleu plus foncé pour le montant brut
                    borderColor: 'rgba(0, 51, 204, 1)', // Bordure du bleu plus foncé
                    borderWidth: 1
                },
                {
                    label: 'Montant Net', // Légende pour les dividendes nets
                    data: dividendPerMonthNet, // Les valeurs des dividendes nets
                    backgroundColor: 'rgba(0, 123, 255, 0.5)', // Utiliser la couleur actuelle du brut pour le net
                    borderColor: 'rgba(0, 123, 255, 1)', // Utiliser la couleur actuelle du brut pour le net
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: "Dividendes bruts & nets reçus par mois en €",
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: false,
                        text: "Mois"
                    }
                },
                y: {
                    beginAtZero: true,
                    title: {
                        display: false,
                        text: "Montant des Dividendes"
                    }
                }
            },
            // Espacement des barres
            // barPercentage: 0.4, // Réduit la largeur des barres
            // categoryPercentage: 0.5 // Espacement entre les barres
        }
    });
}


function draw24(stocksCotation) {
    var ctx = document.getElementById('24Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Bases', 'Croissance', 'Rentabilité', 'Solvabilité', 'Dividende'],
            datasets: [{
                label: 'ScoreCard Google',
                data: stocksCotation,
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
                borderColor: 'rgba(128, 0, 128, 1)',
                borderWidth: 1
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false,
                    position: 'bottom'
                },
                title: {
                    display: false,
                    text: "ScoreCard de l'Action",
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scale: {
                ticks: {
                    beginAtZero: true,
                },
                min: 0,
                max: 100,
                stepSize: 20
            }
        }
    });
}


function draw25(stocksCotation) {
    var ctx = document.getElementById('25Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Bases', 'Croissance', 'Rentabilité', 'Solvabilité', 'Dividende'],
            datasets: [{
                label: 'ScoreCard ASML',
                data: stocksCotation,
                backgroundColor: 'rgba(0, 128, 128, 0.5)',
                borderColor: 'rgba(0, 128, 128, 1)',
                borderWidth: 1
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false,
                    position: 'bottom'
                },
                title: {
                    display: false,
                    text: "ScoreCard de l'Action",
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scale: {
                ticks: {
                    beginAtZero: true,
                },
                min: 0,
                max: 100,
                stepSize: 20
            }
        }
    });
}

// Fonction pour calculer le prix juste de l'action
function calculateFairPrice(safetyMargin){
    for (var i = 0; i < stocksPERatio.length; i++) {
        var medianPrice = (gurufocusPrice[i] + tipsrankPrice[i]) / 2;
        var fairPrice = medianPrice * (1 - safetyMargin);
        fairPrice = parseFloat(fairPrice.toFixed(2));
        stocksFairPrice.push(fairPrice);
    }
}

// Fonction pour calculer le score de valorisation final
function calculateValuationScore(){

    for (var i = 0; i < stocksPERatio.length; i++) {
        var currentDiffPrice = - ((stocksFairPrice[i] - stocksPrice[i])/stocksPrice[i]);
        var currentDiffPERatio = (stocksPERatio[i] - tenyearsPERatio[i]) / tenyearsPERatio[i]; 

        var finalScore = ((currentDiffPERatio * 100) + (currentDiffPrice * 100));
        finalScore = parseFloat(finalScore.toFixed(2));
        valuationScore.push(finalScore);
    }
}

function draw26(tickerOfShares, stocksPrice, stocksFairPrice,gurufocusPrice,tipsrankPrice) {
    var ctx = document.getElementById('26Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'bar', // Type de graphique principal
        data: {
            labels: tickerOfShares,
            datasets: [
                {
                    label: "Prix Actuel de l'action",
                    type: 'bar', // Barres pour le prix actuel
                    data: stocksPrice,
                    backgroundColor: 'rgba(54, 162, 235, 0.5)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 2
                },
                {
                    label: "Prix Juste de l'action",
                    type: 'bar', // Ligne pour le prix juste
                    data: stocksFairPrice,
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 2,
                },
                {
                label: "Prix GuruFocus",
                    type: 'line', // Ligne pour GuruFocus
                    data: gurufocusPrice,
                    borderColor: 'rgba(75, 192, 192, 1)', // Vert-bleu
                    borderWidth: 2,
                    pointBackgroundColor: 'rgba(75, 192, 192, 1)', // Couleur des points
                    fill: false, // Pas de remplissage sous la ligne
                    tension: 0.2 // Douceur de la courbe
                },
                {
                    label: "Prix TipsRank",
                    type: 'line', // Ligne pour TipsRank
                    data: tipsrankPrice,
                    borderColor: 'rgba(255, 159, 64, 1)', // Orange vif
                    borderWidth:2,
                    backgroundColor: 'rgba(255, 159, 64, 0.2)', // Couleur de remplissage sous la ligne
                    fill: false, // Pas de remplissage sous la ligne
                    tension: 0.2 // Douceur de la courbe
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true, // Affiche la légende
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: "Prix actuel vs prix juste des actions (avec marge de sécurité)",
                    font: {
                        size: 16
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true // Commence l'axe Y à 0
                }
            }
        }
    });
}


function draw27(tickerOfShares, stocksPERatio, tenyearsPERatio) {
    var ctx = document.getElementById('27Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'line', // Type de graphique
        data: {
            labels: tickerOfShares, // Axe X : tickers des actions
            datasets: [
                {
                    label: "PE Ratio Actuel",
                    data: stocksPERatio,
                    borderColor: 'rgba(153, 102, 255, 1)', // Violet
                    backgroundColor: 'rgba(153, 102, 255, 0.2)', // Couleur de remplissage sous la ligne
                    borderWidth: 2,
                    pointBackgroundColor: 'rgba(153, 102, 255, 1)', // Couleur des points
                    tension: 0.2,
                    fill:true
                },
                {
                    label: "PE Ratio Médian (10 ans)",
                    data: tenyearsPERatio,
                    borderColor: 'rgba(255, 205, 86, 1)', // Jaune-orangé
                    backgroundColor: 'rgba(255, 205, 86, 0.2)', // Couleur de remplissage sous la ligne
                    borderWidth: 2,
                    pointBackgroundColor: 'rgba(255, 205, 86, 1)', // Couleur des points
                    tension: 0.2,
                    fill:true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: "PE Ratio Actuel vs Médian (10 ans)",
                    font: {
                        size: 16
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false // Commence l'axe Y à une valeur adaptée
                }
            }
        }
    });
}


function draw28(tickerOfShares, valuationScore) {
    var ctx = document.getElementById('28Chart').getContext('2d');

    // Fonction pour générer une couleur sombre en dégradé du vert foncé au rouge foncé
    function getColor(value, min, max) {
        const ratio = (value - min) / (max - min);
        const red = Math.round(139 + 116 * ratio); // De 139 (vert foncé) à 255 (rouge foncé)
        const green = Math.round(69 + 116 * (1 - ratio)); // De 69 (rouge foncé) à 185 (vert foncé)
        return `rgba(${red}, ${green}, 64, 0.7)`; // Couleur avec une opacité modérée (0.7)
    }

    // Trouver les valeurs minimale et maximale dans valuationScore
    const minValue = Math.min(...valuationScore);
    const maxValue = Math.max(...valuationScore);

    // Générer les couleurs pour chaque barre
    const barColors = valuationScore.map(value => getColor(value, minValue, maxValue));

    var myChart = new Chart(ctx, {
        type: 'bar', // Type de graphique
        data: {
            labels: tickerOfShares, // Axe X : tickers des actions
            datasets: [
                {
                    label: "Score de Valorisation",
                    data: valuationScore,
                    backgroundColor: barColors, // Couleurs dynamiques
                    borderColor: barColors.map(color => color.replace('0.7', '1')), // Bordures opaques
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: "Score de Valorisation par Action",
                    font: {
                        size: 16
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}


function draw29(futureYears, futureDividendsReceived) {
    var ctx = document.getElementById('29Chart').getContext('2d');
    
    // Créer les couleurs pour chaque barre
    var backgroundColors = futureYears.map((year, index) => 
        index === 0 ? 'rgba(0, 51, 204, 0.5)' : 'rgba(0, 51, 204, 0.25)'
    );

    var myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: futureYears,
            datasets: [
                {
                    label: 'Montant Brut Estimé', 
                    data: futureDividendsReceived, 
                    backgroundColor: backgroundColors, 
                    borderColor: 'rgba(0, 51, 204, 1)', 
                    borderWidth: 1
                },
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: "Projection des dividendes reçus lors des 10 prochaines années",
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: false,
                        text: "Mois"
                    }
                },
                y: {
                    beginAtZero: true,
                    title: {
                        display: false,
                        text: "Montant des Dividendes"
                    }
                }
            },
        }
    });
}

function draw30(weightOfStocks, diffPercentList) {
    var ctx = document.getElementById('30Chart').getContext('2d');

    var borderColors = [
        'rgba(0, 128, 128, 1)',
        'rgba(255, 99, 132, 1)',
        'rgba(128, 0, 128, 1)',
        'rgba(255, 143, 0, 1)',
        'rgba(210, 180, 140, 1)',
        'rgba(25, 25, 112, 1)',
        'rgba(255, 205, 86, 1)'
    ];
    var backgroundColors = [
        'rgba(0, 128, 128, 0.5)',
        'rgba(255, 99, 132, 0.5)',
        'rgba(128, 0, 128, 0.5)',
        'rgba(255, 143, 0, 0.5)',
        'rgba(210, 180, 140, 0.5)',
        'rgba(25, 25, 112, 0.5)',
        'rgba(255, 205, 86, 0.5)'
    ];

    var datasets = [];
    for (let i = 0; i < tickerOfShares.length; i++) {
        datasets.push({
            label: tickerOfShares[i],
            data: [{
                x: weightOfStocks[i] * 100, // Convertir en pourcentage
                y: diffPercentList[i]
            }],
            backgroundColor: backgroundColors[i % backgroundColors.length],
            borderColor: borderColors[i % borderColors.length],
            borderWidth: 1,
            pointRadius: 8,
            pointHoverRadius: 10
        });
    }

    var myChart = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Poids vs Retour sur Investissement',
                    position: 'top',
                    font: {
                        size: 16
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': Poids ' + context.parsed.x.toFixed(2) + '%, Retour ' + context.parsed.y.toFixed(2) + '%';
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: {
                        display: false,
                        text: 'Poids de la position (%)'
                    },
                    beginAtZero: true
                },
                y: {
                    title: {
                        display: false,
                        text: 'Retour sur Investissement (%)'
                    },
                    beginAtZero: false 
                }
            }
        }
    });
}

function draw31(dividendPerShares, pruOfShares, stocksPrice) {
    var ctx = document.getElementById('31Chart').getContext('2d');

    var currentYields = [];
    var yieldsOnCost = [];

    for (let i = 0; i < tickerOfShares.length; i++) {
        // Rendement actuel : Dividende / Prix Actuel
        let cYield = (dividendPerShares[i] / stocksPrice[i]) * 100;
        // Yield on Cost : Dividende / Prix de Revient (PRU)
        let yoc = (dividendPerShares[i] / pruOfShares[i]) * 100;
        
        currentYields.push(parseFloat(cYield.toFixed(2)));
        yieldsOnCost.push(parseFloat(yoc.toFixed(2)));
    }

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: tickerOfShares,
            datasets: [
                {
                    label: 'Yield Actuel (%)',
                    data: currentYields,
                    backgroundColor: 'rgba(54, 162, 235, 0.6)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Yield on Cost (%)', // Ton rendement réel !
                    data: yieldsOnCost,
                    backgroundColor: 'rgba(255, 206, 86, 0.6)',
                    borderColor: 'rgba(255, 206, 86, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Rendement Actuel vs Rendement sur Coût (YoC)',
                    font: { size: 16 }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.raw + '%';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: false, text: 'Rendement (%)' }
                }
            }
        }
    });
}

function draw32(diffListEuro, tickerOfShares) {
    var ctx = document.getElementById('32Chart').getContext('2d');

    // 1. On combine les tickers et les valeurs pour pouvoir les trier ensemble
    var combinedData = tickerOfShares.map((ticker, index) => {
        return {
            ticker: ticker,
            value: diffListEuro[index]
        };
    });

    // 2. On trie du plus grand gain au plus grand gain (décroissant)
    combinedData.sort((a, b) => b.value - a.value);

    // 3. On sépare à nouveau les données triées
    var sortedLabels = combinedData.map(item => item.ticker);
    var sortedValues = combinedData.map(item => item.value);

    // 4. On définit les couleurs (Vert pour positif, Rouge pour négatif)
    var backgroundColors = sortedValues.map(val => val >= 0 ? 'rgba(46, 204, 113, 0.6)' : 'rgba(231, 76, 60, 0.6)');
    var borderColors = sortedValues.map(val => val >= 0 ? 'rgba(46, 204, 113, 1)' : 'rgba(231, 76, 60, 1)');

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sortedLabels,
            datasets: [{
                label: 'Contribution en €',
                data: sortedValues,
                backgroundColor: backgroundColors,
                borderColor: borderColors,
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y', // Rend le graphique horizontal
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }, // Pas besoin de légende ici
                title: {
                    display: true,
                    text: 'Classement des Performances des Positions',
                    font: { size: 16 }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let value = context.raw;
                            let sign = value > 0 ? '+' : '';
                            return context.dataset.label + ': ' + sign + value + ' €';
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    title: { display: false, text: 'Plus ou Moins Value Latente (€)' }
                }
            }
        }
    });
}

function draw33(stocksScore, valuationScore, tickerOfShares) {
    var ctx = document.getElementById('33Chart').getContext('2d');

    // Création des données pour le scatter plot
    // x = Qualité, y = Valorisation
    const scatterData = tickerOfShares.map((ticker, i) => ({
        x: stocksScore[i],
        y: valuationScore[i],
        label: ticker
    }));

    var borderColors = [
        'rgba(0, 128, 128, 1)',
        'rgba(255, 99, 132, 1)',
        'rgba(128, 0, 128, 1)',
        'rgba(255, 143, 0, 1)',
        'rgba(210, 180, 140, 1)',
        'rgba(25, 25, 112, 1)',
        'rgba(255, 205, 86, 1)'
    ];
    var backgroundColors = [
        'rgba(0, 128, 128, 0.5)',
        'rgba(255, 99, 132, 0.5)',
        'rgba(128, 0, 128, 0.5)',
        'rgba(255, 143, 0, 0.5)',
        'rgba(210, 180, 140, 0.5)',
        'rgba(25, 25, 112, 0.5)',
        'rgba(255, 205, 86, 0.5)'
    ];

    new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: scatterData.map((item, i) => ({
                label: item.label,
                data: [{x: item.x, y: item.y}],
                backgroundColor: backgroundColors[i % backgroundColors.length],
                borderColor: borderColors[i % borderColors.length],
                pointRadius: 8, // Points assez gros
                pointHoverRadius: 12
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Matrice Qualité vs Valorisation',
                    font: { size: 16 }
                },
                legend: {
                    position: 'bottom'
                },
                annotation: {
                    // Note: Annotation nécessite un plugin supplémentaire, 
                    // on fait simple ici sans plugin externe
                }
            },
            scales: {
                x: {
                    title: { display: true, text: 'Score de Qualité (sur 30)' },
                    min: 15, // On zoome sur la partie intéressante
                    max: 30
                },
                y: {
                    title: { display: true, text: 'Score de Valorisation' },
                    beginAtZero: false
                }
            }
        }
    });
}



function draw34(stocksPrice, targetPrices) {
    var ctx = document.getElementById('34Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: tickerOfShares,
            datasets: [
                {
                    label: 'Prix Actuel',
                    data: stocksPrice,
                    backgroundColor: 'rgba(54, 162, 235, 0.6)', // Bleu
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1,
                    barPercentage: 0.6
                },
                {
                    label: 'Prix Cible',
                    data: targetPrices,
                    backgroundColor: 'rgba(75, 192, 192, 0.6)', // Vert Teal
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1,
                    barPercentage: 0.6
                }
            ]
        },
        options: {
            indexAxis: 'y', // Rend le graphique horizontal
            maintainAspectRatio: false,
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Prix Actuel vs Prix Cible',
                    position: 'top',
                    font: {
                        size: 16
                    }
                },
                tooltip: {
                    callbacks: {
                        afterBody: function(context) {
                            // Petit calcul bonus pour le tooltip : Potentiel de hausse/baisse
                            let index = context[0].dataIndex;
                            let current = stocksPrice[index];
                            let target = targetPrices[index];
                            let upside = ((target - current) / current) * 100;
                            return `Potentiel: ${upside > 0 ? '+' : ''}${upside.toFixed(2)}%`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                }
            }
        }
    });
}


function draw35(annualReturnPercent, annualMarketReturnPercent) {
    var ctx = document.getElementById('35Chart').getContext('2d');

    // --- CALCULS DE L'ÉVOLUTION ---
    let initialInvestment = 10000;
    
    // On crée les tableaux d'évolution
    let portfolioGrowth = [];
    let marketGrowth = [];

    // Variables temporaires pour le calcul cumulé
    let currentPortfolioValue = initialInvestment;
    let currentMarketValue = initialInvestment;

    // Boucle pour calculer la valeur année après année (Intérêts composés)
    for (let i = 0; i < annualReturnPercent.length; i++) {
        // Calcul Portefeuille
        let pReturn = annualReturnPercent[i];
        currentPortfolioValue = currentPortfolioValue * (1 + (pReturn / 100));
        portfolioGrowth.push(parseFloat(currentPortfolioValue.toFixed(2)));

        // Calcul S&P 500
        let mReturn = annualMarketReturnPercent[i];
        currentMarketValue = currentMarketValue * (1 + (mReturn / 100));
        marketGrowth.push(parseFloat(currentMarketValue.toFixed(2)));
    }

    var myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: years, // Variable globale [2022, 2023, ...]
            datasets: [
                {
                    label: 'Mon Portefeuille (10k investis)',
                    data: portfolioGrowth,
                    borderColor: 'rgba(0, 99, 27, 1)', // Vert foncé
                    backgroundColor: 'rgba(0, 99, 27, 0.1)', // Fond vert léger
                    borderWidth: 3,
                    tension: 0.3, 
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    fill: true // On remplit sous la courbe pour l'effet "Montagne"
                },
                {
                    label: 'S&P 500 (10k investis)',
                    data: marketGrowth,
                    borderColor: 'rgba(100, 100, 100, 1)', // Gris
                    backgroundColor: 'rgba(0,0,0,0)', // Pas de fond
                    borderWidth: 2,
                    borderDash: [5, 5], // Pointillés pour le benchmark
                    tension: 0.3,
                    pointRadius: 3,
                    pointHoverRadius: 5,
                    fill: false
                }
            ]
        },
        options: {
            maintainAspectRatio: false,
            responsive: true,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: '10 000€ Investi dans mon Portefeuille vs dans le S&P500',
                    position: 'top',
                    font: {
                        size: 16
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            // Formatage en Euro pour le tooltip
                            if (context.parsed.y !== null) {
                                label += new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(context.parsed.y);
                            }
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false, // On ne commence pas à 0 pour bien voir les écarts
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        // Ajout du symbole € sur l'axe Y
                        callback: function(value) {
                            return value + ' €';
                        }
                    }
                }
            }
        }
    });
}

function draw36(USASalesPercentage) {
    var ctx = document.getElementById('36Chart').getContext('2d');

    // 1. Calcul de la moyenne pondérée du portefeuille pour les ventes USA
    let weightedUSAAverage = 0;
    for (let i = 0; i < USASalesPercentage.length; i++) {
        weightedUSAAverage += USASalesPercentage[i] * weightOfStocks[i];
    }
    const weightedPercentage = weightedUSAAverage * 100;

    // 2. Création d'un tableau de données plat pour la ligne de moyenne
    const averageLineData = Array(tickerOfShares.length).fill(weightedPercentage);

    // Calcul des données individuelles (conversion en pourcentages 0-100)
    const usaData = USASalesPercentage.map(val => val * 100);
    const worldData = USASalesPercentage.map(val => (1 - val) * 100);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: tickerOfShares,
            datasets: [
                {
                    label: 'Ventes USA (%)',
                    data: usaData,
                    backgroundColor: 'rgba(235, 184, 54, 0.7)',
                    borderColor: 'rgba(235, 184, 54, 1)',
                    borderWidth: 1,
                    order: 2 // S'assure que les barres sont derrière la ligne
                },
                {
                    label: 'Ventes Hors USA (%)',
                    data: worldData,
                    backgroundColor: 'rgba(16, 78, 185, 0.7)',
                    borderColor: 'rgba(16, 78, 185, 1)',
                    borderWidth: 1,
                    order: 2
                },
                {
                    label: 'Moyenne Pondérée USA',
                    data: averageLineData,
                    type: 'line',
                    borderColor: 'rgba(239, 68, 68, 1)', // Rouge vif
                    borderWidth: 3,
                    borderDash: [5, 5], // Pointillés
                    pointRadius: 0, // Pas de points sur la ligne
                    fill: false,
                    order: 1 // S'assure que la ligne est au premier plan
                }
            ]
        },
        options: {
            maintainAspectRatio: false,
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Exposition Géographique : USA vs Reste du Monde',
                    font: { size: 16 }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            if (context.dataset.type === 'line') {
                                return `Moyenne PF : ${context.raw.toFixed(1)}% USA`;
                            }
                            return `${context.dataset.label} : ${context.raw.toFixed(1)}%`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    stacked: true,
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) { return value + "%"; }
                    }
                }
            }
        }
    });
}

function draw37(buysPerYear, sellsPerYear, depositsPerYear, withdrawalsPerYear) {
    var ctx = document.getElementById('37Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: years, // L'axe X avec tes années
            datasets: [
                {
                    label: 'Achat',
                    data: buysPerYear,
                    backgroundColor: 'rgba(147, 196, 125, 0.8)', // Vert
                    borderColor: 'rgba(147, 196, 125, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Vente',
                    data: sellsPerYear,
                    backgroundColor: 'rgba(224, 102, 102, 0.8)', // Rouge
                    borderColor: 'rgba(224, 102, 102, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Dépôt',
                    data: depositsPerYear,
                    backgroundColor: 'rgba(109, 158, 235, 0.8)', // Bleu
                    borderColor: 'rgba(109, 158, 235, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Retrait',
                    data: withdrawalsPerYear,
                    backgroundColor: 'rgba(246, 178, 107, 0.8)', // Orange
                    borderColor: 'rgba(246, 178, 107, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            maintainAspectRatio: false,
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    reverse: true // Inverse l'ordre pour coller à l'empilement
                },
                title: {
                    display: true,
                    text: 'Nombre total de Transactions par an',
                    position: 'top',
                    font: {
                        size: 16
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            },
            scales: {
                x: {
                    stacked: true, // Empile les barres
                },
                y: {
                    stacked: true, // Empile les barres
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Nombre de Transactions'
                    }
                }
            }
        }
    });
}

function draw38(numBuys, numSells, numDeposits, numWithdrawals) {
    var ctx = document.getElementById('38Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Achats', 'Ventes', 'Dépôts', 'Retraits'],
            datasets: [{
                data: [numBuys, numSells, numDeposits, numWithdrawals],
                backgroundColor: [
                    'rgba(147, 196, 125, 0.8)', // Vert
                    'rgba(224, 102, 102, 0.8)', // Rouge
                    'rgba(109, 158, 235, 0.8)', // Bleu
                    'rgba(246, 178, 107, 0.8)'  // Orange
                ],
                borderColor: [
                    'rgba(147, 196, 125, 1)',
                    'rgba(224, 102, 102, 1)',
                    'rgba(109, 158, 235, 1)',
                    'rgba(246, 178, 107, 1)'
                ],
                borderWidth: 2,
                hoverOffset: 4
            }]
        },
        options: {
            cutout: '65%',
            maintainAspectRatio: false,
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Répartition Globale des Transactions',
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            }
        }
    });
}

// 39. Répartition des Taxes (Reproduction de l'image)
function draw39(TOBTax, DegiroTax, otherTax) {
    var ctx = document.getElementById('39Chart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['TOB', 'Taxes Degiro', 'Autre'],
            datasets: [{
                data: [TOBTax, DegiroTax, otherTax],
                backgroundColor: [
                    'rgba(66, 133, 244, 0.8)', // Bleu (TOB)
                    'rgba(234, 67, 53, 0.8)',  // Rouge (Frais)
                    'rgba(251, 188, 5, 0.8)'   // Jaune (Autre)
                ],
                borderColor: [
                    'rgba(66, 133, 244, 1)',
                    'rgba(234, 67, 53, 1)',
                    'rgba(251, 188, 5, 1)'
                ],
                borderWidth: 1,
                hoverOffset: 4
            }]
        },
        options: {
            cutout: '65%',
            maintainAspectRatio: false,
            plugins: {
                legend: { display: true, position: 'bottom' },
                title: { display: true, text: 'Répartition des Taxes Payées (€)', font: { size: 16 } }
            }
        }
    });
}

// 40. % des Frais Wallet ou non (Reproduction de l'image)
function draw40(stocksVsNotPFTaxes) {
    var ctx = document.getElementById('40Chart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Portefeuille Actuel', 'Non Portefeuille (Anciens)'],
            datasets: [{
                data: stocksVsNotPFTaxes,
                backgroundColor: [
                    'rgba(147, 196, 125, 0.8)', // Vert
                    'rgba(194, 123, 160, 0.8)'  // Violet/Rose
                ],
                borderColor: [
                    'rgba(147, 196, 125, 1)',
                    'rgba(194, 123, 160, 1)'
                ],
                borderWidth: 1,
                hoverOffset: 4
            }]
        },
        options: {
            cutout: '65%',
            maintainAspectRatio: false,
            plugins: {
                legend: { display: true, position: 'bottom' },
                title: { display: true, text: 'Pourcentage des Frais de positions du Portefeuille vs anciennes lignes', font: { size: 16 } }
            }
        }
    });
}

// 41. Volume Financier généré par Action (Bar Chart)
function draw41(stocksTaxes, tickerOfShares) {
    var ctx = document.getElementById('41Chart').getContext('2d');
    // On ajoute "Anciennes Lignes" à la fin du tableau de tes tickers actuels
    var extendedLabels = [...tickerOfShares, 'Anciennes Lignes'];

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: extendedLabels,
            datasets: [{
                label: 'Volume de transaction (€)',
                data: stocksTaxes,
                backgroundColor: 'rgba(153, 102, 255, 0.5)',
                borderColor: 'rgba(153, 102, 255, 1)',
                borderWidth: 2
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                title: { display: true, text: 'Volume Financier historique par action (€)', font: { size: 16 } }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

// 42. Montant par Type de Transaction (Polar Area)
// Excellent pour visualiser l'asymétrie entre tes achats et tes ventes/retraits
function draw42(TransactionsAmountPerType) {
    var ctx = document.getElementById('42Chart').getContext('2d');
    new Chart(ctx, {
        type: 'polarArea',
        data: {
            labels: ['Achats', 'Ventes', 'Dépôts', 'Retraits'],
            datasets: [{
                data: TransactionsAmountPerType,
                backgroundColor: [
                    'rgba(147, 196, 125, 0.6)', // Vert (Achats)
                    'rgba(224, 102, 102, 0.6)', // Rouge (Ventes)
                    'rgba(109, 158, 235, 0.6)', // Bleu (Dépôts)
                    'rgba(246, 178, 107, 0.6)'  // Orange (Retraits)
                ],
                borderColor: [
                    'rgba(147, 196, 125, 1)',
                    'rgba(224, 102, 102, 1)',
                    'rgba(109, 158, 235, 1)',
                    'rgba(246, 178, 107, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: { display: true, position: 'bottom' },
                title: { display: true, text: 'Montant par Type de Transaction (€)', font: { size: 16 } }
            }
        }
    });
}

// 43. Flux de Capitaux (Horizontal Stacked Bar)
// Permet de comparer tes Entrées de cash (Achats/Dépôts) avec tes Sorties (Ventes/Retraits)
function draw43(TransactionsAmountPerType) {
    var ctx = document.getElementById('43Chart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Mouvements en Bourse', 'Mouvements Trésorerie'],
            datasets: [
                {
                    label: 'Entrées (Achat / Dépôt)',
                    data: [TransactionsAmountPerType[0], TransactionsAmountPerType[2]],
                    backgroundColor: 'rgba(46, 204, 113, 0.6)',
                    borderColor: 'rgba(46, 204, 113, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Sorties (Vente / Retrait)',
                    data: [TransactionsAmountPerType[1], TransactionsAmountPerType[3]],
                    backgroundColor: 'rgba(231, 76, 60, 0.6)',
                    borderColor: 'rgba(231, 76, 60, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            indexAxis: 'y', // Graphique horizontal
            maintainAspectRatio: false,
            plugins: {
                legend: { display: true, position: 'bottom' },
                title: { display: true, text: 'Flux de Capitaux : Entrées vs Sorties (€)', font: { size: 16 } }
            },
            scales: {
                x: { stacked: true },
                y: { stacked: true }
            }
        }
    });
}

function draw44(stocksCotation) {
    var ctx = document.getElementById('44Chart').getContext('2d');

    var myChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Bases', 'Croissance', 'Rentabilité', 'Solvabilité', 'Dividende'],
            datasets: [{
                label: 'ScoreCard TSM',
                data: stocksCotation,
                backgroundColor: 'rgba(25, 25, 112, 0.5)',
                borderColor: 'rgba(25, 25, 112, 1)',
                borderWidth: 1
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false,
                    position: 'bottom'
                },
                title: {
                    display: false,
                    text: "ScoreCard de l'Action",
                    position: 'top',
                    font: {
                        size: 16
                    }
                }
            },
            scale: {
                ticks: {
                    beginAtZero: true,
                },
                min: 0,
                max: 100,
                stepSize: 20
            }
        }
    });
}



function calculateSPYReturn(currentValue, startValue) {
    var returnPercent = ((currentValue - startValue) / startValue) * 100;
    return parseFloat(returnPercent.toFixed(2));
}


// Fonction d'interpolation qui ralentit sur les derniers pourcentages
function easeOutCubic(t) {
    return (--t) * t * t + 1;
}

// Fonction pour animer la barre de progression de manière fluide avec une transition ralentie
function animateProgressBar(progressBar, finalValue, goal) {
    let startTime;
    const duration = 2000; // Durée de l'animation en millisecondes

    // Récupérer la valeur actuelle de la barre de progression
    const currentValue = progressBar.value;

    // Calculer le pas de progression en fonction de la durée et de la différence entre les valeurs actuelle et finale
    const step = (finalValue - currentValue) / 100;

    function updateProgress(timestamp) {
        // Initialiser le temps de départ au premier appel de la fonction
        if (!startTime) startTime = timestamp;

        // Calculer le temps écoulé depuis le début de l'animation
        const elapsedTime = timestamp - startTime;

        // Calculer le pourcentage d'avancement en fonction du temps écoulé
        let progress = Math.min(elapsedTime / duration, 1); // Limiter le progrès à 1

        // Appliquer une fonction d'interpolation pour ralentir sur les derniers pourcentages
        progress = easeOutCubic(progress);

        // Calculer la valeur interpolée entre la valeur actuelle et la valeur finale
        const interpolatedValue = currentValue + (finalValue - currentValue) * progress;

        // Mettre à jour la valeur de la barre de progression
        progressBar.value = interpolatedValue;

        // Vérifier si l'animation doit continuer
        if (elapsedTime < duration) {
            // Continuer l'animation en appelant la fonction de mise à jour à la prochaine trame d'animation
            requestAnimationFrame(updateProgress);
        }
    }

    // Démarrer l'animation en appelant la fonction de mise à jour pour la première fois
    requestAnimationFrame(updateProgress);
}


// Fonction pour remplir la première barre de progression
function fillFirstProgressBar(totalWallet, goal) {
    const firstProgressBar = document.getElementById('firstProgressBar');
    const progressText = document.getElementById('firstProgressText');
    firstProgressBar.max = goal;
    progressText.textContent = fmtPct((totalWallet / goal) * 100);
    animateProgressBar(firstProgressBar, totalWallet, goal);
}

// Fonction pour remplir la deuxième barre de progression
function fillSecondProgressBar(current, goal) {
    const secondProgressBar = document.getElementById('secondProgressBar');
    const progressText = document.getElementById('secondProgressText');
    secondProgressBar.max = goal;
    progressText.textContent = fmtPct((current / goal) * 100);
    animateProgressBar(secondProgressBar, current, goal);
}


// Appel de la fonction pour récupérer les prix de toutes les actions
async function main() {

    // Cours, taux de change, PER et S&P 500 sont chargés en même temps
    const [, exchangeRate] = await Promise.all([getAllStockPrices(), getExchangeRate(), getAllPERatios(), getSPYPrices()]);
    window.SP_loader && window.SP_loader.step('Calcul des performances et des graphiques…', 90);

    const currentPrice = await getCurrentSPYPrice("SPY");
    //console.log("Current SPY price:", currentPrice);
    const startPrice = await getStartSPYPrice();
    //console.log("Start SPY price:", startPrice);
    const spyReturn = calculateSPYReturn(currentPrice, startPrice);
    //console.log("SPY return:", spyReturn);

    finalValue = totalValue * exchangeRate;
    document.getElementById("wallet-value").textContent = fmtEUR(finalValue);

    totalWallet = finalValue + CashOnHand;
    document.getElementById("total-value").textContent = fmtEUR(totalWallet);

    diffEuro = totalWallet - totalInvested;
    document.getElementById("return-euro").textContent = (diffEuro > 0 ? "+" : "") + fmtEUR(diffEuro);

    diffPercent = (diffEuro / totalInvested) * 100;
    document.getElementById("return-percent").textContent = fmtPct(diffPercent, true);

    diffPerformance = calculatePerformanceForAllStocks(stocksPrice, pruOfShares, numberOfShares);

    const diffListEuro = diffPerformance.diffList.map(diff => Number((diff * exchangeRate).toFixed(2)));

    calculateTotalDividendPerShare(exchangeRate);
    calculateYieldOfShares();

    calculateDividendPerMonth(); //calcul des dividendes bruts par mois
    calculateNetDividendPerMonth(); //calcul des dividendes nets par mois

    document.getElementById("total-div").textContent = fmtEUR(totalDividend);

    yieldOfWallet = Number((totalDividend/totalWallet)*100);

    document.getElementById("yield-wallet").textContent = fmtPct(yieldOfWallet);

    averageValuePerStocks = finalValue / tickerOfShares.length;

    calculateStackedDividendPerMonth();

    calculateFairPrice(SP_settings.safetyMargin);
    calculateValuationScore();


    // PERF ANNÉE EN COURS (valeurs modifiables depuis le panneau admin, voir SP_current)
    var tempStartYear = SP_current.startValue;
    var tempInvested = SP_current.invested;
    tempReturnEuro = parseFloat((totalWallet - (tempInvested + tempStartYear)).toFixed(2));
    tempReturnPercent = parseFloat(((tempReturnEuro / (tempInvested + tempStartYear)) * 100).toFixed(2));
    var tempDividendReceived = SP_current.dividendsReceived;

    annualReturnEuro.push(tempReturnEuro);
    annualReturnPercent.push(tempReturnPercent);
    annualDividendReceived.push(tempDividendReceived);
    annualInvested.push(totalInvested);
    walletEndYear.push(parseFloat(totalWallet.toFixed(2)));
    annualMarketReturnPercent.push(spyReturn);


    var totalDividendReceived = ((annualDividendReceived.reduce((acc, val) => acc + val, 0))).toFixed(2); //somme de la liste annualDividendReceived
    totalGainWithoutDividend = (diffEuro - totalDividendReceived).toFixed(2); //le gain total en plus-value = gain total - dividendes nets reçus

    var tempBuys = SP_current.buys;
    var tempSells = SP_current.sells;
    var tempDeposits = SP_current.deposits;
    var tempWithdrawals = SP_current.withdrawals;
    var tempTransactions = (tempBuys+tempSells+tempDeposits+tempWithdrawals);

    buysPerYear.push(tempBuys);
    sellsPerYear.push(tempSells);
    depositsPerYear.push(tempDeposits);
    withdrawalsPerYear.push(tempWithdrawals);
    transactionsperYear.push(tempTransactions);

    var numBuys = buysPerYear.reduce((acc, valeur) => acc + valeur, 0);
    var numSells = sellsPerYear.reduce((acc, valeur) => acc + valeur, 0);
    var numDeposits = depositsPerYear.reduce((acc, valeur) => acc + valeur, 0);
    var numWithdrawals = withdrawalsPerYear.reduce((acc, valeur) => acc + valeur, 0);

    //CHANGER COULEURS
    changeBackgroundColor(diffEuro, diffPercent);


    //REMPLIR TABLEAUX
    fillStockPrices();
    fillAveragePrices();
    fillNumberOfShares();
    fillValueOfStocks(stocksPrice, exchangeRate);
    fillReturnInEuros(diffListEuro);
    fillReturnInPercent(diffPercentList);


    //OBTENIR POIDS DE CHAQUE ACTIONS
    calculateWeightOfStocks(finalValueOfStocks,finalValue);
    calculateWeightedAverage(stocksCotation);

    calculateFutureYears();
    calculateFutureDividends();


    //REMPLIR LES 2 OBJECTIFS (choisis dans « Modifier le portefeuille », voir SP_GOAL_METRICS)
    SP_renderGoals({
        totalWallet, finalValue, diffEuro, diffPercent,
        yearReturnEuro: tempReturnEuro, yearReturnPct: tempReturnPercent,
        dividendsYear: tempDividendReceived, dividendsTotal: Number(totalDividendReceived),
        annualDividend: totalDividend, yieldWallet: yieldOfWallet, spyReturn
    });
    SP_kpiCtx = { totalWallet, finalValue, diffEuro, diffPercent, diffListEuro,
        totalDividendReceived: Number(totalDividendReceived), dividendsYear: tempDividendReceived };
    SP_bindKpis();


    //DESSINER GRAPHES
    draw1(CashOnHand, finalValue);
    draw2(totalInvested, diffEuro);
    draw3(finalValueOfStocks);
    draw4(diffListEuro);
    draw5(totalDividendPerShares);
    draw6(yieldOfShares);
    draw7(dividendData);
    draw8(stocksPrice,pruOfShares);
    draw9();
    draw10(annualInvested, walletEndYear);
    draw11(annualDividendReceived);
    draw13(MACotation);
    draw14(MSFTCotation);
    draw15(VCotation);
    draw16(stocksCotation);
    draw17(stocksCotation);
    draw18(totalDividendReceived,totalGainWithoutDividend);
    draw19(annualReturnPercent,annualMarketReturnPercent);
    draw20(weightedAverages);
    draw21(NVDACotation);
    draw22(stocksScore);
    draw23(dividendPerMonth,dividendPerMonthNet);
    draw24(GOOGLCotation);
    draw25(ASMLCotation);
    draw26(tickerOfShares, stocksPrice,stocksFairPrice,gurufocusPrice,tipsrankPrice);
    draw27(tickerOfShares,stocksPERatio,tenyearsPERatio);
    draw28(tickerOfShares,valuationScore);
    draw29(futureYears,futureDividendsReceived);
    draw30(weightOfStocks, diffPercentList);
    draw31(dividendPerShares, pruOfShares, stocksPrice);
    draw32(diffListEuro, tickerOfShares);
    draw33(stocksScore, valuationScore, tickerOfShares);
    draw34(stocksPrice, targetPrices);
    draw35(annualReturnPercent, annualMarketReturnPercent);
    draw36(USASalesPercentage);
    draw37(buysPerYear, sellsPerYear, depositsPerYear, withdrawalsPerYear);
    draw38(numBuys, numSells, numDeposits, numWithdrawals);
    draw39(TOBTax, DegiroTax, otherTax);
    draw40(stocksVsNotPFTaxes);
    draw41(stocksTaxes, tickerOfShares);
    draw42(TransactionsAmountPerType);
    draw43(TransactionsAmountPerType);
    draw44(TSMCotation);
    draw45(tickerOfShares, stocksPERatio, tenyearsPERatio, forwardPERatio);
    draw48(annualInvested, walletEndYear);

}


// ===================================================================================
// GRAPHIQUES AJOUTÉS (30/12) : jauge des PE, achats dans le temps, jours détenus,
// part investie / part gagnée. Même style que les autres (titre, légende cliquable,
// infobulles, bouton « Agrandir » ajouté automatiquement par portfolio.html).
// ===================================================================================
// Couleurs de base des lignes, dans l'ordre de tickerOfShares (comme draw3)
const SP_TICKER_COLORS = ['0, 128, 128', '255, 99, 132', '128, 0, 128', '255, 143, 0', '210, 180, 140', '25, 25, 112', '255, 205, 86'];
const SP_tickerColor = (i, a) => `rgba(${i < 0 ? '99, 102, 241' : SP_TICKER_COLORS[i % SP_TICKER_COLORS.length]}, ${a})`;
// Légende dans l'ordre des jeux de données (sinon Chart.js la trie selon l'ordre de dessin)
const SP_legend = { display: true, position: 'bottom', labels: { sort: (a, b) => a.datasetIndex - b.datasetIndex } };
const SP_isDark = () => document.documentElement.classList.contains('dark');
const SP_frDate = d => new Date(d + 'T12:00:00').toLocaleDateString('fr-BE', { day: '2-digit', month: '2-digit', year: 'numeric' });

// 1) Valorisation : PE actuel (barre), PE médian 10 ans (repère) et PE forward (point)
function draw45(tickerOfShares, stocksPERatio, tenyearsPERatio, forwardPERatio) {
    const el = document.getElementById('45Chart');
    if (!el) return;
    const num = v => (v == null || v === '' || !Number.isFinite(Number(v)) || Number(v) <= 0) ? null : Number(v);
    const cur = tickerOfShares.map((_, i) => num(stocksPERatio[i]));
    const med = tickerOfShares.map((_, i) => num(tenyearsPERatio[i]));
    const fwd = tickerOfShares.map((_, i) => num(forwardPERatio[i]));
    const hasFwd = fwd.some(v => v != null);
    const barColor = cur.map((v, i) => v == null || med[i] == null ? 'rgba(148, 163, 184, 0.5)'
        : v <= med[i] ? 'rgba(16, 185, 129, 0.55)' : 'rgba(244, 63, 94, 0.5)');
    const markColor = SP_isDark() ? '#f8fafc' : '#0f172a';
    const pctGap = (a, b) => (a == null || b == null) ? null : (a / b - 1) * 100;
    const signed = v => (v > 0 ? '+' : '') + v.toLocaleString('fr-BE', { maximumFractionDigits: 1 }) + ' %';

    new Chart(el.getContext('2d'), {
        data: {
            labels: tickerOfShares,
            datasets: [
                { type: 'bar', label: 'PE actuel', data: cur, backgroundColor: barColor, borderColor: barColor.map(c => c.replace(/0\.5+\)$/, '1)')),
                  borderWidth: 1, borderRadius: 6, barPercentage: 0.6, order: 3 },
                { type: 'line', label: 'PE médian 10 ans', data: med, showLine: false, pointStyle: 'line', rotation: 90,
                  pointRadius: 16, pointHoverRadius: 18, borderColor: markColor, backgroundColor: markColor, pointBorderWidth: 3, order: 1 },
                { type: 'line', label: hasFwd ? 'PE forward' : 'PE forward (à renseigner)', data: fwd, showLine: false, pointStyle: 'circle',
                  pointRadius: 7, pointHoverRadius: 9, borderColor: '#fff', pointBorderWidth: 2, backgroundColor: 'rgba(245, 158, 11, 1)', order: 0 }
            ]
        },
        options: {
            indexAxis: 'y',
            maintainAspectRatio: false,
            locale: 'fr-BE',
            interaction: { mode: 'index', axis: 'y', intersect: false },
            plugins: {
                legend: SP_legend,
                title: { display: true, text: 'Jauge de valorisation : PE actuel, médian 10 ans et forward', font: { size: 16 } },
                subtitle: { display: true, text: 'Barre verte : PE actuel sous sa médiane 10 ans · rouge : au-dessus', padding: { bottom: 8 } },
                tooltip: {
                    callbacks: {
                        label: c => c.raw == null ? `${c.dataset.label} : –` : `${c.dataset.label} : ${Number(c.raw).toLocaleString('fr-BE', { maximumFractionDigits: 1 })}`,
                        footer: items => {
                            const i = items[0].dataIndex, out = [];
                            const g = pctGap(cur[i], med[i]);
                            if (g != null) out.push(`${g <= 0 ? 'Décote' : 'Prime'} vs médiane 10 ans : ${signed(g)}`);
                            const f = pctGap(fwd[i], cur[i]);
                            if (f != null) out.push(`PE forward vs actuel : ${signed(f)}${f < 0 ? ' (bénéfices attendus en hausse)' : ''}`);
                            return out;
                        }
                    }
                }
            },
            scales: {
                x: { beginAtZero: true, title: { display: true, text: 'PE (cours / bénéfice par action)' } },
                y: { grid: { display: false } }
            }
        }
    });
}

// Nom du produit dans le journal → ticker (lignes actuelles et anciennes)
const SP_PRODUCT_TICKERS = [
    ['asml', 'ASML'], ['alphabet', 'GOOGL'], ['google', 'GOOGL'], ['mastercard', 'MA'], ['microsoft', 'MSFT'], ['nvidia', 'NVDA'],
    ['tsmc', 'TSM'], ['taiwan semiconductor', 'TSM'], ['visa', 'V'], ['apple', 'AAPL'], ['novo nordisk', 'NVO'], ['zoetis', 'ZTS'],
    ['prologis', 'PLD'], ['s&p global', 'SPGI'], ['old dominion', 'ODFL'], ['automatic data', 'ADP'], ['hershey', 'HSY'],
    ['lvmh', 'MC.PA'], ['reliance', 'RS'], ['msci', 'MSCI'], ['west pharmaceutical', 'WST'], ['accenture', 'ACN'], ['graco', 'GGG'],
    ['meta platforms', 'META'], ['amazon', 'AMZN'], ['costco', 'COST'], ['moody', 'MCO'], ['adobe', 'ADBE'], ['intuitive surgical', 'ISRG']
];
function SP_productTicker(product) {
    const p = String(product || '').toLowerCase();
    const held = tickerOfShares.find(t => p === t.toLowerCase());
    if (held) return held;
    const hit = SP_PRODUCT_TICKERS.find(([k]) => p.includes(k));
    if (hit) return hit[1];
    return String(product || '?').replace(/^ADR on /i, '').split(/\s+/).slice(0, 2).join(' ');
}

// 2) Transactions : montant acheté chaque mois + droite de tendance + cumul
function draw46(transactions) {
    const el = document.getElementById('46Chart');
    if (!el) return;
    const buys = (transactions || []).filter(t => t.type === 'Achat' && t.date && Number(t.amount) > 0);
    if (!buys.length) return;
    const first = buys.map(t => t.date).sort()[0];
    const keys = [];
    for (let d = new Date(first.slice(0, 7) + '-01T12:00:00'), end = new Date(); d <= end; d.setMonth(d.getMonth() + 1)) {
        keys.push(d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'));
    }
    const sum = Object.fromEntries(keys.map(k => [k, 0])), names = Object.fromEntries(keys.map(k => [k, []]));
    buys.forEach(t => { const k = t.date.slice(0, 7); if (k in sum) { sum[k] += Number(t.amount); names[k].push(SP_productTicker(t.product)); } });
    const data = keys.map(k => +sum[k].toFixed(2));
    // droite des moindres carrés sur les montants mensuels
    const n = data.length, mx = (n - 1) / 2, my = data.reduce((a, b) => a + b, 0) / n;
    let sxy = 0, sxx = 0;
    data.forEach((y, x) => { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; });
    const slope = sxx ? sxy / sxx : 0, icpt = my - slope * mx;
    const trend = data.map((_, x) => +Math.max(0, icpt + slope * x).toFixed(2));
    let run = 0; const cumul = data.map(v => +(run += v).toFixed(2));
    const labels = keys.map(k => new Date(k + '-01T12:00:00').toLocaleDateString('fr-BE', { month: 'short', year: 'numeric' }));

    new Chart(el.getContext('2d'), {
        data: {
            labels,
            datasets: [
                { type: 'bar', label: 'Achats du mois en €', data, backgroundColor: 'rgba(99, 102, 241, 0.55)', borderColor: 'rgba(99, 102, 241, 1)', borderWidth: 1, borderRadius: 4, order: 2 },
                { type: 'line', label: 'Tendance (régression linéaire)', data: trend, borderColor: 'rgba(245, 158, 11, 1)', borderDash: [6, 4], borderWidth: 2, pointRadius: 0, fill: false, order: 1 },
                { type: 'line', label: 'Cumul des achats en €', data: cumul, yAxisID: 'y1', borderColor: 'rgba(16, 185, 129, 1)', backgroundColor: 'rgba(16, 185, 129, 0.08)', borderWidth: 2, pointRadius: 0, tension: 0.2, fill: true, order: 0 }
            ]
        },
        options: {
            maintainAspectRatio: false,
            locale: 'fr-BE',
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: SP_legend,
                title: { display: true, text: 'Historique des achats au fil du temps (par mois)', font: { size: 16 } },
                subtitle: { display: true, text: `${buys.length} achats depuis le ${SP_frDate(first)} · moyenne ${fmtEUR(my)} par mois · la tendance ${slope >= 0 ? 'monte' : 'baisse'} de ${fmtEUR(Math.abs(slope * 12))} par mois d'une année à l'autre` },
                tooltip: {
                    callbacks: {
                        label: c => `${c.dataset.label} : ${fmtEUR(c.raw)}`,
                        footer: items => { const l = names[keys[items[0].dataIndex]]; return l.length ? `${l.length} achat${l.length > 1 ? 's' : ''} : ${[...new Set(l)].join(', ')}` : ''; }
                    }
                }
            },
            scales: {
                x: { grid: { display: false }, ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 14 } },
                y: { beginAtZero: true, title: { display: true, text: 'Achats du mois (€)' } },
                y1: { position: 'right', beginAtZero: true, grid: { drawOnChartArea: false }, title: { display: true, text: 'Cumul (€)' } }
            }
        }
    });
}

// Périodes de détention par ticker à partir des quantités du journal
function SP_holdingPeriods(transactions) {
    const txs = (transactions || []).filter(t => (t.type === 'Achat' || t.type === 'Vente') && t.date)
        .sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
    const today = new Date().toISOString().slice(0, 10), map = {};
    txs.forEach(t => {
        const tk = SP_productTicker(t.product);
        const h = map[tk] || (map[tk] = { qty: 0, periods: [] });
        const q = Number(t.qty) || 0;
        if (t.type === 'Achat') {
            if (h.qty <= 0.0001) { h.periods.push({ from: t.date, to: null }); h.qty = 0; }
            h.qty += q || 1;
        } else {
            h.qty -= q || h.qty; // quantité inconnue : vente totale
            // ≤ 0 : ligne soldée (une division d'actions peut faire vendre plus de titres qu'achetés)
            if (h.qty <= 0.0001 && h.periods.length) { h.periods[h.periods.length - 1].to = t.date; h.qty = 0; }
        }
    });
    return Object.entries(map).map(([ticker, h]) => {
        const periods = h.periods.map(p => ({ ...p }));
        const last = periods[periods.length - 1];
        // en portefeuille : ligne actuelle, ou achetée sans vente depuis (pas encore ajoutée aux positions)
        const held = tickerOfShares.includes(ticker) || !!(last && !last.to);
        if (held && last) last.to = null;                       // encore en portefeuille
        const days = periods.reduce((a, p) => a + Math.max(1, Math.round((new Date(p.to || today) - new Date(p.from)) / 864e5)), 0);
        return { ticker, held, periods, days };
    }).filter(x => x.periods.length);
}

// 3) Transactions : nombre de jours de détention par ticker, anciennes lignes incluses
function draw47(transactions) {
    const el = document.getElementById('47Chart');
    if (!el) return;
    const rows = SP_holdingPeriods(transactions).sort((a, b) => b.days - a.days);
    if (!rows.length) return;
    const avg = rows.reduce((a, r) => a + r.days, 0) / rows.length;
    const grey = SP_isDark() ? 'rgba(100, 116, 139, 0.45)' : 'rgba(148, 163, 184, 0.45)';
    const fill = rows.map(r => r.held ? SP_tickerColor(tickerOfShares.indexOf(r.ticker), 0.5) : grey);
    const border = rows.map(r => r.held ? SP_tickerColor(tickerOfShares.indexOf(r.ticker), 1) : 'rgba(148, 163, 184, 1)');
    const toYears = d => (d / 365.25).toLocaleString('fr-BE', { maximumFractionDigits: 1 });

    new Chart(el.getContext('2d'), {
        data: {
            labels: rows.map(r => r.ticker),
            datasets: [
                { type: 'bar', label: 'Jours détenus', data: rows.map(r => r.days), backgroundColor: fill, borderColor: border, borderWidth: 2, minBarLength: 4, order: 1 },
                { type: 'line', label: `Moyenne : ${Math.round(avg)} jours`, data: rows.map(() => Math.round(avg)), borderColor: 'rgba(255, 99, 132, 1)',
                  backgroundColor: 'rgba(255, 99, 132, 0.2)', borderWidth: 3, borderDash: [5, 5], pointRadius: 0, fill: false, order: 0 }
            ]
        },
        options: {
            maintainAspectRatio: false,
            locale: 'fr-BE',
            plugins: {
                legend: SP_legend,
                title: { display: true, text: 'Nombre de jours détenus par action', font: { size: 16 } },
                subtitle: { display: true, text: 'En couleur : lignes encore en portefeuille · en gris : lignes vendues' },
                tooltip: {
                    callbacks: {
                        label: c => c.datasetIndex === 0 ? `${c.raw} jours (≈ ${toYears(c.raw)} an${c.raw >= 730 ? 's' : ''})` : c.dataset.label,
                        footer: items => {
                            if (items[0].datasetIndex !== 0) return '';
                            const r = rows[items[0].dataIndex];
                            return [r.held ? 'Encore en portefeuille' : 'Ligne vendue',
                                ...r.periods.map(p => p.to ? `Du ${SP_frDate(p.from)} au ${SP_frDate(p.to)}` : `Depuis le ${SP_frDate(p.from)}`)];
                        }
                    }
                }
            },
            scales: {
                x: { grid: { display: false } },
                y: { beginAtZero: true, title: { display: true, text: 'Jours' } }
            }
        }
    });
}

// 4) Retours annuels : part de la valeur du portefeuille venant du montant investi et du gain, par année
function draw48(annualInvested, walletEndYear) {
    const el = document.getElementById('48Chart');
    if (!el) return;
    const n = Math.min(annualInvested.length, walletEndYear.length);
    const yrs = years.slice(-n), inv = annualInvested.slice(-n), wal = walletEndYear.slice(-n);
    const idx = yrs.map((_, i) => i).filter(i => Number(wal[i]) > 0);
    const curYear = Number(SP_current.year) || new Date().getFullYear();
    const labels = idx.map(i => Number(yrs[i]) === curYear ? `${yrs[i]} (en cours)` : String(yrs[i]));
    const euroInv = idx.map(i => Number(inv[i])), euroGain = idx.map(i => Number(wal[i]) - Number(inv[i]));
    const share = (a, i) => +(a / Number(wal[idx[i]]) * 100).toFixed(2);

    new Chart(el.getContext('2d'), {
        type: 'bar',
        data: {
            labels,
            datasets: [
                { label: 'Part venant du montant investi', data: euroInv.map(share), backgroundColor: 'rgba(99, 102, 241, 0.55)', borderColor: 'rgba(99, 102, 241, 1)', borderWidth: 1 },
                { label: 'Part générée par le gain (plus-values + dividendes)', data: euroGain.map(share), backgroundColor: 'rgba(16, 185, 129, 0.55)', borderColor: 'rgba(16, 185, 129, 1)', borderWidth: 1 }
            ]
        },
        options: {
            maintainAspectRatio: false,
            locale: 'fr-BE',
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: SP_legend,
                title: { display: true, text: 'Composition du portefeuille en fin d\u2019année : montant investi vs gain', font: { size: 16 } },
                tooltip: {
                    callbacks: {
                        label: c => `${c.dataset.label} : ${fmtPct(c.raw)} (${fmtEUR(c.datasetIndex === 0 ? euroInv[c.dataIndex] : euroGain[c.dataIndex])})`,
                        footer: items => `Valeur du portefeuille : ${fmtEUR(wal[idx[items[0].dataIndex]])}`
                    }
                }
            },
            scales: {
                x: { stacked: true, grid: { display: false } },
                y: { stacked: true, beginAtZero: true, suggestedMax: 100, ticks: { callback: v => v + ' %' }, title: { display: true, text: '% de la valeur du portefeuille' } }
            }
        }
    });
}

// Graphiques qui dépendent du journal : appelé par js/portfolio-data.js quand les transactions sont chargées
var SP_transactions = [];
window.SP_setTransactions = function (transactions) {
    SP_transactions = Array.isArray(transactions) ? transactions : [];
    ['46Chart', '47Chart'].forEach(id => { const c = window.Chart && Chart.getChart(id); if (c) c.destroy(); });
    try { draw46(SP_transactions); } catch (e) { console.error('Graphique des achats :', e); }
    try { draw47(SP_transactions); } catch (e) { console.error('Graphique des jours détenus :', e); }
};

// ===================================================================================
// DÉTAIL DES CARTES DU RÉCAP (Valeur totale, Gain total, Dividendes, Cash) : même fenêtre que les objectifs
// ===================================================================================
let SP_kpiCtx = null, SP_kpiChart = null;

function SP_detailModal({ kicker, title, stats, bullets, chartTitle, chart }) {
    document.getElementById('sp-goal-modal')?.remove();
    const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
    const overlay = mk('div', 'sp-goal-modal fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4');
    overlay.id = 'sp-goal-modal';
    overlay.setAttribute('role', 'dialog'); overlay.setAttribute('aria-modal', 'true');
    const card = mk('div', 'bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8');
    const head = mk('div', 'flex items-start justify-between gap-4 mb-6');
    const titles = mk('div');
    titles.append(mk('div', 'text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1', kicker), mk('h3', 'text-2xl font-heading font-extrabold text-slate-900', title));
    const close = mk('button', 'text-slate-400 hover:text-slate-700 text-2xl leading-none px-2', '×');
    close.type = 'button'; close.setAttribute('aria-label', 'Fermer');
    head.append(titles, close);
    const big = mk('div', `grid grid-cols-${Math.min(stats.length, 3)} gap-3 mb-5`);
    stats.forEach(([k, val, cls]) => {
        const b = mk('div', 'bg-slate-50 border border-slate-100 rounded-2xl p-4 min-w-0');
        b.append(mk('div', 'text-[10px] font-bold uppercase tracking-wider text-slate-400', k), mk('div', `font-heading font-extrabold text-lg md:text-xl tabular-nums mt-1 ${cls || 'text-slate-900'}`, val));
        big.appendChild(b);
    });
    const lines = mk('ul', 'space-y-2 text-sm text-slate-600');
    bullets.filter(Boolean).forEach(t => lines.appendChild(mk('li', 'flex gap-2')).append(mk('span', 'text-indigo-500', '•'), mk('span', '', t)));
    card.append(head, big, lines);
    if (chart && window.Chart) {
        card.appendChild(mk('div', 'text-xs font-bold uppercase tracking-wider text-slate-400 mt-7 mb-2', chartTitle));
        const wrap = mk('div', 'relative h-64'); const cv = document.createElement('canvas'); wrap.appendChild(cv); card.appendChild(wrap);
        overlay.appendChild(card); document.body.appendChild(overlay);
        SP_kpiChart = new Chart(cv, chart);
    } else { overlay.appendChild(card); document.body.appendChild(overlay); }
    const shut = () => { if (SP_kpiChart) { SP_kpiChart.destroy(); SP_kpiChart = null; } overlay.remove(); document.removeEventListener('keydown', esc); };
    const esc = e => { if (e.key === 'Escape') shut(); };
    close.addEventListener('click', shut);
    overlay.addEventListener('click', e => { if (e.target === overlay) shut(); });
    document.addEventListener('keydown', esc);
    close.focus();
}

function SP_chartTheme() {
    const dark = SP_isDark();
    return { text: dark ? '#cbd5e1' : '#475569', tick: dark ? '#94a3b8' : '#64748b', grid: dark ? 'rgba(148,163,184,.12)' : '#f1f5f9', dark };
}
const SP_eur0 = v => Number(v).toLocaleString('fr-BE', { maximumFractionDigits: 0 }) + ' €';

function SP_openKpiDetail(key) {
    const c = SP_kpiCtx; if (!c) return;
    const th = SP_chartTheme();
    const baseOpts = (fmt, extra = {}) => ({
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: true, labels: { boxWidth: 12, color: th.text } }, tooltip: { callbacks: { label: x => `${x.dataset.label} : ${fmt(x.raw)}` } } },
        scales: { x: { grid: { display: false }, ticks: { color: th.tick } }, y: { ticks: { color: th.tick, callback: v => fmt(v) }, grid: { color: th.grid } } },
        ...extra
    });
    const n = Math.min(years.length, walletEndYear.length, annualInvested.length);
    const yrs = years.slice(-n), wal = walletEndYear.slice(-n), inv = annualInvested.slice(-n);
    const keep = yrs.map((_, i) => i).filter(i => Number(wal[i]) > 0);
    const curYear = Number(SP_current.year) || new Date().getFullYear();
    const yLabel = y => Number(y) === curYear ? `${y} (en cours)` : String(y);
    const byValue = tickerOfShares.map((t, i) => ({ t, v: Number(finalValueOfStocks[i]) || 0, g: Number(c.diffListEuro[i]) || 0, d: Number(totalDividendPerShares[i]) || 0 }));
    const up = v => v >= 0 ? 'text-emerald-600' : 'text-rose-600';
    const sg = v => (v > 0 ? '+' : '') + fmtEUR(v);

    if (key === 'total') {
        const top = [...byValue].sort((a, b) => b.v - a.v)[0];
        const firstYear = yrs[keep[0]];
        SP_detailModal({
            kicker: 'Récap', title: 'Valeur totale du portefeuille',
            stats: [['Valeur totale', fmtEUR(c.totalWallet)], ['Montant investi', fmtEUR(totalInvested)], ['Performance', fmtPct(c.diffPercent, true), up(c.diffPercent)]],
            bullets: [
                `Actions : ${fmtEUR(c.finalValue)} (${fmtPct(c.finalValue / c.totalWallet * 100)} du portefeuille) · cash : ${fmtEUR(CashOnHand)}.`,
                top && `Plus grosse ligne : ${top.t}, ${fmtEUR(top.v)} soit ${fmtPct(top.v / c.totalWallet * 100)} du portefeuille.`,
                `${tickerOfShares.length} lignes en portefeuille, pour une valeur moyenne de ${fmtEUR(c.finalValue / Math.max(1, tickerOfShares.length))} par ligne.`,
                firstYear && `Chaque euro investi depuis ${firstYear} vaut aujourd'hui ${(c.totalWallet / totalInvested).toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €.`
            ],
            chartTitle: 'Valeur en fin d\u2019année et montant investi',
            chart: { data: { labels: keep.map(i => yLabel(yrs[i])), datasets: [
                { type: 'bar', label: 'Valeur du portefeuille', data: keep.map(i => wal[i]), backgroundColor: keep.map((_, j) => j === keep.length - 1 ? '#6366f1' : (th.dark ? '#334155' : '#c7d2fe')), borderRadius: 6, order: 1 },
                { type: 'line', label: 'Montant investi (cumulé)', data: keep.map(i => inv[i]), borderColor: '#f59e0b', backgroundColor: '#f59e0b', borderWidth: 2, pointRadius: 3, order: 0 }
            ] }, options: baseOpts(SP_eur0) }
        });
    } else if (key === 'gain') {
        const divs = Number(c.totalDividendReceived) || 0, pv = c.diffEuro - divs;
        const s = [...byValue].sort((a, b) => b.g - a.g), best = s[0], worst = s[s.length - 1];
        const ry = yrs.slice(-annualReturnEuro.length);
        SP_detailModal({
            kicker: 'Récap', title: 'Gain total',
            stats: [['Gain total', sg(c.diffEuro), up(c.diffEuro)], ['Plus-values', sg(pv), up(pv)], ['Dividendes reçus', fmtEUR(divs)]],
            bullets: [
                `Performance depuis le début : ${fmtPct(c.diffPercent, true)} sur ${fmtEUR(totalInvested)} investis.`,
                c.diffEuro > 0 && `Les dividendes nets représentent ${fmtPct(divs / c.diffEuro * 100)} du gain, les plus-values le reste.`,
                best && `Meilleure ligne actuelle : ${best.t} (${sg(best.g)}).`,
                worst && worst !== best && `Moins bonne ligne actuelle : ${worst.t} (${sg(worst.g)}).`,
                'Gain total = valeur totale (actions + cash) moins tout ce qui a été investi depuis le début.'
            ],
            chartTitle: 'Gain par année',
            chart: { type: 'bar', data: { labels: ry.map(yLabel), datasets: [
                { label: 'Retour en €', data: annualReturnEuro.slice(), borderRadius: 6,
                  backgroundColor: annualReturnEuro.map(v => v >= 0 ? 'rgba(16,185,129,.6)' : 'rgba(244,63,94,.6)') }
            ] }, options: baseOpts(SP_eur0, {}) }
        });
        if (SP_kpiChart) {
            SP_kpiChart.options.plugins.tooltip.callbacks.label = x => `Retour : ${sg(x.raw)} (${fmtPct(annualReturnPercent[x.dataIndex] || 0, true)})`;
            SP_kpiChart.update('none');
        }
    } else if (key === 'dividends') {
        const ratio = Number(SP_settings.netDividendRatio) || 0.85, net = totalDividend * ratio;
        const s = [...byValue].sort((a, b) => b.d - a.d).filter(x => x.d > 0), top = s[0];
        const costUSD = tickerOfShares.reduce((a, _, i) => a + pruOfShares[i] * numberOfShares[i], 0);
        const divUSD = tickerOfShares.reduce((a, _, i) => a + dividendPerShares[i] * numberOfShares[i], 0);
        SP_detailModal({
            kicker: 'Récap', title: 'Dividendes annuels',
            stats: [['Bruts par an', fmtEUR(totalDividend)], ['Nets estimés', fmtEUR(net)], ['Rendement', fmtPct(yieldOfWallet)]],
            bullets: [
                `Environ ${fmtEUR(totalDividend / 12)} bruts par mois en moyenne, ${fmtEUR(net / 12)} nets (retenue de ${fmtPct((1 - ratio) * 100)}).`,
                costUSD > 0 && `Rendement sur prix de revient (yield on cost) : ${fmtPct(divUSD / costUSD * 100)}.`,
                top && `Premier contributeur : ${top.t}, ${fmtEUR(top.d)} par an (${fmtPct(top.d / totalDividend * 100)} du total).`,
                `Reçus en ${curYear} : ${fmtEUR(c.dividendsYear)} nets · depuis le début : ${fmtEUR(c.totalDividendReceived)} nets.`,
                'Estimation sur les dividendes actuels et le nombre d\u2019actions détenues, au taux de change du jour.'
            ],
            chartTitle: 'Dividendes bruts annuels par action',
            chart: { type: 'bar', data: { labels: s.map(x => x.t), datasets: [
                { label: 'Dividende brut par an', data: s.map(x => +x.d.toFixed(2)), borderRadius: 6,
                  backgroundColor: s.map(x => SP_tickerColor(tickerOfShares.indexOf(x.t), 0.6)), borderColor: s.map(x => SP_tickerColor(tickerOfShares.indexOf(x.t), 1)), borderWidth: 1 }
            ] }, options: baseOpts(fmtEUR, { indexAxis: 'y', scales: { x: { ticks: { color: th.tick, callback: v => SP_eur0(v) }, grid: { color: th.grid } }, y: { grid: { display: false }, ticks: { color: th.tick } } } }) }
        });
    } else if (key === 'cash') {
        const share = CashOnHand / c.totalWallet * 100;
        const dep = {}, wd = {};
        (SP_transactions || []).forEach(t => {
            const y = (t.date || '').slice(0, 4); if (!y) return;
            if (t.type === 'Dépôt') dep[y] = (dep[y] || 0) + Number(t.amount || 0);
            if (t.type === 'Retrait') wd[y] = (wd[y] || 0) + Number(t.amount || 0);
        });
        const ys = [...new Set([...Object.keys(dep), ...Object.keys(wd)])].sort();
        const lastDep = (SP_transactions || []).filter(t => t.type === 'Dépôt').sort((a, b) => (b.date + (b.time || '')).localeCompare(a.date + (a.time || '')))[0];
        const totDep = Object.values(dep).reduce((a, b) => a + b, 0), totWd = Object.values(wd).reduce((a, b) => a + b, 0);
        SP_detailModal({
            kicker: 'Récap', title: 'Cash disponible',
            stats: [['Cash', fmtEUR(CashOnHand)], ['Part du portefeuille', fmtPct(share)], ['Investi en actions', fmtEUR(c.finalValue)]],
            bullets: [
                share < 5 ? `Le cash pèse ${fmtPct(share)} du portefeuille : presque tout est investi.` : `Le cash pèse ${fmtPct(share)} du portefeuille, prêt à saisir une opportunité.`,
                lastDep && `Dernier dépôt : ${fmtEUR(lastDep.amount)} le ${SP_frDate(lastDep.date)}.`,
                ys.length && `Depuis le début : ${fmtEUR(totDep)} déposés${totWd ? ` et ${fmtEUR(totWd)} retirés` : ''}.`
            ],
            chartTitle: 'Dépôts et retraits par année',
            chart: ys.length ? { type: 'bar', data: { labels: ys.map(yLabel), datasets: [
                { label: 'Dépôts', data: ys.map(y => +(dep[y] || 0).toFixed(2)), backgroundColor: 'rgba(99,102,241,.6)', borderRadius: 6 },
                { label: 'Retraits', data: ys.map(y => +(wd[y] || 0).toFixed(2)), backgroundColor: 'rgba(245,158,11,.7)', borderRadius: 6 }
            ] }, options: baseOpts(SP_eur0) } : null
        });
    }
}

function SP_bindKpis() {
    document.querySelectorAll('[data-kpi]').forEach(b => {
        if (b.dataset.bound) return;
        b.dataset.bound = '1';
        const open = () => SP_openKpiDetail(b.dataset.kpi);
        b.addEventListener('click', e => { if (e.target.closest('.sp-goal, #privacy-toggle')) return; open(); });
        b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
}

// ===================================================================================
// OBJECTIFS (2 barres de progression configurables)
// ===================================================================================
var SP_goals = null; // [{ metric, target }, { metric, target }] lu depuis Firestore (portfolio/main.goals)

function SP_getGoals() {
    if (Array.isArray(SP_goals) && SP_goals.length >= 2) return SP_goals.slice(0, 2);
    // Ancien format : objectif portefeuille + objectif dividendes dans « current »
    return [
        { metric: 'walletValue', target: Number(SP_current.walletGoal) || 50000 },
        { metric: 'dividendsYear', target: Number(SP_current.dividendGoal) || 100 }
    ];
}

const SP_hist = (arr) => ({ labels: years.slice(-arr.length), data: arr.slice() });
const SP_GOAL_METRICS = {
    walletValue:    { label: 'Valorisation totale du portefeuille', short: 'Valorisation', unit: '€', value: c => c.totalWallet, history: () => SP_hist(walletEndYear), projection: 'compound',
                      help: 'Valeur des actions + cash disponible, aux cours actuels.' },
    stocksValue:    { label: 'Valeur des actions', short: 'Valeur des actions', unit: '€', value: c => c.finalValue, projection: 'compound',
                      help: 'Valeur de marché des positions, hors cash.' },
    returnEuro:     { label: 'Gain total (plus-values + dividendes)', short: 'Gain total', unit: '€', value: c => c.diffEuro,
                      help: 'Valeur totale du portefeuille moins tout ce qui a été investi depuis le début.' },
    returnPct:      { label: 'Performance totale en %', short: 'Performance totale', unit: '%', value: c => c.diffPercent,
                      help: 'Gain total divisé par le total investi.' },
    yearReturnEuro: { label: 'Retour en € sur l\u2019année en cours', short: 'Retour € {year}', unit: '€', value: c => c.yearReturnEuro, history: () => SP_hist(annualReturnEuro), projection: 'pace',
                      help: 'Gain de l\u2019année : valeur actuelle moins (valeur au 1er janvier + versements de l\u2019année).' },
    yearReturnPct:  { label: 'Retour en % sur l\u2019année en cours', short: 'Retour % {year}', unit: '%', value: c => c.yearReturnPct, history: () => SP_hist(annualReturnPercent),
                      help: 'Performance de l\u2019année, versements de l\u2019année inclus dans la base.' },
    beatSP500:      { label: 'Écart avec le S&P 500 cette année', short: 'Écart vs S&P 500', unit: 'pts', value: c => c.yearReturnPct - (Number(c.spyReturn) || 0),
                      history: () => ({ labels: years.slice(-annualReturnPercent.length), data: annualReturnPercent.map((v, i) => +(v - (annualMarketReturnPercent[i] || 0)).toFixed(2)) }),
                      help: 'Performance du portefeuille moins celle du S&P 500 depuis le 1er janvier, en points de %.' },
    dividendsYear:  { label: 'Dividendes nets reçus sur l\u2019année en cours', short: 'Dividendes nets {year}', unit: '€', value: c => c.dividendsYear, history: () => SP_hist(annualDividendReceived), projection: 'pace',
                      help: 'Dividendes réellement encaissés depuis le 1er janvier, après retenue à la source.' },
    dividendsTotal: { label: 'Dividendes nets reçus depuis le début', short: 'Dividendes cumulés', unit: '€', value: c => c.dividendsTotal,
                      history: () => { let s = 0; return { labels: years.slice(-annualDividendReceived.length), data: annualDividendReceived.map(v => +(s += v).toFixed(2)) }; },
                      help: 'Somme de tous les dividendes nets encaissés depuis l\u2019ouverture du portefeuille.' },
    annualDividend: { label: 'Dividendes bruts attendus sur 12 mois', short: 'Dividendes annuels', unit: '€', value: c => c.annualDividend,
                      help: 'Ce que les positions actuelles verseront sur un an, aux dividendes actuels.' },
    yieldWallet:    { label: 'Rendement du portefeuille', short: 'Rendement', unit: '%', value: c => c.yieldWallet,
                      help: 'Dividendes annuels attendus divisés par la valeur du portefeuille.' },
    totalInvested:  { label: 'Total investi depuis le début', short: 'Total investi', unit: '€', value: () => totalInvested, history: () => SP_hist(annualInvested),
                      help: 'Somme de tous les versements nets sur le compte.' },
    investedYear:   { label: 'Montant investi sur l\u2019année en cours', short: 'Investi en {year}', unit: '€', value: () => Number(SP_current.invested) || 0, projection: 'pace',
                      help: 'Versements effectués depuis le 1er janvier.' },
    cashPct:        { label: 'Part du portefeuille en cash', short: 'Part en cash', unit: '%', value: c => c.totalWallet ? CashOnHand / c.totalWallet * 100 : 0,
                      help: 'Cash disponible divisé par la valorisation totale.' },
    positions:      { label: 'Nombre de positions', short: 'Positions', unit: '', value: () => tickerOfShares.length,
                      help: 'Nombre d\u2019entreprises détenues actuellement.' }
};
window.SP_GOAL_METRICS = SP_GOAL_METRICS;

function SP_fmtGoal(v, unit, signed = false) {
    const n = Number(v) || 0;
    if (unit === '€') return (signed && n > 0 ? '+' : '') + fmtEUR(n).replace(',00 €', ' €');
    if (unit === '%') return fmtPct(n, signed);
    if (unit === 'pts') return (n > 0 ? '+' : '') + n.toLocaleString('fr-BE', { maximumFractionDigits: 2 }) + ' pts';
    return n.toLocaleString('fr-BE', { maximumFractionDigits: 2 });
}
function SP_goalTitle(m) { return m.short.replace('{year}', SP_current.year || years[years.length - 1]); }
let SP_goalCtx = null;

function SP_renderGoals(ctx) {
    SP_goalCtx = ctx;
    SP_getGoals().forEach((g, n) => {
        const m = SP_GOAL_METRICS[g.metric] || SP_GOAL_METRICS.walletValue;
        const v = Number(m.value(ctx)) || 0, target = Number(g.target) || 1;
        const pct = Math.max(0, v / target * 100);
        const set = (id, t) => { const e = document.getElementById(`goal-${n}-${id}`); if (e) e.textContent = t; };
        set('label', `${SP_goalTitle(m)} · objectif ${SP_fmtGoal(target, m.unit)}`);
        set('pct', fmtPct(pct));
        set('detail', `${SP_fmtGoal(v, m.unit)} sur ${SP_fmtGoal(target, m.unit)}`);
        const bar = document.getElementById(`goal-${n}-bar`);
        if (bar) { bar.max = target; animateProgressBar(bar, Math.max(0, Math.min(v, target)), target); }
    });
    document.querySelectorAll('.sp-goal').forEach(b => {
        if (b.dataset.bound) return;
        b.dataset.bound = '1';
        b.addEventListener('click', () => SP_openGoalDetail(Number(b.dataset.goal)));
    });
}

function SP_goalProjection(m, v, target) {
    const now = new Date();
    const day = Math.max(1, Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5));
    const daysInYear = new Date(now.getFullYear(), 11, 31).getDate() === 31 && (now.getFullYear() % 4 === 0) ? 366 : 365;
    if (m.projection === 'pace') {
        const end = v * daysInYear / day;
        const ok = end >= target;
        return `À ce rythme (jour ${day} sur ${daysInYear}), l'année se terminerait vers ${SP_fmtGoal(end, m.unit)} : objectif ${ok ? 'atteint ✅' : 'pas encore atteint'}.`
            + (ok ? '' : ` Il faudrait environ ${SP_fmtGoal((target - v) / Math.max(1, daysInYear - day) * 30, m.unit)} par mois d'ici fin décembre.`);
    }
    if (m.projection === 'compound' && v > 0 && target > v) {
        const past = annualReturnPercent.slice(0, -1).filter(Number.isFinite);
        const r = past.length ? past.reduce((a, b) => a + b, 0) / past.length / 100 : 0;
        if (r > 0) {
            const n = Math.log(target / v) / Math.log(1 + r);
            return `Au rendement moyen historique de ${fmtPct(r * 100)} par an, sans nouveaux versements, l'objectif serait atteint vers ${now.getFullYear() + Math.ceil(n)} (dans environ ${n.toLocaleString('fr-BE', { maximumFractionDigits: 1 })} ans).`;
        }
    }
    return null;
}

let SP_goalChart = null;
function SP_openGoalDetail(n) {
    if (!SP_goalCtx) return;
    const g = SP_getGoals()[n]; const m = SP_GOAL_METRICS[g.metric] || SP_GOAL_METRICS.walletValue;
    const v = Number(m.value(SP_goalCtx)) || 0, target = Number(g.target) || 1;
    const pct = Math.max(0, v / target * 100), left = target - v;
    document.getElementById('sp-goal-modal')?.remove();

    const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
    const overlay = mk('div', 'sp-goal-modal fixed inset-0 z-[60] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4');
    overlay.id = 'sp-goal-modal';
    overlay.setAttribute('role', 'dialog'); overlay.setAttribute('aria-modal', 'true');
    const card = mk('div', 'bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8');
    const head = mk('div', 'flex items-start justify-between gap-4 mb-6');
    const titles = mk('div');
    titles.append(mk('div', 'text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1', `Objectif ${n + 1}`), mk('h3', 'text-2xl font-heading font-extrabold text-slate-900', m.label));
    const close = mk('button', 'text-slate-400 hover:text-slate-700 text-2xl leading-none px-2', '×');
    close.type = 'button'; close.setAttribute('aria-label', 'Fermer');
    head.append(titles, close);

    const big = mk('div', 'grid grid-cols-3 gap-3 mb-5');
    [['Actuel', SP_fmtGoal(v, m.unit)], ['Objectif', SP_fmtGoal(target, m.unit)], ['Progression', fmtPct(pct)]].forEach(([k, val]) => {
        const b = mk('div', 'bg-slate-50 border border-slate-100 rounded-2xl p-4');
        b.append(mk('div', 'text-[10px] font-bold uppercase tracking-wider text-slate-400', k), mk('div', 'font-heading font-extrabold text-slate-900 text-lg md:text-xl tabular-nums mt-1', val));
        big.appendChild(b);
    });
    const track = mk('div', 'h-3 rounded-full bg-slate-100 overflow-hidden');
    const fill = mk('div', 'h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-700');
    fill.style.width = '0%'; track.appendChild(fill);
    requestAnimationFrame(() => requestAnimationFrame(() => fill.style.width = Math.min(100, pct) + '%'));

    const lines = mk('ul', 'mt-5 space-y-2 text-sm text-slate-600');
    const li = t => lines.appendChild(mk('li', 'flex gap-2', null)).append(mk('span', 'text-indigo-500', '•'), mk('span', '', t));
    li(left > 0 ? `Il reste ${SP_fmtGoal(left, m.unit)} pour atteindre l'objectif.` : `Objectif atteint 🎉 avec ${SP_fmtGoal(-left, m.unit)} d'avance.`);
    const proj = SP_goalProjection(m, v, target); if (proj) li(proj);
    li(m.help);

    card.append(head, big, track, lines);
    const hist = m.history ? m.history() : null;
    if (hist && hist.data.length > 1 && window.Chart) {
        card.appendChild(mk('div', 'text-xs font-bold uppercase tracking-wider text-slate-400 mt-7 mb-2', 'Historique par année'));
        const wrap = mk('div', 'relative h-56'); const cv = document.createElement('canvas'); wrap.appendChild(cv); card.appendChild(wrap);
        const dark = document.documentElement.classList.contains('dark');
        SP_goalChart = new Chart(cv, {
            data: { labels: hist.labels, datasets: [
                { type: 'bar', label: SP_goalTitle(m), data: hist.data, backgroundColor: hist.data.map((x, i) => i === hist.data.length - 1 ? '#6366f1' : (dark ? '#334155' : '#c7d2fe')), borderRadius: 6 },
                { type: 'line', label: 'Objectif', data: hist.labels.map(() => target), borderColor: '#f59e0b', borderDash: [6, 4], pointRadius: 0, borderWidth: 2 }
            ] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: true, labels: { boxWidth: 12, color: dark ? '#cbd5e1' : '#475569' } },
                tooltip: { callbacks: { label: c => `${c.dataset.label} : ${SP_fmtGoal(c.raw, m.unit)}` } } },
                scales: { x: { grid: { display: false }, ticks: { color: dark ? '#94a3b8' : '#64748b' } }, y: { ticks: { color: dark ? '#94a3b8' : '#64748b', callback: x => SP_fmtGoal(x, m.unit) }, grid: { color: dark ? 'rgba(148,163,184,.12)' : '#f1f5f9' } } } }
        });
    }
    overlay.appendChild(card);
    document.body.appendChild(overlay);
    const shut = () => { if (SP_goalChart) { SP_goalChart.destroy(); SP_goalChart = null; } overlay.remove(); document.removeEventListener('keydown', esc); };
    const esc = e => { if (e.key === 'Escape') shut(); };
    close.addEventListener('click', shut);
    overlay.addEventListener('click', e => { if (e.target === overlay) shut(); });
    document.addEventListener('keydown', esc);
    close.focus();
}

// Lancement : js/portfolio-data.js charge Firestore puis appelle SP_runPortfolio().
let SP_started = false;
window.SP_runPortfolio = function (data) {
    if (SP_started) return;
    SP_started = true;
    if (data) {
        try { applyPortfolioData(data); }
        catch (e) { console.error('Données Firestore invalides, valeurs par défaut utilisées :', e); }
    }
    window.SP_loader && window.SP_loader.step('Récupération des cours en direct…', 75);
    // L'écran de chargement disparaît quand tout est dessiné (ou en cas d'erreur, pour ne jamais bloquer la page)
    Promise.resolve()
        .then(main)
        .catch(e => console.error('Erreur pendant le calcul du portefeuille :', e))
        .finally(() => { window.SP_loader && window.SP_loader.done(); SP_showCacheNotice(); });
};
// Secours : si le module Firestore ne répond pas en 8 s, on affiche les valeurs par défaut.
// Uniquement pour un visiteur connecté : un visiteur anonyme est redirigé vers la connexion par js/auth-guard.js
setTimeout(() => { if (document.documentElement.classList.contains('sp-logged-in')) window.SP_runPortfolio(null); }, 8000);