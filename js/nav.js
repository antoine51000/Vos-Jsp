import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const NAV_GROUPS = [
  {
    label: 'Explorer',
    items: [
      { href: 'index.html', text: 'Calendrier & Accueil' },
      { href: 'actus.html', text: 'Actualités' },
      { href: 'ressources.html', text: 'Ressources' },
      { href: 'galerie.html', text: 'Galerie' }
    ]
  },
  {
    label: 'Communauté',
    items: [
      { href: 'forum.html', text: 'Forum' },
      { href: 'proposer.html', text: 'Proposer' },
      { href: 'recrutement.html', text: 'Recrutement' },
      { href: 'a-propos.html', text: 'À propos' }
    ]
  },
  {
    label: 'Espace membre',
    items: [
      { href: 'profil.html', text: 'Profil' },
      { href: 'contester.html', text: 'Contester' }
    ]
  }
];

const drawer = document.getElementById('drawer');
const backdrop = document.getElementById('nav-backdrop');
const openBtn = document.getElementById('menu-open');
const closeBtn = document.getElementById('menu-close');

const topAuthBtn = document.getElementById('top-auth-btn');
const drawerAuthBtn = document.getElementById('drawer-auth-btn');
const drawerLogoutBtn = document.getElementById('drawer-logout-btn');

const profileBox = document.getElementById('drawer-profile-box');
const profileAvatar = document.getElementById('drawer-profile-avatar');
const profileName = document.getElementById('drawer-profile-name');
const profileRole = document.getElementById('drawer-profile-role');

const adminLink = document.getElementById('drawer-admin-link');
const mailLink = document.getElementById('drawer-mail-link');

function currentPageFile() {
  const scriptEl = document.querySelector('script[src*="nav.js"][data-active]');
  if (scriptEl && scriptEl.dataset.active) {
    return scriptEl.dataset.active.split('/').pop().toLowerCase();
  }
  const part = window.location.pathname.split('/').pop() || 'index.html';
  return part.toLowerCase();
}

function setDrawerOpen(open) {
  if (!drawer) return;
  drawer.classList.toggle('open', open);
  if (backdrop) backdrop.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function buildGroupedNav() {
  if (!drawer) return;
  const navEl = drawer.querySelector('nav');
  if (!navEl) return;

  const activeFile = currentPageFile();
  navEl.innerHTML = '';

  NAV_GROUPS.forEach((group) => {
    const groupWrap = document.createElement('div');
    groupWrap.className = 'nav-group';

    const titleEl = document.createElement('div');
    titleEl.className = 'nav-group-title';
    titleEl.textContent = group.label;
    groupWrap.appendChild(titleEl);

    group.items.forEach((item) => {
      const a = document.createElement('a');
      a.href = item.href;
      a.className = 'nav-item-link';
      if (item.href.toLowerCase() === activeFile) {
        a.classList.add('is-active');
        a.setAttribute('aria-current', 'page');
      }

      const dot = document.createElement('span');
      dot.className = 'nav-item-dot';
      dot.setAttribute('aria-hidden', 'true');

      const label = document.createElement('span');
      label.textContent = item.text;

      a.append(dot, label);
      a.addEventListener('click', () => setDrawerOpen(false));
      groupWrap.appendChild(a);
    });

    navEl.appendChild(groupWrap);
  });

  if (adminLink || mailLink) {
    const staffGroup = document.createElement('div');
    staffGroup.className = 'nav-group';
    staffGroup.id = 'drawer-staff-group';
    staffGroup.style.display = 'none';

    const staffTitle = document.createElement('div');
    staffTitle.className = 'nav-group-title';
    staffTitle.textContent = 'Administration';
    staffGroup.appendChild(staffTitle);

    [adminLink, mailLink].forEach((el) => {
      if (!el) return;
      el.classList.add('nav-item-link', 'is-staff');
      const hrefFile = (el.getAttribute('href') || '').split('/').pop().toLowerCase();
      if (hrefFile === activeFile) {
        el.classList.add('is-active');
      }
      el.addEventListener('click', () => setDrawerOpen(false));
      staffGroup.appendChild(el);
    });

    navEl.appendChild(staffGroup);
  }
}

function getInitials(name = '') {
  const clean = String(name).trim();
  if (!clean) return 'JS';
  const parts = clean.split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase();
}

function syncStaffVisibility(show) {
  const staffGroup = document.getElementById('drawer-staff-group');
  if (staffGroup) {
    staffGroup.style.display = show ? 'flex' : 'none';
  }
  if (adminLink) adminLink.style.display = show ? 'flex' : 'none';
  if (mailLink) mailLink.style.display = show ? 'flex' : 'none';
}

function setLoggedOutUi() {
  if (topAuthBtn) {
    topAuthBtn.textContent = 'Connexion';
    topAuthBtn.href = 'login.html';
  }
  if (drawerAuthBtn) {
    drawerAuthBtn.style.display = 'inline-flex';
    drawerAuthBtn.href = 'login.html';
  }
  if (drawerLogoutBtn) {
    drawerLogoutBtn.style.display = 'none';
  }
  if (profileBox) {
    profileBox.style.display = 'none';
  }
  syncStaffVisibility(false);
}

function setLoggedInUi(displayName, roleBadge) {
  if (topAuthBtn) {
    topAuthBtn.textContent = 'Profil';
    topAuthBtn.href = 'profil.html';
  }
  if (drawerAuthBtn) {
    drawerAuthBtn.style.display = 'none';
  }
  if (drawerLogoutBtn) {
    drawerLogoutBtn.style.display = 'inline-flex';
  }
  if (profileBox) {
    profileBox.style.display = 'flex';
  }
  if (profileAvatar) {
    profileAvatar.textContent = getInitials(displayName);
  }
  if (profileName) {
    profileName.textContent = displayName;
  }
  if (profileRole) {
    profileRole.textContent = roleBadge;
  }
}

buildGroupedNav();

if (openBtn) {
  openBtn.addEventListener('click', () => setDrawerOpen(true));
}
if (closeBtn) {
  closeBtn.addEventListener('click', () => setDrawerOpen(false));
}
if (backdrop) {
  backdrop.addEventListener('click', () => setDrawerOpen(false));
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) {
    setDrawerOpen(false);
  }
});

if (drawerLogoutBtn) {
  drawerLogoutBtn.addEventListener('click', async () => {
    const scriptEl = document.querySelector('script[src*="nav.js"][data-logout-redirect]');
    const redirectTarget = scriptEl?.dataset?.logoutRedirect || 'index.html';
    try {
      await signOut(auth);
    } finally {
      setDrawerOpen(false);
      window.location.replace(redirectTarget);
    }
  });
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    setLoggedOutUi();
    return;
  }

  let pseudo = user.displayName || (user.email ? user.email.split('@')[0] : 'Membre');
  let role = 'membre';
  let xp = null;
  let isBanned = false;

  try {
    const snap = await getDoc(doc(db, 'users', user.uid));
    if (snap.exists()) {
      const data = snap.data() || {};
      pseudo = data.pseudo || data.prenom || pseudo;
      role = String(data.role || data.grade || 'membre').toLowerCase();
      if (typeof data.xp === 'number') xp = data.xp;
      else if (typeof data.points === 'number') xp = data.points;
      isBanned = data.banned === true;
    }
  } catch (_) {}

  const isStaff = !isBanned && (role === 'admin' || role === 'superadmin');
  const badgeText = xp !== null ? `${role} • ${xp} XP` : role;

  setLoggedInUi(pseudo, badgeText);
  syncStaffVisibility(isStaff);
});
