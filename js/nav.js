import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const menuOpenBtn = document.getElementById('menu-open');
const menuCloseBtn = document.getElementById('menu-close');
const drawer = document.getElementById('drawer');
const backdrop = document.getElementById('nav-backdrop');

const topAuthBtn = document.getElementById('top-auth-btn');
const drawerAuthBtn = document.getElementById('drawer-auth-btn');
const drawerLogoutBtn = document.getElementById('drawer-logout-btn');
const drawerProfileBox = document.getElementById('drawer-profile-box');
const drawerProfileAvatar = document.getElementById('drawer-profile-avatar');
const drawerProfileName = document.getElementById('drawer-profile-name');
const drawerProfileRole = document.getElementById('drawer-profile-role');
const drawerMailLink = document.getElementById('drawer-mail-link');
const drawerAdminLink = document.getElementById('drawer-admin-link');

let latestUser = null;
let latestProfile = null;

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

if (menuOpenBtn) menuOpenBtn.addEventListener('click', openDrawer);
if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeDrawer);
if (backdrop) backdrop.addEventListener('click', closeDrawer);

function getInitials(name) {
  const clean = String(name || 'JS').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase() || 'JS';
}

function isSafeImageUrl(url) {
  const trimmed = String(url || '').trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch (_) {
    return false;
  }
}

function applyAvatarToElement(el, displayName, avatarUrl) {
  if (!el) return;
  if (isSafeImageUrl(avatarUrl)) {
    el.innerHTML = `<img src="${avatarUrl.replace(/"/g, '&quot;')}" alt="Photo de profil" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block;">`;
  } else {
    el.textContent = getInitials(displayName);
  }
}

function renderNavProfile() {
  if (!latestUser) {
    if (topAuthBtn) {
      topAuthBtn.textContent = 'Connexion';
      topAuthBtn.href = 'login.html';
    }
    if (drawerAuthBtn) drawerAuthBtn.style.display = 'inline-flex';
    if (drawerLogoutBtn) drawerLogoutBtn.style.display = 'none';
    if (drawerProfileBox) drawerProfileBox.style.display = 'none';
    if (drawerMailLink) drawerMailLink.style.display = 'none';
    if (drawerAdminLink) drawerAdminLink.style.display = 'none';
    return;
  }

  const data = latestProfile || {};
  const displayName = data.pseudo || data.prenom || latestUser.displayName || latestUser.email || 'Membre';
  const role = String(data.role || data.grade || 'membre').toLowerCase();
  const isStaff = role === 'admin' || role === 'superadmin';
  const avatarUrl = data.avatarUrl || data.photoURL || latestUser.photoURL || '';

  if (topAuthBtn) {
    topAuthBtn.textContent = displayName;
    topAuthBtn.href = 'profil.html';
  }

  if (drawerAuthBtn) drawerAuthBtn.style.display = 'none';
  if (drawerLogoutBtn) drawerLogoutBtn.style.display = 'inline-flex';

  if (drawerProfileBox) {
    drawerProfileBox.style.display = 'flex';
    if (drawerProfileName) drawerProfileName.textContent = displayName;
    if (drawerProfileRole) drawerProfileRole.textContent = role;
    applyAvatarToElement(drawerProfileAvatar, displayName, avatarUrl);
  }

  // Au cas ou tu as aussi un avatar dans la topbar
  const topAvatar = document.getElementById('top-profile-avatar') || document.getElementById('topbar-avatar');
  applyAvatarToElement(topAvatar, displayName, avatarUrl);

  if (drawerMailLink) drawerMailLink.style.display = isStaff ? 'flex' : 'none';
  if (drawerAdminLink) drawerAdminLink.style.display = isStaff ? 'flex' : 'none';
}

window.addEventListener('profile:updated', (ev) => {
  if (!latestUser) return;
  latestProfile = { ...(latestProfile || {}), ...(ev.detail || {}) };
  renderNavProfile();
});

if (drawerLogoutBtn) {
  drawerLogoutBtn.addEventListener('click', async () => {
    try {
      await signOut(auth);
      window.location.href = 'index.html';
    } catch (_) {}
  });
}

onAuthStateChanged(auth, async (user) => {
  latestUser = user;
  latestProfile = null;

  if (!user) {
    renderNavProfile();
    return;
  }

  try {
    const snap = await getDoc(doc(db, 'users', user.uid));
    if (snap.exists()) {
      latestProfile = snap.data() || {};
    }
  } catch (_) {}

  renderNavProfile();
});
