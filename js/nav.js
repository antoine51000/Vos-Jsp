import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const NAV_SECTIONS = {
  main: [
    { label: 'Calendrier & Accueil', href: 'index.html', icon: '🎄' },
    { label: 'Actualites', href: 'actus.html', icon: '📰' },
    { label: 'Ressources', href: 'ressources.html', icon: '📁' },
    { label: 'Galerie', href: 'galerie.html', icon: '📸' },
    { label: 'Nos reseaux', href: 'reseaux.html', icon: '🌐' }
  ],
  community: [
    { label: 'Forum', href: 'forum.html', icon: '💬' },
    { label: 'Proposer une idee', href: 'proposer.html', icon: '💡' },
    { label: 'Recrutement', href: 'recrutement.html', icon: '🚒' },
    { label: 'A propos', href: 'a-propos.html', icon: 'ℹ️' }
  ],
  member: [
    { label: 'Mon profil', href: 'profil.html', icon: '👤', requiresAuth: true },
    { label: 'Contester', href: 'contester.html', icon: '⚖️' }
  ],
  admin: [
    { label: 'Tableau de bord Admin', href: 'admin.html', icon: '🛡️' },
    { label: 'Gestion Maintenance', href: 'maintenance.html', icon: '🛠️' },
    { label: 'Moderation & Candidatures', href: 'admin-moderation.html', icon: '📋' }
  ]
};

const ADMIN_ROLES = new Set([
  'admin',
  'administrateur',
  'superadmin',
  'super-admin',
  'super_admin',
  'fondateur',
  'co-fondateur',
  'staff-admin',
  'staff_admin'
]);

const CACHE_KEY = 'jsp_france_nav_profile_v1';

function injectNavStyles() {
  if (document.getElementById('jsp-nav-v2-styles')) return;

  const style = document.createElement('style');
  style.id = 'jsp-nav-v2-styles';
  style.textContent = `
    .drawer {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      background:
        radial-gradient(circle at 85% 8%, rgba(251, 191, 36, 0.16), transparent 45%),
        radial-gradient(circle at 15% 92%, rgba(225, 29, 72, 0.14), transparent 50%),
        linear-gradient(180deg, rgba(22, 11, 17, 0.97), rgba(10, 22, 16, 0.98)) !important;
      border-right: 1px solid rgba(251, 191, 36, 0.35) !important;
      box-shadow: 16px 0 42px rgba(0, 0, 0, 0.55) !important;
      backdrop-filter: blur(12px);
    }

    .drawer-header {
      padding-bottom: 0.75rem;
      margin-bottom: 0.35rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .drawer-label {
      margin-top: 0.85rem !important;
      margin-bottom: 0.35rem !important;
      padding: 0 0.55rem !important;
      font-size: 0.68rem !important;
      font-weight: 900 !important;
      letter-spacing: 0.1em !important;
      text-transform: uppercase !important;
      color: var(--gold-soft) !important;
      opacity: 0.88;
    }

    .drawer-label.is-admin-label {
      color: var(--gold) !important;
      opacity: 1;
    }

    .drawer nav {
      display: flex;
      flex-direction: column;
      gap: 0.24rem;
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
      border-color: rgba(251, 191, 36, 0.28);
      color: #fff;
    }

    .jsp-nav-link.is-active {
      background: linear-gradient(90deg, rgba(225, 29, 72, 0.36), rgba(251, 191, 36, 0.18));
      border-color: rgba(251, 191, 36, 0.72);
      color: var(--gold);
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
    }

    .jsp-nav-link.is-admin {
      background: rgba(251, 191, 36, 0.08);
      border-color: rgba(251, 191, 36, 0.26);
    }

    .jsp-nav-link.is-admin:hover {
      background: rgba(251, 191, 36, 0.15);
      border-color: rgba(251, 191, 36, 0.55);
    }

    .jsp-nav-link.is-admin.is-active {
      background: linear-gradient(90deg, rgba(251, 191, 36, 0.28), rgba(225, 29, 72, 0.26));
      border-color: var(--gold);
      color: var(--gold);
    }

    .jsp-nav-icon {
      font-size: 1rem;
      width: 1.25rem;
      text-align: center;
      flex-shrink: 0;
    }

    .profile-widget {
      margin-top: 0.9rem;
      padding: 0.7rem 0.78rem !important;
      border-radius: 14px !important;
      border: 1px solid rgba(251, 191, 36, 0.36) !important;
      background: rgba(10, 16, 13, 0.72) !important;
    }
  `;

  document.head.appendChild(style);
}

function getCurrentPage() {
  const raw = window.location.pathname.split('/').pop();
  if (!raw || raw.trim() === '') return 'index.html';
  return raw.split('?')[0].split('#')[0];
}

function normalizeRole(profile) {
  if (!profile) return 'membre';
  const candidates = [profile.role, profile.rang, profile.grade, profile.userRole];
  for (const val of candidates) {
    if (typeof val === 'string' && val.trim() !== '') {
      return val.trim();
    }
  }
  return 'membre';
}

function hasAdminAccess(profile) {
  if (!profile) return false;
  if (profile.isAdmin === true || profile.admin === true || profile.superadmin === true) {
    return true;
  }
  const roleKey = normalizeRole(profile).toLowerCase();
  return ADMIN_ROLES.has(roleKey);
}

