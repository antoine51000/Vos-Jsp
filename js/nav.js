import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js".replace(
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js",
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"
);
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const MAIN_LINKS = [
  { label: 'Calendrier & Accueil', href: 'index.html', icon: '🎄' },
  { label: 'Actualites', href: 'actus.html', icon: '📰' },
  { label: 'Ressources', href: 'ressources.html', icon: '📁' },
  { label: 'Galerie', href: 'galerie.html', icon: '📸' },
  { label: 'Nos reseaux', href: 'reseaux.html', icon: '🌐' }
];

const COMMUNITY_LINKS = [
  { label: 'Forum', href: 'forum.html', icon: '💬' },
  { label: 'Proposer une idee', href: 'proposer.html', icon: '💡' },
  { label: 'Recrutement', href: 'recrutement.html', icon: '🚒' },
  { label: 'A propos', href: 'a-propos.html', icon: 'ℹ️' }
];

const MEMBER_LINKS = [
  { label: 'Mon profil', href: 'profil.html', icon: '👤', requiresAuth: true },
  { label: 'Contester', href: 'contester.html', icon: '⚖️' }
];

// Adapte ou ajoute tes pages admin ici si besoin
const ADMIN_LINKS = [
  { label: 'Panel Admin', href: 'admin.html', icon: '🛡️' },
  { label: 'Maintenance', href: 'maintenance.html', icon: '🛠️' }
];

function injectNavStyles() {
  if (document.getElementById('jsp-custom-nav-style')) return;
  const style = document.createElement('style');
  style.id = 'jsp-custom-nav-style';
  style.textContent = `
    .drawer {
      background:
        radial-gradient(circle at top right, rgba(251, 191, 36, 0.14), transparent 48%),
        linear-gradient(180deg, rgba(24, 12, 18, 0.97), rgba(11, 23, 17, 0.98)) !important;
      border-right: 1px solid rgba(251, 191, 36, 0.32) !important;
      backdrop-filter: blur(12px);
    }

    .drawer-label {
      margin-top: 1rem !important;
      margin-bottom: 0.4rem !important;
      padding: 0 0.45rem !important;
      font-size: 0.68rem !important;
      font-weight: 900 !important;
      letter-spacing: 0.1em !important;
      text-transform: uppercase !important;
      color: var(--gold-soft) !important;
      opacity: 0.85;
    }

    .drawer nav {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .jsp-nav-link {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      padding: 0.62rem 0.78rem;
      border-radius: 12px;
      color: var(--ink);
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 700;
      border: 1px solid transparent;
      transition: transform 0.14s ease, background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
    }

    .jsp-nav-link:hover {
      transform: translateX(3px);
      background: rgba(255, 255, 255, 0.06);
      border-color: rgba(251, 191, 36, 0.25);
      color: #fff;
    }

    .jsp-nav-link.is-active {
      background: linear-gradient(90deg, rgba(225, 29, 72, 0.34), rgba(251, 191, 36, 0.18));
      border-color: rgba(251, 191, 36, 0.65);
      color: var(--gold);
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
    }

    .jsp-nav-link.is-admin {
      background: rgba(251, 191, 36, 0.08);
      border-color: rgba(251, 191, 36, 0.25);
    }

    .jsp-nav-link.is-admin.is-active {
      background: linear-gradient(90deg, rgba(251, 191, 36, 0.28), rgba(225, 29, 72, 0.28));
      border-color: var(--gold);
    }

    .jsp-nav-icon {
      font-size: 1rem;
      width: 1.25rem;
      text-align: center;
      flex-shrink: 0;
    }

    .profile-widget {
      margin-top: auto;
      border: 1px solid rgba(251, 191, 36, 0.35) !important;
      background: rgba(10, 16, 13, 0.65) !important;
      border-radius: 14px !important;
    }
  `;
  document.head.appendChild(style);
}

function getCurrentPage() {
  const path = window.location.pathname.split('/').pop();
  return path && path.trim() !== '' ? path : 'index.html';
}

function isAdminRole(role) {
  const normalized = String(role || '').toLowerCase().trim();
  return ['admin', 'administrateur', 'superadmin', 'super-admin', 'fondateur', 'staff-admin'].includes(normalized);
}

function buildLinkItem(item, currentPage, extraClass = '') {
  const a = document.createElement('a');
  a.href = item.href;
  a.className = `jsp-nav-link ${extraClass}`.trim();
  if (currentPage === item.href) {
    a.classList.add('is-active');
    a.setAttribute('aria-current', 'page');
  }

  const iconSpan = document.createElement('span');
  iconSpan.className = 'jsp-nav-icon';
  iconSpan.textContent = item.icon || '•';

  const labelSpan = document.createElement('span');
  labelSpan.textContent = item.label;

  a.append(iconSpan, labelSpan);
  return a;
}

