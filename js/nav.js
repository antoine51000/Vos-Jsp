import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const SVG_ICONS = {
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/></svg>`,
  news: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Z"/><path d="M8 9h8"/><path d="M8 13h8"/><path d="M8 17h5"/></svg>`,
  folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></svg>`,
  gallery: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m21 15-5-5L5 20"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a14.5 14.5 0 0 1 0 18"/><path d="M12 3a14.5 14.5 0 0 0 0 18"/></svg>`,
  forum: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 14a2 2 0 0 1-2 2H8l-5 4V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8Z"/></svg>`,
  idea: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.7.5 1.3 1.3 1.5 2.3h5c.2-1 .8-1.8 1.5-2.3A7 7 0 0 0 12 2Z"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 7v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V7l-8-4Z"/><path d="m9.5 12 1.7 1.7 3.3-3.4"/></svg>`,
  info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>`,
  clipboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v2H9V4Z"/><path d="M9 11h6"/><path d="M9 15h4"/></svg>`
};

const EXCLUDED_SLUGS = new Set([
  'maintenance',
  'maintenance.html',
  'ban',
  'ban.html',
  'banni',
  'banni.html',
  'contester',
  'contester.html',
  'appel',
  'appel.html'
]);

const NAV_SECTIONS = {
  main: [
    { label: 'Calendrier & Accueil', href: 'index.html', icon: 'home', badge: 'NOEL' },
    { label: 'Actualites', href: 'actus.html', icon: 'news' },
    { label: 'Ressources', href: 'ressources.html', icon: 'folder' },
    { label: 'Galerie', href: 'galerie.html', icon: 'gallery' },
    { label: 'Nos reseaux', href: 'reseaux.html', icon: 'globe', badge: 'SOON' }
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
    { label: 'Tableau de bord Admin', href: 'admin.html', icon: 'shield', badge: 'ADMIN' },
    { label: 'Moderation & Candidatures', href: 'admin-moderation.html', icon: 'clipboard' }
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

function isAllowedHref(href) {
  const clean = String(href || '').split('?')[0].split('#')[0].trim().toLowerCase();
  if (!clean) return false;
  if (EXCLUDED_SLUGS.has(clean)) return false;
  if (clean.includes('maintenance') || clean.includes('ban') || clean.includes('contester')) {
    return false;
  }
  return true;
}

function injectNavStyles() {
  if (document.getElementById('jsp-nav-v4-styles')) return;

  const style = document.createElement('style');
  style.id = 'jsp-nav-v4-styles';
  style.textContent = `
    .drawer {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      background:
        radial-gradient(circle at 90% 6%, rgba(251, 191, 36, 0.18), transparent 46%),
        radial-gradient(circle at 10% 95%, rgba(225, 29, 72, 0.16), transparent 52%),
        linear-gradient(180deg, rgba(20, 10, 16, 0.98), rgba(9, 20, 15, 0.99)) !important;
      border-right: 1px solid rgba(251, 191, 36, 0.36) !important;
      box-shadow: 18px 0 46px rgba(0, 0, 0, 0.62) !important;
      backdrop-filter: blur(14px);
    }

    .drawer-header {
      padding-bottom: 0.75rem;
      margin-bottom: 0.35rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .drawer-label {
      margin-top: 0.9rem !important;
      margin-bottom: 0.38rem !important;
      padding: 0 0.55rem !important;
      font-size: 0.66rem !important;
      font-weight: 900 !important;
      letter-spacing: 0.12em !important;
      text-transform: uppercase !important;
      color: var(--gold-soft) !important;
      opacity: 0.85;
    }

    .drawer-label.is-admin-label {
      color: var(--gold) !important;
      opacity: 1;
    }

    .drawer nav {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .jsp-nav-link {
      position: relative;
      display: flex;
      align-items: center;
      gap: 0.7rem;
      padding: 0.64rem 0.78rem;
      border-radius: 12px;
      color: var(--ink);
      text-decoration: none;
      font-size: 0.89rem;
      font-weight: 700;
      border: 1px solid transparent;
      transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
    }

    .jsp-nav-link:hover {
      transform: translateX(4px);
      background: rgba(255, 255, 255, 0.06);
      border-color: rgba(251, 191, 36, 0.32);
      color: #fff;
    }

    .jsp-nav-link.is-active {
      background: linear-gradient(90deg, rgba(225, 29, 72, 0.38), rgba(251, 191, 36, 0.18));
      border-color: rgba(251, 191, 36, 0.78);
      color: var(--gold);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3), inset 3px 0 0 var(--gold);
    }

    .jsp-nav-link.is-admin {
      background: rgba(251, 191, 36, 0.07);
      border-color: rgba(251, 191, 36, 0.24);
    }

    .jsp-nav-link.is-admin:hover {
      background: rgba(251, 191, 36, 0.14);
      border-color: rgba(251, 191, 36, 0.58);
    }

    .jsp-nav-link.is-admin.is-active {
      background: linear-gradient(90deg, rgba(251, 191, 36, 0.28), rgba(225, 29, 72, 0.25));
      border-color: var(--gold);
      color: var(--gold);
    }

    .jsp-nav-icon {
      width: 1.15rem;
      height: 1.15rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--gold-soft);
      transition: transform 0.15s ease, color 0.15s ease;
    }

    .jsp-nav-link:hover .jsp-nav-icon,
    .jsp-nav-link.is-active .jsp-nav-icon {
      color: var(--gold);
      transform: scale(1.06);
    }

    .jsp-nav-icon svg {
      width: 100%;
      height: 100%;
    }

    .jsp-nav-text {
      flex: 1;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .jsp-nav-badge {
      padding: 0.14rem 0.45rem;
      border-radius: 999px;
      font-size: 0.6rem;
      font-weight: 900;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--gold);
      background: rgba(251, 191, 36, 0.14);
      border: 1px solid rgba(251, 191, 36, 0.42);
      flex-shrink: 0;
    }

    .profile-widget {
      margin-top: 0.9rem;
      padding: 0.72rem 0.8rem !important;
      border-radius: 14px !important;
      border: 1px solid rgba(251, 191, 36, 0.38) !important;
      background: rgba(10, 16, 13, 0.76) !important;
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
      items: NAV_SECTIONS.main.filter((entry) => isAllowedHref(entry.href)),
      adminGroup: false
    },
    {
      title: 'Communaute',
      items: NAV_SECTIONS.community.filter((entry) => isAllowedHref(entry.href)),
      adminGroup: false
    },
    {
      title: 'Espace Membre',
      items: NAV_SECTIONS.member.filter(
        (entry) => isAllowedHref(entry.href) && (!entry.requiresAuth || isLoggedIn)
      ),
      adminGroup: false
    }
  ];

  if (isAdmin) {
    groups.push({
      title: 'Administration',
      items: NAV_SECTIONS.admin.filter((entry) => isAllowedHref(entry.href)),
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
    if (profileRole) profileRole.textContent = adminAccess ? `${roleLabel} - ADMIN` : roleLabel;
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