function createNavAnchor(item, currentPage, isAdminSection = false) {
  const link = document.createElement('a');
  link.href = item.href;
  link.className = isAdminSection ? 'jsp-nav-link is-admin' : 'jsp-nav-link';

  if (currentPage === item.href) {
    link.classList.add('is-active');
    link.setAttribute('aria-current', 'page');
  }

  const iconEl = document.createElement('span');
  iconEl.className = 'jsp-nav-icon';
  iconEl.setAttribute('aria-hidden', 'true');
  iconEl.textContent = item.icon || '•';

  const textEl = document.createElement('span');
  textEl.textContent = item.label;

  link.append(iconEl, textEl);
  return link;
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

function renderNavigation({ isLoggedIn, isAdmin }) {
  const drawer = document.getElementById('drawer');
  if (!drawer) return;

  const currentPage = getCurrentPage();

  drawer.querySelectorAll('nav').forEach((el) => el.remove());
  drawer.querySelectorAll('.drawer-label').forEach((el) => el.remove());

  const insertBeforeTarget =
    document.getElementById('drawer-profile-box') ||
    document.getElementById('drawer-auth-btn') ||
    null;

  const groups = [
    {
      title: 'Navigation',
      items: NAV_SECTIONS.main,
      adminGroup: false
    },
    {
      title: 'Communaute',
      items: NAV_SECTIONS.community,
      adminGroup: false
    },
    {
      title: 'Espace Membre',
      items: NAV_SECTIONS.member.filter((entry) => !entry.requiresAuth || isLoggedIn),
      adminGroup: false
    }
  ];

  if (isAdmin) {
    groups.push({
      title: 'Administration',
      items: NAV_SECTIONS.admin,
      adminGroup: true
    });
  }

  for (const group of groups) {
    if (!group.items.length) continue;

    const labelEl = document.createElement('div');
    labelEl.className = group.adminGroup ? 'drawer-label is-admin-label' : 'drawer-label';
    labelEl.textContent = group.title;

    const navEl = document.createElement('nav');
    for (const item of group.items) {
      navEl.appendChild(createNavAnchor(item, currentPage, group.adminGroup));
    }

    drawer.insertBefore(labelEl, insertBeforeTarget);
    drawer.insertBefore(navEl, insertBeforeTarget);
  }

  drawer.querySelectorAll('a').forEach((anchor) => {
    anchor.addEventListener('click', closeDrawer);
  });
}

function syncSessionUi(profile, isLoggedIn) {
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
    if (drawerLogoutBtn) {
      drawerLogoutBtn.style.display = 'none';
    }
    if (profileBox) {
      profileBox.style.display = 'none';
    }

    renderNavigation({ isLoggedIn: false, isAdmin: false });
    return;
  }

  const pseudo =
    profile?.pseudo ||
    profile?.username ||
    profile?.displayName ||
    profile?.email?.split('@')[0] ||
    'Membre JSP';

  const roleLabel = normalizeRole(profile);
  const adminAccess = hasAdminAccess(profile);

  if (topAuthBtn) {
    topAuthBtn.textContent = pseudo;
    topAuthBtn.href = 'profil.html';
  }

  if (drawerAuthBtn) {
    drawerAuthBtn.style.display = 'none';
  }

  if (drawerLogoutBtn) {
    drawerLogoutBtn.style.display = '';
  }

  if (profileBox) {
    profileBox.style.display = 'flex';
    if (profileName) profileName.textContent = pseudo;
    if (profileRole) profileRole.textContent = adminAccess ? `${roleLabel} • Admin` : roleLabel;
    if (profileAvatar) {
      profileAvatar.textContent = pseudo.slice(0, 2).toUpperCase();
    }
  }

  renderNavigation({ isLoggedIn: true, isAdmin: adminAccess });
}

function bindEvents() {
  const openBtn = document.getElementById('menu-open');
  const closeBtn = document.getElementById('menu-close');
  const backdrop = document.getElementById('nav-backdrop');
  const logoutBtn = document.getElementById('drawer-logout-btn');

  if (openBtn) {
    openBtn.addEventListener('click', openDrawer);
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', closeDrawer);
  }
  if (backdrop) {
    backdrop.addEventListener('click', closeDrawer);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDrawer();
    }
  });

  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      try {
        await signOut(auth);
      } catch (_) {}
      try {
        localStorage.removeItem(CACHE_KEY);
      } catch (_) {}
      window.location.href = 'index.html';
    });
  }
}

injectNavStyles();
bindEvents();

// Rendu instantane depuis le cache local avant la reponse Auth/Firestore
try {
  const rawCache = localStorage.getItem(CACHE_KEY);
  const cached = rawCache ? JSON.parse(rawCache) : null;
  if (cached && cached.isLoggedIn) {
    syncSessionUi(cached, true);
  } else {
    syncSessionUi(null, false);
  }
} catch (_) {
  syncSessionUi(null, false);
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    try {
      localStorage.removeItem(CACHE_KEY);
    } catch (_) {}
    syncSessionUi(null, false);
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
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ...profile, isLoggedIn: true }));
  } catch (_) {}

  syncSessionUi(profile, true);
});