function renderDrawerNav({ isLoggedIn, isAdmin }) {
  const drawer = document.getElementById('drawer');
  if (!drawer) return;

  const currentPage = getCurrentPage();
  const existingNavs = drawer.querySelectorAll('nav');
  const existingLabels = drawer.querySelectorAll('.drawer-label');

  existingNavs.forEach((n) => n.remove());
  existingLabels.forEach((l) => l.remove());

  const anchorBefore =
    document.getElementById('drawer-profile-box') ||
    document.getElementById('drawer-auth-btn') ||
    null;

  const sections = [
    { title: 'Navigation', items: MAIN_LINKS, extraClass: '' },
    { title: 'Communaute', items: COMMUNITY_LINKS, extraClass: '' },
    {
      title: 'Espace Membre',
      items: MEMBER_LINKS.filter((l) => !l.requiresAuth || isLoggedIn),
      extraClass: ''
    }
  ];

  if (isAdmin) {
    sections.push({
      title: 'Administration',
      items: ADMIN_LINKS,
      extraClass: 'is-admin'
    });
  }

  sections.forEach((sec) => {
    if (!sec.items.length) return;

    const label = document.createElement('div');
    label.className = 'drawer-label';
    label.textContent = sec.title;

    const nav = document.createElement('nav');
    sec.items.forEach((item) => {
      nav.appendChild(buildLinkItem(item, currentPage, sec.extraClass));
    });

    drawer.insertBefore(label, anchorBefore);
    drawer.insertBefore(nav, anchorBefore);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeDrawer());
  });
}

function openDrawer() {
  const drawer = document.getElementById('drawer');
  const backdrop = document.getElementById('nav-backdrop');
  if (drawer) drawer.classList.add('is-open');
  if (backdrop) backdrop.classList.add('is-open');
}

function closeDrawer() {
  const drawer = document.getElementById('drawer');
  const backdrop = document.getElementById('nav-backdrop');
  if (drawer) drawer.classList.remove('is-open');
  if (backdrop) backdrop.classList.remove('is-open');
}

function initDrawerControls() {
  const openBtn = document.getElementById('menu-open');
  const closeBtn = document.getElementById('menu-close');
  const backdrop = document.getElementById('nav-backdrop');

  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
}

function updateUserUi(userData, isLoggedIn) {
  const topAuthBtn = document.getElementById('top-auth-btn');
  const drawerAuthBtn = document.getElementById('drawer-auth-btn');
  const drawerLogoutBtn = document.getElementById('drawer-logout-btn');
  const profileBox = document.getElementById('drawer-profile-box');
  const profileName = document.getElementById('drawer-profile-name');
  const profileRole = document.getElementById('drawer-profile-role');
  const profileAvatar = document.getElementById('drawer-profile-avatar');

  if (!isLoggedIn) {
    if (topAuthBtn) {
      topAuthBtn.textContent = 'Connexion';
      topAuthBtn.href = 'login.html';
    }
    if (drawerAuthBtn) {
      drawerAuthBtn.style.display = '';
      drawerAuthBtn.textContent = 'Connexion';
      drawerAuthBtn.href = 'login.html';
    }
    if (drawerLogoutBtn) drawerLogoutBtn.style.display = 'none';
    if (profileBox) profileBox.style.display = 'none';
    renderDrawerNav({ isLoggedIn: false, isAdmin: false });
    return;
  }

  const displayName =
    userData?.pseudo ||
    userData?.username ||
    userData?.displayName ||
    userData?.email?.split('@')[0] ||
    'Membre JSP';

  const role = userData?.role || 'membre';
  const admin = isAdminRole(role);

  if (topAuthBtn) {
    topAuthBtn.textContent = displayName;
    topAuthBtn.href = 'profil.html';
  }
  if (drawerAuthBtn) drawerAuthBtn.style.display = 'none';
  if (drawerLogoutBtn) drawerLogoutBtn.style.display = '';

  if (profileBox) {
    profileBox.style.display = 'flex';
    if (profileName) profileName.textContent = displayName;
    if (profileRole) profileRole.textContent = role;
    if (profileAvatar) {
      profileAvatar.textContent = displayName.slice(0, 2).toUpperCase();
    }
  }

  renderDrawerNav({ isLoggedIn: true, isAdmin: admin });
}

function initLogout() {
  const logoutBtn = document.getElementById('drawer-logout-btn');
  if (!logoutBtn) return;

  logoutBtn.addEventListener('click', async () => {
    try {
      await signOut(auth);
      localStorage.removeItem('jsp_user_cache');
      window.location.href = 'index.html';
    } catch (_) {}
  });
}

injectNavStyles();
initDrawerControls();
initLogout();

// Affichage immediat depuis le cache local si present
try {
  const cached = JSON.parse(localStorage.getItem('jsp_user_cache') || 'null');
  if (cached && cached.isLoggedIn) {
    updateUserUi(cached, true);
  } else {
    renderDrawerNav({ isLoggedIn: false, isAdmin: false });
  }
} catch (_) {
  renderDrawerNav({ isLoggedIn: false, isAdmin: false });
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    localStorage.removeItem('jsp_user_cache');
    updateUserUi(null, false);
    return;
  }

  let profile = {
    uid: user.uid,
    email: user.email || '',
    displayName: user.displayName || '',
    role: 'membre'
  };

  try {
    const snap = await getDoc(doc(db, 'users', user.uid));
    if (snap.exists()) {
      profile = { ...profile, ...snap.data() };
    }
  } catch (_) {}

  try {
    localStorage.setItem('jsp_user_cache', JSON.stringify({ ...profile, isLoggedIn: true }));
  } catch (_) {}

  updateUserUi(profile, true);
});
