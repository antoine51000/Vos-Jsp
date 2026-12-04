import { auth, db } from './firebase-config.js';
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, getDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

if (currentPage !== 'maintenance.html') {
  let maintenanceConfig = {
    enabled: false,
    scope: 'pages',
    pages: [],
    message: ''
  };
  let authReady = false;
  let currentRole = 'membre';

  function hasValidBypass() {
    if (sessionStorage.getItem('vos_jsp_mnt_force_block') === '1') return false;
    const raw = sessionStorage.getItem('vos_jsp_mnt_bypass');
    if (!raw) return false;
    try {
      const parsed = JSON.parse(raw);
      return Boolean(parsed && (parsed.type === 'superadmin' || parsed.type === 'otp'));
    } catch (_) {
      return false;
    }
  }

  function isCurrentPageBlocked(cfg) {
    if (!cfg || cfg.enabled !== true) return false;
    const scope = cfg.scope === 'all' ? 'all' : 'pages';
    if (scope === 'all') return true;

    const rawPages = Array.isArray(cfg.pages)
      ? cfg.pages
      : (Array.isArray(cfg.lockedPages) ? cfg.lockedPages : []);

    const normalized = rawPages
      .map((p) => String(p || '').trim().toLowerCase())
      .filter(Boolean);

    return normalized.includes(currentPage);
  }

  function evaluateGuard() {
    if (!isCurrentPageBlocked(maintenanceConfig)) return;
    if (hasValidBypass()) return;
    if (authReady && currentRole === 'superadmin') return;

    try {
      sessionStorage.setItem('vos_jsp_mnt_blocked_page', currentPage);
      if (maintenanceConfig.message) {
        sessionStorage.setItem('vos_jsp_mnt_message', maintenanceConfig.message);
      }
    } catch (_) {}

    window.location.replace('maintenance.html');
  }

  onSnapshot(doc(db, 'site_config', 'maintenance'), (snap) => {
    const data = snap.exists() ? (snap.data() || {}) : {};
    maintenanceConfig = {
      enabled: data.enabled === true,
      scope: data.scope === 'all' ? 'all' : 'pages',
      pages: Array.isArray(data.pages) ? data.pages : (Array.isArray(data.lockedPages) ? data.lockedPages : []),
      message: typeof data.message === 'string' ? data.message : ''
    };
    evaluateGuard();
  });

  onAuthStateChanged(auth, async (user) => {
    authReady = true;
    if (!user) {
      currentRole = 'membre';
      evaluateGuard();
      return;
    }
    try {
      const uSnap = await getDoc(doc(db, 'users', user.uid));
      const d = uSnap.exists() ? (uSnap.data() || {}) : {};
      currentRole = String(d.role || d.grade || 'membre').toLowerCase();
    } catch (_) {
      currentRole = 'membre';
    }
    evaluateGuard();
  });
}
