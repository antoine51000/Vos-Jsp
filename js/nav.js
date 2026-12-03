import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const NAV_GROUPS = [
  {
    title: 'Navigation',
    items: [
      { href: 'index.html', label: 'Calendrier & Accueil' },
      { href: 'actus.html', label: 'Actualites' },
      { href: 'ressources.html', label: 'Ressources' },
      { href: 'galerie.html', label: 'Galerie' },
      { href: 'nos-reseaux.html', label: 'Nos réseaux', adminOnly: true }
    ]
  },
  {
    title: 'Communaute',
    items: [
      { href: 'forum.html', label: 'Forum' },
      { href: 'proposer.html', label: 'Proposer' },
      { href: 'recrutement.html', label: 'Recrutement' },
      { href: 'a-propos.html', label: 'A propos' }
    ]
  },
  {
    title: 'Espace membre',
    items: [
      { href: 'profil.html', label: 'Profil' },
      { href: 'contester.html', label: 'Contester' }
    ]
  }
];

const ADMIN_ROLE_SET = new Set(['admin', 'superadmin']);

const drawer = document.getElementById('drawer');
const backdrop = document.getElementById('nav-backdrop');
const openBtn = document.getElementById('menu-open');
const closeBtn = document.getElementById('menu-close');
const topAuthBtn = document.getElementById('top-auth-btn');
const drawerAuthBtn = document.getElementById('drawer-auth-btn');
const drawerLogoutBtn = document.getElementById('drawer-logout-btn');
const drawerProfileBox = document.getElementById('drawer-profile-box');
const drawerProfileAvatar = document.getElementById('drawer-profile-avatar');
const drawerProfileName = document.getElementById('drawer-profile-name');
const drawerProfileRole = document.getElementById('drawer-profile-role');
const drawerMailLink = document.getElementById('drawer-mail-link');
const drawerAdminLink = document.getElementById('drawer-admin-link');

let currentRole = 'visiteur';

function isAdminRole(roleValue) {
  return ADMIN_ROLE_SET.has(String(roleValue || '').trim().toLowerCase());
}

function openDrawer() {
  if (!drawer || !backdrop) return;
  drawer.classList.add('open');
  backdrop.classList.add('open');
}

function closeDrawer() {
  if (!drawer || !backdrop) return;
  drawer.classList.remove('open');
  backdrop.classList.remove('open');
}

function showNavNotice(message) {
  let toast = document.getElementById('nav-wip-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'nav-wip-toast';
    toast.style.cssText = [
      'position:fixed',
      'bottom:1.25rem',
      'right:1.25rem',
      'z-index:120',
      'max-width:340px',
      'padding:0.85rem 1rem',
      'border-radius:14px',
      'background:rgba(24,14,19,0.96)',
      'border:1px solid rgba(251,191,36,0.55)',
      'box-shadow:0 16px 38px rgba(0,0,0,0.55)',
      'color:#fff9f2',
      'font-size:0.84rem',
      'font-weight:700',
      'line-height:1.45',
      'opacity:0',
      'transform:translateY(8px)',
      'transition:opacity 0.2s ease,transform 0.2s ease'
    ].join(';');
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  });

  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
  }, 3400);
}

function getCurrentPageName() {
  const raw = window.location.pathname.split('/').pop() || 'index.html';
  return raw.split('?')[0].split('#')[0].toLowerCase() || 'index.html';
}

