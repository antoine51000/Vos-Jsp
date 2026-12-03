import { auth, db } from './firebase-config.js';
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

let unsubscribeUser = null;

function redirectToBan(data = {}) {
  const file = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (file === 'ban.html' || file === 'contester.html') return;

  const reason = String(data.banReason || data.banMessage || '').trim();
  const target = reason
    ? `ban.html?reason=${encodeURIComponent(reason)}`
    : 'ban.html';

  window.location.replace(target);
}

onAuthStateChanged(auth, (user) => {
  if (unsubscribeUser) {
    unsubscribeUser();
    unsubscribeUser = null;
  }

  if (!user) return;

  unsubscribeUser = onSnapshot(doc(db, 'users', user.uid), (snap) => {
    if (!snap.exists()) return;
    const data = snap.data() || {};
    if (data.banned === true) {
      redirectToBan(data);
    }
  });
});
