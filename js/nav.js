import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const drawer = document.getElementById('drawer');
const backdrop = document.getElementById('nav-backdrop');
const openBtn = document.getElementById('menu-open');
const closeBtn = document.getElementById('menu-close');

function closeDrawer() {
  if (drawer) drawer.classList.remove('open');
  if (backdrop) backdrop.classList.remove('open');
}

if (openBtn && drawer && backdrop) {
  openBtn.addEventListener('click', () => {
    drawer.classList.add('open');
    backdrop.classList.add('open');
  });
}
if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
if (backdrop) backdrop.addEventListener('click', closeDrawer);
if (drawer) {
  drawer.querySelectorAll('nav a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });
}

const currentFile = window.location.pathname.split('/').pop() || 'index.html';
if (drawer) {
  drawer.querySelectorAll('nav a').forEach((link) => {
    const href = (link.getAttribute('href') || '').split('/').pop();
    if (href && href === currentFile) link.classList.add('active');
  });
}

const topAuthBtn = document.getElementById('top-auth-btn');
const profileBox = document.getElementById('drawer-profile-box');
const profileAvatar = document.getElementById('drawer-profile-avatar');
const profileName = document.getElementById('drawer-profile-name');
const profileRole = document.getElementById('drawer-profile-role');
const drawerAuthBtn = document.getElementById('drawer-auth-btn');
const drawerLogoutBtn = document.getElementById('drawer-logout-btn');
const drawerAdminLink = document.getElementById('drawer-admin-link');
const drawerMailLink = document.getElementById('drawer-mail-link');

let userUnsub = null;

function getInitials(label) {
  const clean = String(label || 'JS')
    .replace(/^\s*\[\s*(?:SUPER\s*ADMIN|SUPERADMIN|ADMIN|MODO|MODERATEUR|MODÉRATEUR)\s*\]\s*[-–:]?\s*/i, '')
    .trim() || 'JS';
  const parts = clean.split(/[\s._-]+/).filter(Boolean);
  return parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : clean.slice(0, 2).toUpperCase();
}

function formatAdminPseudo(d, fallback) {
  const raw = (d && (d.prenom || d.pseudo || d.displayName)) || fallback || 'Membre';
  const first = String(raw).replace(/^\s*\[[^\]]+\]\s*/g, '').trim().split(/\s+/)[0] || 'Membre';
  return `[ ADMIN ] ${first}`;
}

function paintAvatar(el, src, pseudo) {
  if (!el) return;
  el.innerHTML = '';
  if (src) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = pseudo || 'Avatar';
    img.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block;';
    el.appendChild(img);
  } else {
    el.textContent = getInitials(pseudo);
  }
}

if (drawerLogoutBtn) {
  drawerLogoutBtn.addEventListener('click', async () => {
    await signOut(auth);
    window.location.replace('login.html');
  });
}

onAuthStateChanged(auth, (user) => {
  if (userUnsub) {
    userUnsub();
    userUnsub = null;
  }

  if (!user) {
    if (topAuthBtn) {
      topAuthBtn.textContent = 'Connexion';
      topAuthBtn.href = 'login.html';
    }
    if (profileBox) profileBox.style.display = 'none';
    if (drawerLogoutBtn) drawerLogoutBtn.style.display = 'none';
    if (drawerAdminLink) drawerAdminLink.style.display = 'none';
    if (drawerMailLink) drawerMailLink.style.display = 'none';
    if (drawerAuthBtn) drawerAuthBtn.style.display = 'inline-flex';
    return;
  }

  if (topAuthBtn) {
    topAuthBtn.textContent = 'Mon profil';
    topAuthBtn.href = 'profil.html';
  }
  if (drawerAuthBtn) drawerAuthBtn.style.display = 'none';
  if (drawerLogoutBtn) drawerLogoutBtn.style.display = 'inline-flex';

  const fallback = user.displayName || (user.email ? user.email.split('@')[0] : 'Membre');

  userUnsub = onSnapshot(doc(db, 'users', user.uid), (snap) => {
    const d = snap.exists() ? (snap.data() || {}) : {};
    if (d.banned === true && currentFile !== 'ban.html') {
      window.location.replace('ban.html');
      return;
    }

    const r = String(d.role || d.grade || 'membre').toLowerCase();
    const isAdmin = r === 'admin' || r === 'superadmin';
    const pseudo = isAdmin ? formatAdminPseudo(d, fallback) : (d.pseudo || fallback);

    if (profileBox) profileBox.style.display = 'flex';
    paintAvatar(profileAvatar, d.photoDataUrl || '', pseudo);
    if (profileName) profileName.textContent = pseudo;
    if (profileRole) {
      profileRole.textContent = r === 'superadmin' ? 'superadmin' : (isAdmin ? 'admin' : 'membre');
      profileRole.className = isAdmin ? 'profile-tag admin' : 'profile-tag';
    }
    if (drawerAdminLink) drawerAdminLink.style.display = isAdmin ? 'block' : 'none';
    if (drawerMailLink) drawerMailLink.style.display = isAdmin ? 'block' : 'none';
  });
});