function renderNavLinks(role) {
  const navEl = drawer ? drawer.querySelector('nav') : null;
  if (!navEl) return;

  const isAdmin = isAdminRole(role);
  const currentPage = getCurrentPageName();
  navEl.innerHTML = '';

  NAV_GROUPS.forEach((group) => {
    const groupWrap = document.createElement('div');
    groupWrap.className = 'nav-group';

    const titleEl = document.createElement('div');
    titleEl.className = 'nav-group-title';
    titleEl.textContent = group.title;
    groupWrap.appendChild(titleEl);

    group.items.forEach((item) => {
      const lockedForUser = Boolean(item.adminOnly && !isAdmin);
      const link = document.createElement('a');
      link.className = 'nav-item-link';

      if (item.href.toLowerCase() === currentPage && !lockedForUser) {
        link.classList.add('is-active');
      }

      if (lockedForUser) {
        link.href = 'nos-reseaux.html';
        link.classList.add('is-locked');
        link.setAttribute('aria-disabled', 'true');
        link.title = 'Page Nos réseaux en cours de construction';
        link.style.opacity = '0.45';
        link.style.filter = 'grayscale(0.75)';
        link.style.cursor = 'not-allowed';

        link.addEventListener('click', (e) => {
          e.preventDefault();
          showNavNotice('La page « Nos réseaux » est en cours de construction.');
        });
      } else {
        link.href = item.href;
        if (item.adminOnly) {
          link.classList.add('is-staff');
        }
        link.addEventListener('click', () => {
          if (window.innerWidth <= 920) closeDrawer();
        });
      }

      const dot = document.createElement('span');
      dot.className = 'nav-item-dot';

      const label = document.createElement('span');
      label.textContent = lockedForUser ? `${item.label} • WIP` : item.label;

      link.append(dot, label);
      groupWrap.appendChild(link);
    });

    navEl.appendChild(groupWrap);
  });

  if (drawerMailLink) {
    drawerMailLink.style.display = isAdmin ? 'flex' : 'none';
    drawerMailLink.classList.toggle('is-active', currentPage === 'mail.html');
  }
  if (drawerAdminLink) {
    drawerAdminLink.style.display = isAdmin ? 'flex' : 'none';
    drawerAdminLink.classList.toggle('is-active', currentPage === 'admin.html');
  }
}

function getInitials(name) {
  const parts = String(name || 'JS').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

openBtn?.addEventListener('click', openDrawer);
closeBtn?.addEventListener('click', closeDrawer);
backdrop?.addEventListener('click', closeDrawer);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
});

drawerLogoutBtn?.addEventListener('click', async () => {
  try {
    await signOut(auth);
    window.location.href = 'index.html';
  } catch (_) {}
});

renderNavLinks(currentRole);

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    currentRole = 'visiteur';
    if (topAuthBtn) {
      topAuthBtn.textContent = 'Connexion';
      topAuthBtn.href = 'login.html';
    }
    if (drawerAuthBtn) {
      drawerAuthBtn.style.display = 'inline-flex';
      drawerAuthBtn.textContent = 'Connexion';
      drawerAuthBtn.href = 'login.html';
    }
    if (drawerLogoutBtn) drawerLogoutBtn.style.display = 'none';
    if (drawerProfileBox) drawerProfileBox.style.display = 'none';
    renderNavLinks(currentRole);
    return;
  }

  let pseudo = user.displayName || user.email?.split('@')[0] || 'Membre';
  let role = 'membre';

  try {
    const snap = await getDoc(doc(db, 'users', user.uid));
    if (snap.exists()) {
      const data = snap.data() || {};
      if (data.pseudo) pseudo = data.pseudo;
      if (data.role || data.grade) {
        role = data.role || data.grade;
      }
    }
  } catch (_) {}

  currentRole = role;

  if (topAuthBtn) {
    topAuthBtn.textContent = pseudo;
    topAuthBtn.href = 'profil.html';
  }
  if (drawerAuthBtn) {
    drawerAuthBtn.style.display = 'none';
  }
  if (drawerLogoutBtn) {
    drawerLogoutBtn.style.display = 'inline-flex';
  }
  if (drawerProfileBox) {
    drawerProfileBox.style.display = 'flex';
    if (drawerProfileAvatar) drawerProfileAvatar.textContent = getInitials(pseudo);
    if (drawerProfileName) drawerProfileName.textContent = pseudo;
    if (drawerProfileRole) {
      drawerProfileRole.textContent = role;
      drawerProfileRole.classList.toggle('admin', isAdminRole(role));
    }
  }

  renderNavLinks(currentRole);
});
