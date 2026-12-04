import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const SVG_ICONS = {
  home: `<svg viewBox="0 0 24 24" fill="none"><defs><linearGradient id="jspGradGold" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fde68a"/><stop offset="55%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#f43f5e"/></linearGradient></defs><path d="M3 10.8 12 3l9 7.8" stroke="url(#jspGradGold)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 9.8V19.5A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5V9.8" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 21v-5.5a2 2 0 0 1 4 0V21" stroke="url(#jspGradGold)" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="10.5" r="1.4" fill="url(#jspGradGold)"/></svg>`,
  news: `<svg viewBox="0 0 24 24" fill="none"><defs><linearGradient id="jspGradNews" x1="2" y1="3" x2="22" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#fb7185"/></linearGradient></defs><rect x="3.5" y="4" width="15" height="16" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M18.5 8h1a1.5 1.5 0 0 1 1.5 1.5v8A2.5 2.5 0 0 1 18.5 20" stroke="url(#jspGradNews)" stroke-width="2" stroke-linecap="round"/><path d="M7 8.5h8" stroke="url(#jspGradNews)" stroke-width="2.1" stroke-linecap="round"/><path d="M7 12.5h8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M7 16.5h5" stroke="url(#jspGradNews)" stroke-width="2" stroke-linecap="round"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" fill="none"><defs><linearGradient id="jspGradFolder" x1="2" y1="5" x2="22" y2="19" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fde047"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs><path d="M2.8 7.5A2.2 2.2 0 0 1 5 5.3h4.2l2 2.2H19a2.2 2.2 0 0 1 2.2 2.2v7.6A2.2 2.2 0 0 1 19 19.5H5a2.2 2.2 0 0 1-2.2-2.2V7.5Z" fill="url(#jspGradFolder)" fill-opacity="0.16" stroke="url(#jspGradFolder)" stroke-width="2" stroke-linejoin="round"/><path d="M8 13.5h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12 10.5v6" stroke="url(#jspGradFolder)" stroke-width="2" stroke-linecap="round"/></svg>`,
  gallery: `<svg viewBox="0 0 24 24" fill="none"><defs><linearGradient id="jspGradGal" x1="3" y1="4" x2="21" y2="20" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fde68a"/><stop offset="50%" stop-color="#fb7185"/><stop offset="100%" stop-color="#34d399"/></linearGradient></defs><rect x="3" y="4" width="18" height="16" rx="2.6" stroke="url(#jspGradGal)" stroke-width="2"/><circle cx="8.8" cy="9.4" r="1.7" fill="url(#jspGradGal)"/><path d="m20.5 15.2-4.8-4.8-6.4 6.4-2.8-2.6-3 3.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  forum: `<svg viewBox="0 0 24 24" fill="none"><defs><linearGradient id="jspGradForum" x1="2" y1="3" x2="22" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fde047"/><stop offset="100%" stop-color="#f43f5e"/></linearGradient></defs><path d="M20.5 14.2a2.2 2.2 0 0 1-2.2 2.2H8.4L3.8 20V6.2A2.2 2.2 0 0 1 6 4h12.3a2.2 2.2 0 0 1 2.2 2.2v8Z" fill="url(#jspGradForum)" fill-opacity="0.14" stroke="url(#jspGradForum)" stroke-width="2" stroke-linejoin="round"/><circle cx="8.5" cy="10.2" r="1.15" fill="currentColor"/><circle cx="12.2" cy="10.2" r="1.15" fill="url(#jspGradForum)"/><circle cx="15.9" cy="10.2" r="1.15" fill="currentColor"/></svg>`,
  idea: `<svg viewBox="0 0 24 24" fill="none"><defs><linearGradient id="jspGradIdea" x1="6" y1="2" x2="18" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fef08a"/><stop offset="60%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#f97316"/></linearGradient></defs><path d="M12 2.5a6.8 6.8 0 0 0-3.9 12.4c.7.5 1.3 1.3 1.5 2.2h4.8c.2-.9.8-1.7 1.5-2.2A6.8 6.8 0 0 0 12 2.5Z" fill="url(#jspGradIdea)" fill-opacity="0.2" stroke="url(#jspGradIdea)" stroke-width="2" stroke-linejoin="round"/><path d="M9.5 19.8h5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M10.5 22h3" stroke="url(#jspGradIdea)" stroke-width="1.9" stroke-linecap="round"/><path d="M12 7v4.2" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none"><defs><linearGradient id="jspGradShield" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fde047"/><stop offset="55%" stop-color="#fb7185"/><stop offset="100%" stop-color="#e11d48"/></linearGradient></defs><path d="M12 2.8 4.5 6.4v6.1c0 4.8 3.2 8.4 7.5 9.7 4.3-1.3 7.5-4.9 7.5-9.7V6.4L12 2.8Z" fill="url(#jspGradShield)" fill-opacity="0.18" stroke="url(#jspGradShield)" stroke-width="2" stroke-linejoin="round"/><path d="m9 12.2 2.1 2.1 4.1-4.3" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  info: `<svg viewBox="0 0 24 24" fill="none"><defs><linearGradient id="jspGradInfo" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fde68a"/><stop offset="100%" stop-color="#fbbf24"/></linearGradient></defs><circle cx="12" cy="12" r="9" fill="url(#jspGradInfo)" fill-opacity="0.12" stroke="url(#jspGradInfo)" stroke-width="2"/><path d="M12 11v5.2" stroke="#fff" stroke-width="2.1" stroke-linecap="round"/><circle cx="12" cy="7.8" r="1.25" fill="url(#jspGradInfo)"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none"><defs><linearGradient id="jspGradUser" x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#fde68a"/><stop offset="100%" stop-color="#fb7185"/></linearGradient></defs><circle cx="12" cy="8.2" r="3.8" fill="url(#jspGradUser)" fill-opacity="0.22" stroke="url(#jspGradUser)" stroke-width="2"/><path d="M4.5 20.2a7.7 7.7 0 0 1 15 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
};

