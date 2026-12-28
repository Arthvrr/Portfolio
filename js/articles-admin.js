// js/articles-admin.js
// Articles ajoutés depuis le site (Firestore « articles » + image dans Firebase Storage « articles/ »).
// Tout le monde voit les articles ; seul le compte admin voit le bouton « Ajouter un article » et la corbeille.
// La vraie protection est dans les règles Firestore / Storage (écriture réservée à l'UID admin).

import { auth, db, storage, ref, uploadBytes, getDownloadURL, collection, getDocs, addDoc, onAuthStateChanged } from './firebase-config.js';
import { deleteDoc, doc } from 'https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js';
import { deleteObject } from 'https://www.gstatic.com/firebasejs/12.9.0/firebase-storage.js';

const ADMIN_UID = 'Kb06OilqAFbpB0gPWAWaWaDaWlf1';
const grid = document.getElementById('articlesGrid');
let isAdmin = false;
let loaded = [];

function el(tag, cls = '', text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
}
const safeUrl = u => /^https:\/\//i.test(u || '') ? u : '';
function frenchDate(iso) {
    const d = new Date(iso + 'T00:00:00');
    const s = d.toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' });
    return s.replace(/ (\p{L})/u, (m, c) => ' ' + c.toUpperCase()); // « 28 Décembre 2026 », comme les autres cartes
}

// Carte identique aux cartes écrites à la main dans articles.html
function articleCard(a) {
    const url = safeUrl(a.url);
    const card = el(url ? 'a' : 'div', 'article-card block group bg-white rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all duration-500 overflow-hidden flex flex-col transform hover:-translate-y-1 relative');
    if (url) { card.href = url; card.target = '_blank'; card.rel = 'noopener'; }
    card.dataset.title = a.title.toLowerCase();
    card.dataset.date = a.date;
    card.dataset.time = String(a.readingTime);

    const media = el('div', 'w-full aspect-[5/3] relative overflow-hidden bg-slate-100 border-b border-slate-100');
    const img = el('img', 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out');
    img.src = safeUrl(a.imageUrl);
    img.alt = a.title;
    img.loading = 'lazy';
    media.appendChild(img);
    if (/x\.com|twitter\.com/i.test(url)) {
        const badge = el('div', 'absolute top-4 right-4 bg-black/80 backdrop-blur-md text-white p-2 rounded-full');
        badge.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" class="w-4 h-4 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 5.964H5.078z"></path></svg>';
        media.appendChild(badge);
    }

    const body = el('div', 'p-6 md:p-8 flex flex-col flex-grow');
    const meta = el('div', 'flex items-center gap-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex-wrap');
    meta.append(el('span', 'text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100', `📅 ${frenchDate(a.date)}`),
                el('span', 'bg-slate-100 px-3 py-1.5 rounded-lg text-slate-500', `⏳ ${a.readingTime} min`));
    const foot = el('div', 'mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-indigo-600 font-bold text-sm');
    foot.append(el('span', '', url ? (/x\.com/i.test(url) ? 'Lire le thread complet' : "Lire l'article") : 'Bientôt disponible'),
                el('span', 'w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300', '→'));
    body.append(meta,
        el('h2', 'text-xl font-heading font-bold text-slate-900 group-hover:text-indigo-600 transition-colors duration-300 mb-3 leading-snug', a.title),
        el('p', 'text-slate-500 text-sm leading-relaxed line-clamp-3 mb-6 flex-grow', a.description),
        foot);
    card.append(media, body);

    if (isAdmin && a.id) {
        const del = el('button', 'absolute top-4 left-4 z-10 bg-white/90 text-red-600 font-bold text-xs px-3 py-1.5 rounded-full shadow hover:bg-red-600 hover:text-white transition', 'Supprimer');
        del.type = 'button';
        del.addEventListener('click', async e => {
            e.preventDefault(); e.stopPropagation();
            if (!confirm(`Supprimer l'article « ${a.title} » ?`)) return;
            try {
                await deleteDoc(doc(db, 'articles', a.id));
                if (a.imagePath) await deleteObject(ref(storage, a.imagePath)).catch(() => {});
                card.remove();
                window.SP_refreshArticles && window.SP_refreshArticles();
            } catch (err) { alert('Suppression impossible : ' + err.message); }
        });
        card.appendChild(del);
    }
    return card;
}

function renderAll() {
    grid.querySelectorAll('.article-card[data-dynamic]').forEach(c => c.remove());
    loaded.forEach(a => { const c = articleCard(a); c.dataset.dynamic = '1'; grid.appendChild(c); });
    window.SP_refreshArticles && window.SP_refreshArticles();
}

async function loadArticles() {
    try {
        const snap = await getDocs(collection(db, 'articles'));
        loaded = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        renderAll();
    } catch (e) {
        console.warn('Articles Firestore indisponibles :', e);
    }
}

// ---------------------------------------------------------------------------------
// Formulaire d'ajout (admin)
// ---------------------------------------------------------------------------------
// Réduit l'image (1600 px de large max) pour un chargement rapide de la page
async function compressImage(file) {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / bitmap.width);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise(r => canvas.toBlob(r, 'image/webp', 0.85));
    return blob && blob.type === 'image/webp' ? { blob, ext: 'webp' } : { blob: file, ext: (file.name.split('.').pop() || 'png').toLowerCase() };
}
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'article';

