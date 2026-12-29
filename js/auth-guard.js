
// --- GESTION DE L'AFFICHAGE ---
const style = document.createElement('style');
style.innerHTML = `body.auth-loading { visibility: hidden; opacity: 0; } body.auth-loaded { visibility: visible; opacity: 1; transition: opacity 0.5s ease-in; }`;
document.head.appendChild(style);
// Seules les pages protégées sont masquées pendant la vérification : les pages publiques s'affichent tout de suite
// (meilleur temps de chargement, et Google voit le contenu).
// GitHub Pages sert aussi les pages sans « .html » (/portfolio) et avec « / » final : on normalise le nom de page
const SP_PATH = window.location.pathname;
const SP_PAGE = SP_PATH.replace(/\/+$/, '').replace(/\.html$/i, '').split('/').pop().toLowerCase();
const SP_MEMBER_PAGE = SP_PAGE === 'portfolio' || SP_PAGE === 'account';
const SP_GATED = SP_PATH.includes('formation') || SP_MEMBER_PAGE;
// Si la page a son propre écran de chargement (portfolio.html), on le laisse visible et on masque seulement le reste
const SP_HAS_LOADER = !!document.getElementById('sp-page-loader');
if (SP_GATED) document.body.classList.add(SP_HAS_LOADER ? 'auth-loading-soft' : 'auth-loading');

import { auth, db, doc, getDoc, collection, query, where, getDocs, onAuthStateChanged, storage, ref, getDownloadURL } from './firebase-config.js';

onAuthStateChanged(auth, async (user) => {
    // Indice lu par js/layout.js pour cacher les appels « Créer un compte » aux membres connectés
    try { user ? localStorage.setItem('sp-logged-in', '1') : localStorage.removeItem('sp-logged-in'); } catch (e) {}
    document.documentElement.classList.toggle('sp-logged-in', !!user);
    const loginBtn = document.getElementById('header-auth-btn');
    const currentPath = window.location.pathname;
    
    // 1. Définition des niveaux d'accès
    // Pages Premium (Nécessite compte + paiement ou compte premium: true)
    const isPremiumPage = currentPath.includes('formation');
    
    // Pages Membre Gratuit (Nécessite uniquement un compte)
    const isAuthRequiredPage = SP_MEMBER_PAGE;

    if (user) {
        // Mise à jour visuelle des boutons (PC et Mobile)
        if (loginBtn) updateButtonToLoggedState(loginBtn, user);

        try {

            // A. Vérification du Paiement Unique (Le dossier 'payments' créé par Stripe)
            const paymentsRef = collection(db, "users", user.uid, "payments");
            const qPayment = query(paymentsRef, where("status", "==", "succeeded"));
            const paymentSnapshot = await getDocs(qPayment);
            const hasPaid = !paymentSnapshot.empty;

            // B. Vérification Manuelle (Le champ 'premium: true' dans Firestore)
            let hasManualAccess = false;
            if (!hasPaid) {
                const userDocRef = doc(db, "users", user.uid);
                const userSnap = await getDoc(userDocRef);
                hasManualAccess = userSnap.exists() && userSnap.data().premium === true;
            }

            const canAccess = hasPaid || hasManualAccess;

            // Acheteur Stripe pas encore marqué premium : le backend pose premium:true
            // (nécessaire pour les vidéos, dont la règle Storage lit ce champ). Sans bloquer la page.
            if (hasPaid) syncPremiumOnce(user);

            // Redirection si l'utilisateur connecté n'a pas l'accès et tente d'entrer dans la formation
            if (isPremiumPage && !canAccess) {
                redirectToPricing();
                return;
            }
            
            // Si c'est le portfolio, account.html, ou s'il a l'accès à la formation, on affiche
            revealPage();
            
            loadSecureVideo();

        } catch (error) {
            console.error("Erreur sécurité:", error);
            // En cas d'erreur de base de données, on sécurise en redirigeant
            if (isPremiumPage) redirectToPricing(); 
            else if (isAuthRequiredPage) redirectToLogin(); 
            else revealPage();
        }
    } else {
        // Logique pour les utilisateurs NON CONNECTÉS
        if (isPremiumPage) {
            // ✅ NOUVEAU : Redirige vers le tunnel de vente s'il clique sur la formation sans être connecté
            redirectToPricing();
        } else if (isAuthRequiredPage) {
            // S'il veut voir le portfolio ou un compte sans être connecté, on lui demande de s'inscrire
            redirectToLogin();
        } else {
            // Sur les pages publiques (index, pricing, about, etc.), on montre le bouton Login et on affiche la page
            if (loginBtn) loginBtn.classList.remove('invisible');
            revealPage();
        }
    }
});

