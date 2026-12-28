// js/home-stats.js
// Chiffres de la page d'accueil, lus dans Firestore (document public/home).
// Ce document est mis à jour automatiquement à chaque enregistrement du panneau « Modifier le portefeuille ».
// Si la lecture échoue, les valeurs écrites dans index.html restent affichées.

import { db, doc, getDoc } from './firebase-config.js';

const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };

try {
    const snap = await getDoc(doc(db, 'public', 'home'));
    if (snap.exists()) {
        const d = snap.data();
        if (Number.isFinite(d.lastYearPerf)) {
            const v = Number(d.lastYearPerf);
            set('home-perf-year', (v > 0 ? '+' : '') + v.toLocaleString('fr-BE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%');
            const el = document.getElementById('home-perf-year');
            if (el) {
                el.classList.toggle('text-emerald-600', v >= 0);
                el.classList.toggle('text-red-500', v < 0);
            }
            if (d.lastYear) set('home-perf-label', `Performance ${d.lastYear}`);
        }
        if (Number.isFinite(d.experienceYears)) set('home-years-count', `${d.experienceYears} ${d.experienceYears > 1 ? 'Ans' : 'An'}`);
        if (Number.isFinite(d.linesCount)) set('home-lines-count', String(d.linesCount));
        if (Number.isFinite(d.qualityCriteria)) set('home-criteria-count', String(d.qualityCriteria));
    }
} catch (e) {
    console.warn('Chiffres de l\'accueil : valeurs par défaut utilisées.', e);
}