function field(label, input, hint) {
    const w = el('label', 'block space-y-1');
    w.append(el('span', 'text-sm font-semibold text-slate-700', label), input);
    if (hint) w.append(el('span', 'block text-xs text-slate-400', hint));
    return w;
}
function inputEl(type, placeholder = '') {
    const i = el(type === 'textarea' ? 'textarea' : 'input', 'w-full border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500');
    if (type !== 'textarea') i.type = type;
    if (placeholder) i.placeholder = placeholder;
    return i;
}

function setupAdmin() {
    const slot = document.getElementById('add-article-slot');
    if (!slot || slot.childElementCount) return;
    const openBtn = el('button', 'w-full md:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-indigo-500 transition', '+ Ajouter un article');
    openBtn.type = 'button';
    slot.appendChild(openBtn);

    const overlay = el('div', 'fixed inset-0 z-[60] bg-slate-900/60 hidden overflow-y-auto p-4');
    const panel = el('form', 'max-w-xl mx-auto bg-white rounded-2xl p-6 space-y-4 my-10 shadow-2xl');
    overlay.appendChild(panel);
    document.body.appendChild(overlay);

    const title = inputEl('text', 'Wrapped des marchés : que retenir de 2026 ?');
    const desc = inputEl('textarea', 'Une ou deux phrases qui donnent envie de lire.');
    desc.rows = 3;
    const date = inputEl('date'); date.value = new Date().toISOString().slice(0, 10);
    const time = inputEl('number', '10'); time.min = '1'; time.max = '120';
    const url = inputEl('url', 'https://x.com/StocksPickeur/article/…');
    const image = inputEl('file'); image.accept = 'image/png,image/jpeg,image/webp';
    const preview = el('img', 'hidden w-full aspect-[5/3] object-cover rounded-xl border border-slate-200');
    image.addEventListener('change', () => {
        const f = image.files[0];
        if (f) { preview.src = URL.createObjectURL(f); preview.classList.remove('hidden'); }
    });
    const status = el('p', 'text-sm');
    const save = el('button', 'bg-emerald-600 text-white font-bold px-5 py-2.5 rounded-xl hover:bg-emerald-500', 'Publier l\'article');
    save.type = 'submit';
    const cancel = el('button', 'bg-slate-100 text-slate-700 font-bold px-5 py-2.5 rounded-xl hover:bg-slate-200', 'Annuler');
    cancel.type = 'button';
    const actions = el('div', 'flex items-center gap-3 pt-2');
    actions.append(save, cancel, status);

    panel.append(
        el('h2', 'text-2xl font-bold text-slate-900', 'Ajouter un article'),
        field('Titre', title),
        field('Mini description', desc),
        el('div', 'grid grid-cols-2 gap-3'),
        field('Lien de l\'article', url, 'Facultatif. Sans lien, la carte s\'affiche sans être cliquable.'),
        field('Image (format 5:3 conseillé)', image, 'PNG, JPG ou WebP. Elle est réduite automatiquement à 1 600 px de large.'),
        preview, actions);
    panel.children[3].append(field('Date', date), field('Temps de lecture (min)', time));

    openBtn.addEventListener('click', () => overlay.classList.remove('hidden'));
    cancel.addEventListener('click', () => overlay.classList.add('hidden'));

    panel.addEventListener('submit', async e => {
        e.preventDefault();
        status.className = 'text-sm text-slate-600';
        try {
            const t = title.value.trim(), d = desc.value.trim(), f = image.files[0];
            const minutes = Number(time.value);
            if (!t) throw new Error('Indique un titre.');
            if (!d) throw new Error('Indique une mini description.');
            if (!/^\d{4}-\d{2}-\d{2}$/.test(date.value)) throw new Error('Indique une date.');
            if (!Number.isFinite(minutes) || minutes <= 0) throw new Error('Indique le temps de lecture en minutes.');
            if (url.value.trim() && !safeUrl(url.value.trim())) throw new Error('Le lien doit commencer par https://');
            if (!f) throw new Error('Choisis une image.');
            save.disabled = true;
            status.textContent = 'Envoi de l\'image…';
            const { blob, ext } = await compressImage(f);
            const path = `articles/${date.value}-${slug(t)}-${Date.now().toString(36)}.${ext}`;
            await uploadBytes(ref(storage, path), blob, { contentType: blob.type || f.type, cacheControl: 'public,max-age=31536000' });
            const imageUrl = await getDownloadURL(ref(storage, path));
            status.textContent = 'Enregistrement…';
            const article = { title: t, description: d, date: date.value, readingTime: minutes, url: url.value.trim(), imageUrl, imagePath: path, createdAt: new Date().toISOString() };
            const res = await addDoc(collection(db, 'articles'), article);
            loaded.push({ id: res.id, ...article });
            renderAll();
            status.className = 'text-sm text-emerald-600 font-semibold';
            status.textContent = '✅ Article publié !';
            panel.reset(); date.value = new Date().toISOString().slice(0, 10); preview.classList.add('hidden');
            setTimeout(() => overlay.classList.add('hidden'), 900);
        } catch (err) {
            console.error(err);
            status.className = 'text-sm text-red-600 font-semibold';
            status.textContent = '❌ ' + (err.code === 'storage/unauthorized' || err.code === 'permission-denied'
                ? 'Accès refusé : ajoute les règles « articles » dans Firebase (voir le message de Claude).' : err.message);
        } finally {
            save.disabled = false;
        }
    });
}

loadArticles();
onAuthStateChanged(auth, user => {
    const admin = !!user && user.uid === ADMIN_UID;
    if (admin === isAdmin) return;
    isAdmin = admin;
    if (isAdmin) { setupAdmin(); renderAll(); }
});