// --- FONCTIONS UTILITAIRES ---
function revealPage() { 
    document.body.classList.remove('auth-loading'); 
    // Avec un écran de chargement, la page n'apparaît qu'une fois les données calculées (SP_loader.done)
    if (window.SP_loader) { window.SP_loader.step('Chargement de vos données…', 30); window.SP_loader.authReady(); }
    document.body.classList.add('auth-loaded'); 
}

function redirectToPricing() { 
    const isInSubFolder = window.location.pathname.includes('/formation/');
    window.location.replace(isInSubFolder ? "../pricing.html" : "pricing.html"); 
}

function redirectToLogin() { 
    const isInSubFolder = window.location.pathname.includes('/formation/');
    window.location.replace(isInSubFolder ? "../login.html" : "login.html"); 
}

function updateButtonToLoggedState(btn, user) {
    const pseudo = user.displayName ? user.displayName : user.email.split('@')[0];
    const isInSubFolder = window.location.pathname.includes('/formation/');
    const accountLink = isInSubFolder ? "../account.html" : "account.html";

    // 1. Mise à jour du texte de bienvenue (si présent sur la page)
    const welcomeText = document.getElementById('welcome-username');
    if (welcomeText) {
        welcomeText.innerText = pseudo;
    }
    
    // 2. Mise à jour du bouton PC
    btn.innerHTML = `<div class="flex items-center gap-2 group">
        <div class="bg-emerald-700/50 p-1.5 rounded-full group-hover:bg-emerald-600 transition">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        </div>
        <span class="font-bold text-sm text-white" data-pseudo></span>
    </div>`;
    
    // Le pseudo est inséré en texte brut (pas en HTML) pour éviter toute injection.
    btn.querySelector('[data-pseudo]').textContent = pseudo;
    btn.href = accountLink;
    btn.classList.remove('bg-slate-900', 'bg-slate-800', 'invisible');
    btn.classList.add('px-4', 'py-2', 'bg-slate-900', 'rounded-full', 'hover:bg-slate-800', 'transition-all', 'border', 'border-slate-700'); 
    
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);

    // 3. NOUVEAU : Mise à jour du bouton Mobile (Menu Hamburger)
    const mobileNavUsername = document.getElementById('mobile-nav-username');
    const mobileAuthBtn = document.getElementById('mobile-auth-btn');
    
    if (mobileNavUsername) {
        // Remplace "Connexion Espace Membre" par le nom de l'utilisateur
        mobileNavUsername.textContent = pseudo; 
    }
    if (mobileAuthBtn) {
        // Redirige vers account.html au lieu de login.html
        mobileAuthBtn.href = accountLink; 
    }
}

const nomChapitre = window.location.pathname.split('/').pop();
// On accepte les formats : "1.4.html", "1.test.html", et "1.cheatsheet.html"
if (/^\d+\.(\d+|test|cheatsheet)\.html$/.test(nomChapitre)) {
    localStorage.setItem('SP_lastChapter', nomChapitre);
}

// --- CHARGEMENT SÉCURISÉ DE LA VIDÉO DEPUIS FIREBASE STORAGE ---
async function loadSecureVideo() {
    const videoSource = document.getElementById('video-source');
    const videoElement = document.getElementById('course-video');
    
    if (videoSource && videoElement) {
        // Le nom de la vidéo est stocké dans l'attribut data du HTML par notre script Python (ex: "6.16.mp4")
        const videoName = videoSource.getAttribute('data-video-name'); 
        
        try {
            // Pointe vers le fichier dans le dossier 'videos' de Firebase Storage
            const videoRef = ref(storage, `videos/${videoName}`);
            
            // Récupère l'URL de téléchargement sécurisée
            const url = await getDownloadURL(videoRef);
            
            // Injecte l'URL dans la balise HTML et charge la vidéo
            videoSource.src = url;
            videoElement.load(); 
        } catch (error) {
            console.error("❌ Erreur de chargement de la vidéo :", error);
            // Si la vidéo ne charge pas (pas connectée, ou supprimée), on peut cacher le lecteur
            // videoElement.parentElement.style.display = 'none'; 
        }
    }
}

// --- SYNCHRONISATION PREMIUM (une fois par navigateur) ---
async function syncPremiumOnce(user) {
    const flag = `SP_premiumSynced_${user.uid}`;
    try { if (localStorage.getItem(flag)) return; } catch (e) {}
    try {
        const userSnap = await getDoc(doc(db, "users", user.uid));
        if (userSnap.exists() && userSnap.data().premium === true) {
            try { localStorage.setItem(flag, '1'); } catch (e) {}
            return;
        }
        const token = await user.getIdToken();
        const res = await fetch('https://stockspickeur-api.onrender.com/api/sync-premium', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok && (await res.json()).premium) {
            try { localStorage.setItem(flag, '1'); } catch (e) {}
        }
    } catch (error) {
        console.error('Synchronisation premium impossible :', error);
    }
}