const NAV_SECTIONS = {
  main: [
    { label: 'Calendrier & Accueil', href: 'index.html', icon: 'home', badge: 'NOEL' },
    { label: 'Actualites', href: 'actus.html', icon: 'news' },
    { label: 'Ressources', href: 'ressources.html', icon: 'folder' },
    { label: 'Galerie', href: 'galerie.html', icon: 'gallery' }
  ],
  community: [
    { label: 'Forum', href: 'forum.html', icon: 'forum' },
    { label: 'Proposer une idee', href: 'proposer.html', icon: 'idea' },
    { label: 'Recrutement', href: 'recrutement.html', icon: 'shield' },
    { label: 'A propos', href: 'a-propos.html', icon: 'info' }
  ],
  member: [
    { label: 'Mon profil', href: 'profil.html', icon: 'user', requiresAuth: true }
  ],
  admin: [
    { label: 'Panel Admin', href: 'admin.html', icon: 'shield', badge: 'ADMIN' }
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
  if (document.getElementById('jsp-nav-safe-styles')) return;

  const style = document.createElement('style');
  style.id = 'jsp-nav-safe-styles';
  style.textContent = `
    .topbar {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      visibility: visible !important;
      opacity: 1 !important;
      position: relative;
      z-index: 980;
    }

    #menu-open,
    .menu-btn {
      display: inline-flex !important;
      visibility: visible !important;
      opacity: 1 !important;
      position: relative;
      z-index: 990;
      touch-action: manipulation;
    }

    #nav-backdrop,
    .nav-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: none;
      opacity: 0;
      pointer-events: none;
      background: rgba(0, 0, 0, 0.55);
      transition: opacity 0.2s ease;
    }

    #nav-backdrop.is-open,
    #nav-backdrop.open,
    .nav-backdrop.is-open,
    .nav-backdrop.open {
      display: block !important;
      opacity: 1 !important;
      pointer-events: auto !important;
    }

    #drawer,
    aside.drawer {
      position: fixed;
      top: 0;
      left: 0;
      bottom: 0;
      width: min(310px, 86vw);
      max-width: 310px;
      z-index: 1010;
      transform: translateX(-105%);
      transition: transform 0.24s ease;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      background:
        radial-gradient(circle at 90% 6%, rgba(251, 191, 36, 0.2), transparent 46%),
        radial-gradient(circle at 10% 95%, rgba(225, 29, 72, 0.18), transparent 52%),
        linear-gradient(180deg, rgba(22, 11, 17, 0.98), rgba(9, 20, 15, 0.99));
      border-right: 1px solid rgba(251, 191, 36, 0.38);
      box-shadow: 18px 0 46px rgba(0, 0, 0, 0.65);
      backdrop-filter: blur(14px);
    }

    #drawer.is-open,
    #drawer.open,
    aside.drawer.is-open,
    aside.drawer.open {
      transform: translateX(0) !important;
      visibility: visible !important;
      opacity: 1 !important;
    }

    .drawer-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      padding-bottom: 0.75rem;
      margin-bottom: 0.35rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .drawer-label {
      margin-top: 0.9rem;
      margin-bottom: 0.38rem;
      padding: 0 0.55rem;
      font-size: 0.66rem;
      font-weight: 900;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--gold-soft);
      opacity: 0.88;
    }

    .drawer-label.is-admin-label {
      color: var(--gold);
      opacity: 1;
    }

    .jsp-drawer-nav {
      display: flex;
      flex-direction: column;
      gap: 0.26rem;
    }

    .jsp-nav-link {
      position: relative;
      display: flex;
      align-items: center;
      gap: 0.72rem;
      padding: 0.62rem 0.76rem;
      border-radius: 13px;
      color: var(--ink);
      text-decoration: none;
      font-size: 0.89rem;
      font-weight: 700;
      border: 1px solid transparent;
      transition: transform 0.16s ease, background 0.16s ease, border-color 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;
    }

    .jsp-nav-link:hover {
      transform: translateX(4px);
      background: rgba(255, 255, 255, 0.06);
      border-color: rgba(251, 191, 36, 0.35);
      color: #fff;
    }

    .jsp-nav-link.is-active {
      background: linear-gradient(90deg, rgba(225, 29, 72, 0.4), rgba(251, 191, 36, 0.18));
      border-color: rgba(251, 191, 36, 0.82);
      color: var(--gold);
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.34), inset 3px 0 0 var(--gold);
    }

    .jsp-nav-link.is-admin {
      background: rgba(251, 191, 36, 0.08);
      border-color: rgba(251, 191, 36, 0.28);
    }

    .jsp-nav-link.is-admin:hover {
      background: rgba(251, 191, 36, 0.15);
      border-color: rgba(251, 191, 36, 0.62);
    }

    .jsp-nav-link.is-admin.is-active {
      background: linear-gradient(90deg, rgba(251, 191, 36, 0.3), rgba(225, 29, 72, 0.26));
      border-color: var(--gold);
      color: var(--gold);
    }

    .jsp-nav-icon {
      width: 1.55rem;
      height: 1.55rem;
      padding: 0.22rem;
      border-radius: 9px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(251, 191, 36, 0.2);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--gold-soft);
    }

    .jsp-nav-icon svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    .jsp-nav-text {
      flex: 1;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .jsp-nav-badge {
      padding: 0.14rem 0.46rem;
      border-radius: 999px;
      font-size: 0.6rem;
      font-weight: 900;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--gold);
      background: rgba(251, 191, 36, 0.14);
      border: 1px solid rgba(251, 191, 36, 0.45);
      flex-shrink: 0;
    }
  `;

  document.head.appendChild(style);
}

function getDrawerElements() {
  return {
    drawer: document.getElementById('drawer') || document.querySelector('aside.drawer'),
    backdrop: document.getElementById('nav-backdrop') || document.querySelector('.nav-backdrop')
  };
}

function setDrawerOpen(open) {
  const { drawer, backdrop } = getDrawerElements();
  if (!drawer) return;

  drawer.classList.toggle('is-open', open);
  drawer.classList.toggle('open', open);
  drawer.setAttribute('aria-hidden', open ? 'false' : 'true');

  if (backdrop) {
    backdrop.classList.toggle('is-open', open);
    backdrop.classList.toggle('open', open);
  }
}

function toggleDrawer() {
  const { drawer } = getDrawerElements();
  if (!drawer) return;
  const currentlyOpen = drawer.classList.contains('is-open') || drawer.classList.contains('open');
  setDrawerOpen(!currentlyOpen);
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
  iconEl.innerHTML = SVG_ICONS[item.icon] || SVG_ICONS.info;

  const textEl = document.createElement('span');
  textEl.className = 'jsp-nav-text';
  textEl.textContent = item.label;

  link.append(iconEl, textEl);

  if (item.badge) {
    const badgeEl = document.createElement('span');
    badgeEl.className = 'jsp-nav-badge';
    badgeEl.textContent = item.badge;
    link.appendChild(badgeEl);
  }

  link.addEventListener('click', () => setDrawerOpen(false));
  return link;
}

function renderNavigation({ isLoggedIn, isAdmin }) {
  const { drawer } = getDrawerElements();
  if (!drawer) return;

  const currentPage = getCurrentPage();

  // Nettoie uniquement les blocs generes precedemment par nav.js
  drawer.querySelectorAll('.jsp-generated-nav-group').forEach((el) => el.remove());

  const insertBeforeTarget =
    document.getElementById('drawer-profile-box') ||
    document.getElementById('drawer-auth-btn') ||
    null;

  const groups = [
    { title: 'Navigation', items: NAV_SECTIONS.main, adminGroup: false },
    { title: 'Communaute', items: NAV_SECTIONS.community, adminGroup: false },
    {
      title: 'Espace Membre',
      items: NAV_SECTIONS.member.filter((entry) => !entry.requiresAuth || isLoggedIn),
      adminGroup: false
    }
  ];

  if (isAdmin) {
    groups.push({ title: 'Administration', items: NAV_SECTIONS.admin, adminGroup: true });
  }

  for (const group of groups) {
    if (!group.items.length) continue;

    const wrap = document.createElement('div');
    wrap.className = 'jsp-generated-nav-group';

    const labelEl = document.createElement('div');
    labelEl.className = group.adminGroup ? 'drawer-label is-admin-label' : 'drawer-label';
    labelEl.textContent = group.title;

    const navEl = document.createElement('nav');
    navEl.className = 'jsp-drawer-nav';

    for (const item of group.items) {
      navEl.appendChild(createNavAnchor(item, currentPage, group.adminGroup));
    }

    wrap.append(labelEl, navEl);
    drawer.insertBefore(wrap, insertBeforeTarget);
  }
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
    if (drawerLogoutBtn) drawerLogoutBtn.style.display = 'none';
    if (profileBox) profileBox.style.display = 'none';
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
  if (drawerAuthBtn) drawerAuthBtn.style.display = 'none';
  if (drawerLogoutBtn) drawerLogoutBtn.style.display = '';

  if (profileBox) {
    profileBox.style.display = 'flex';
    if (profileName) profileName.textContent = pseudo;
    if (profileRole) profileRole.textContent = adminAccess ? `${roleLabel} • ADMIN` : roleLabel;
    if (profileAvatar) profileAvatar.textContent = pseudo.slice(0, 2).toUpperCase();
  }

  renderNavigation({ isLoggedIn: true, isAdmin: adminAccess });
}

function bindEvents() {
  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const openTrigger = target.closest('#menu-open, [data-menu-open], .menu-btn, .hamburger');
    if (openTrigger) {
      event.preventDefault();
      event.stopPropagation();
      toggleDrawer();
      return;
    }

    const closeTrigger = target.closest('#menu-close, [data-menu-close]');
    if (closeTrigger) {
      event.preventDefault();
      setDrawerOpen(false);
      return;
    }

    if (target.id === 'nav-backdrop' || target.classList.contains('nav-backdrop')) {
      setDrawerOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setDrawerOpen(false);
    }
  });

  const logoutBtn = document.getElementById('drawer-logout-btn');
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
