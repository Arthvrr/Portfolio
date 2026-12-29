// js/home-articles.js
// Section « Mes dernières analyses » de l'accueil : les 3 articles les plus récents,
// lus dans articles.html (cartes écrites à la main) + Firestore (articles ajoutés avec le bouton admin).
// Rien à mettre à jour ici : publier un article sur articles.html suffit.

import { db, collection, getDocs } from './firebase-config.js';

const section = document.getElementById('home-articles');
const grid = document.getElementById('home-articles-grid');

const FR = d => {
    const s = new Date(d + 'T00:00:00').toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' });
    return s;
};
const safe = u => (/^(https:\/\/|\.\/|media\/)/i.test(u || '') ? u : '');

async function fromPage() {
    try {
        const html = await (await fetch('articles.html', { cache: 'no-cache' })).text();
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return [...doc.querySelectorAll('.article-card')].map(c => ({
            title: c.querySelector('h2')?.textContent.trim() || '',
            description: c.querySelector('p')?.textContent.trim() || '',
            date: c.dataset.date || '',
            readingTime: c.dataset.time || '',
            url: c.getAttribute('href') || 'articles.html',
            imageUrl: c.querySelector('img')?.getAttribute('src') || ''
        }));
    } catch (e) { return []; }
}
async function fromFirestore() {
    try {
        const snap = await getDocs(collection(db, 'articles'));
        return snap.docs.map(d => d.data());
    } catch (e) { return []; }
}

function card(a) {
    const link = document.createElement('a');
    const url = safe(a.url) || 'articles.html';
    link.href = url;
    if (/^https:/.test(url)) { link.target = '_blank'; link.rel = 'noopener'; }
    link.className = 'group bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-indigo-200 transition duration-300 flex flex-col';
    const media = document.createElement('div');
    media.className = 'aspect-[5/3] bg-slate-100 overflow-hidden';
    const img = document.createElement('img');
    img.src = safe(a.imageUrl); img.alt = ''; img.loading = 'lazy';
    img.className = 'w-full h-full object-cover group-hover:scale-105 transition duration-700';
    media.appendChild(img);
    const body = document.createElement('div');
    body.className = 'p-6 flex flex-col flex-grow';
    const meta = document.createElement('div');
    meta.className = 'text-xs font-bold uppercase tracking-wider text-slate-400 mb-3';
    meta.textContent = [a.date ? FR(a.date) : '', a.readingTime ? `${a.readingTime} min de lecture` : ''].filter(Boolean).join(' · ');
    const h = document.createElement('h3');
    h.className = 'font-heading font-bold text-lg text-slate-900 group-hover:text-indigo-600 transition leading-snug mb-2';
    h.textContent = a.title;
    const p = document.createElement('p');
    p.className = 'text-sm text-slate-500 leading-relaxed line-clamp-3';
    p.textContent = a.description;
    body.append(meta, h, p);
    link.append(media, body);
    return link;
}

const all = [...await fromPage(), ...await fromFirestore()]
    .filter(a => a.title && /^\d{4}-\d{2}-\d{2}$/.test(a.date))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
if (all.length) {
    all.forEach(a => grid.appendChild(card(a)));
    section.classList.remove('hidden');
}
