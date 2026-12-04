<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>QG Admin — Jeunes Sapeurs-Pompiers de France</title>
  <script type="module" src="js/maintenance-guard.js"></script>
  <script type="module" src="js/nav.js"></script>
  <script type="module" src="js/ban-guard.js"></script>
  <style>
    :root {
      --bg: #0c080b;
      --surface: rgba(25, 16, 22, 0.84);
      --surface-2: rgba(41, 25, 35, 0.92);
      --surface-glass: rgba(20, 13, 18, 0.68);
      --ink: #f8fafc;
      --muted: #cbd5e1;
      --border: rgba(251, 191, 36, 0.25);
      --border-strong: rgba(251, 191, 36, 0.58);
      --crimson: #e11d48;
      --crimson-dark: #9f1239;
      --crimson-glow: rgba(225, 29, 72, 0.38);
      --pine: #16a34a;
      --pine-dark: #14532d;
      --gold: #fbbf24;
      --gold-soft: #fde68a;
      --gold-glow: rgba(251, 191, 36, 0.28);
      --radius: 22px;
      --shadow: 0 22px 50px rgba(0, 0, 0, 0.52);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      background:
        radial-gradient(circle at 12% 8%, rgba(225, 29, 72, 0.24), transparent 42%),
        radial-gradient(circle at 88% 12%, rgba(22, 163, 74, 0.2), transparent 45%),
        radial-gradient(circle at 50% 100%, rgba(251, 191, 36, 0.11), transparent 55%),
        var(--bg);
      color: var(--ink);
      line-height: 1.55;
      min-height: 100vh;
      overflow-x: hidden;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    button,
    input,
    select,
    textarea {
      font-family: inherit;
      color: inherit;
    }

    .muted {
      color: var(--muted);
    }

    /* Guirlande festive & hype */
    .garland {
      display: flex;
      justify-content: space-around;
      align-items: center;
      padding: 6px 12px;
      background: rgba(10, 6, 9, 0.95);
      border-bottom: 1px solid rgba(251, 191, 36, 0.25);
      position: relative;
      z-index: 50;
    }

    .bulb {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--gold);
      box-shadow: 0 0 10px var(--gold);
      animation: bulbPulse 2.4s ease-in-out infinite;
    }

    .bulb:nth-child(3n + 1) {
      background: #fb7185;
      box-shadow: 0 0 10px #fb7185;
      animation-delay: 0.4s;
    }

    .bulb:nth-child(3n + 2) {
      background: #4ade80;
      box-shadow: 0 0 10px #4ade80;
      animation-delay: 0.8s;
    }

    @keyframes bulbPulse {
      0%, 100% { opacity: 0.72; transform: scale(0.95); }
      50% { opacity: 1; transform: scale(1.15); }
    }

    .snow-layer {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 5;
      overflow: hidden;
    }

    .flake {
      position: absolute;
      top: -12px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.7);
      animation: fall linear infinite;
    }

    @keyframes fall {
      to {
        transform: translateY(105vh);
      }
    }

    /* Topbar & Drawer */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 40;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      padding: 0.78rem 1.35rem;
      background: rgba(14, 9, 13, 0.84);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border);
    }

    .topbar-left {
      display: flex;
      align-items: center;
      gap: 0.8rem;
    }

    .menu-btn {
      width: 40px;
      height: 40px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--surface);
      display: inline-flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      transition: border-color 0.16s ease, transform 0.16s ease;
    }

    .menu-btn:hover {
      border-color: var(--gold);
      transform: scale(1.03);
    }

    .menu-btn span {
      width: 18px;
      height: 2px;
      background: var(--ink);
      border-radius: 999px;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
      font-weight: 900;
      letter-spacing: 0.03em;
      font-size: 1.05rem;
    }

    .brand span {
      color: var(--gold);
    }

    .brand-logo {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      object-fit: cover;
      border: 1.5px solid var(--gold);
      box-shadow: 0 0 12px var(--gold-glow);
    }

    .nav-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.65);
      backdrop-filter: blur(3px);
      z-index: 60;
      display: none;
    }

    .nav-backdrop.open {
      display: block;
    }

    .drawer {
      position: fixed;
      top: 0;
      left: 0;
      bottom: 0;
      width: 295px;
      max-width: 88vw;
      background: #170f14;
      border-right: 1px solid var(--border);
      z-index: 70;
      padding: 1.15rem;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
      transform: translateX(-100%);
      transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      overflow-y: auto;
    }

    .drawer.open {
      transform: translateX(0);
    }

    .drawer-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid var(--border);
    }

    .close-btn {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      font-size: 1.3rem;
      line-height: 1;
      cursor: pointer;
    }

    .drawer-label {
      font-size: 0.7rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--gold-soft);
    }

    .profile-widget {
      display: flex;
      align-items: center;
      gap: 0.7rem;
      padding: 0.75rem;
      border-radius: 14px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      margin-top: auto;
    }

    .profile-avatar {
      width: 38px;
      height: 38px;
      border-radius: 11px;
      background: linear-gradient(135deg, var(--crimson), var(--crimson-dark));
      color: #fff;
      font-weight: 900;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .profile-meta {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .profile-name {
      font-size: 0.88rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .profile-tag {
      font-size: 0.72rem;
      color: var(--gold-soft);
      font-weight: 700;
    }

    .page-shell {
      position: relative;
      z-index: 10;
      min-height: calc(100vh - 58px);
      display: flex;
      flex-direction: column;
    }

    .container {
      width: 100%;
      max-width: 1160px;
      margin: 0 auto;
      padding: 1.25rem;
      flex: 1;
    }

    .festive-card {
      background: var(--surface);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.4rem;
      box-shadow: var(--shadow);
    }

    .ribbon-tag {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.28rem 0.75rem;
      border-radius: 999px;
      font-size: 0.72rem;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      background: rgba(225, 29, 72, 0.22);
      border: 1px solid rgba(251, 113, 133, 0.45);
      color: #fecdd3;
    }

    .ribbon-gold {
      background: rgba(251, 191, 36, 0.16);
      border-color: rgba(251, 191, 36, 0.48);
      color: var(--gold-soft);
    }

    .ribbon-pine {
      background: rgba(22, 163, 74, 0.22);
      border-color: rgba(74, 222, 128, 0.44);
      color: #bbf7d0;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.42rem;
      padding: 0.66rem 1.12rem;
      border-radius: 12px;
      border: 1px solid rgba(251, 191, 36, 0.38);
      background: linear-gradient(135deg, var(--crimson), var(--crimson-dark));
      color: #fff;
      font-weight: 800;
      font-size: 0.86rem;
      cursor: pointer;
      box-shadow: 0 6px 18px rgba(159, 18, 57, 0.35);
      transition: transform 0.16s ease, filter 0.16s ease, box-shadow 0.16s ease;
    }

    .btn:hover:not(:disabled) {
      transform: translateY(-2px);
      filter: brightness(1.08);
      box-shadow: 0 10px 24px rgba(225, 29, 72, 0.45);
    }

    .btn-secondary {
      background: var(--surface-2);
      color: var(--ink);
      border-color: var(--border);
      box-shadow: none;
    }

    .btn-secondary:hover:not(:disabled) {
      border-color: var(--gold);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35);
    }

    .btn-small {
      padding: 0.46rem 0.84rem;
      font-size: 0.79rem;
      border-radius: 10px;
    }

    footer {
      background: rgba(11, 7, 10, 0.94);
      border-top: 1px solid var(--border);
      padding: 1.15rem 1.35rem;
      margin-top: 2.2rem;
    }

    .footer-container {
      max-width: 1160px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      flex-wrap: wrap;
      font-size: 0.84rem;
      color: var(--muted);
    }

    .footer-links {
      display: flex;
      gap: 1.1rem;
      flex-wrap: wrap;
    }

    .footer-links a:hover {
      color: var(--gold-soft);
    }

    /* Hype Admin Command Center */
    .adm-wrap {
      max-width: 1160px;
      margin: 0.25rem auto 2.5rem;
      display: flex;
      flex-direction: column;
      gap: 1.15rem;
    }

    .adm-hero {
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      gap: 1.1rem;
      background:
        radial-gradient(circle at 92% 14%, rgba(251, 191, 36, 0.22), transparent 42%),
        radial-gradient(circle at 8% 85%, rgba(22, 163, 74, 0.18), transparent 46%),
        linear-gradient(135deg, rgba(225, 29, 72, 0.22), rgba(23, 15, 21, 0.92) 55%, rgba(20, 83, 45, 0.28));
      border: 1.5px solid var(--border-strong);
    }

    .adm-hero-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .adm-hero h1 {
      margin: 0.5rem 0 0.25rem;
      font-size: clamp(1.6rem, 3.3vw, 2.25rem);
      font-weight: 950;
      letter-spacing: -0.02em;
    }

    .adm-hero h1 span {
      background: linear-gradient(90deg, var(--gold), #fef08a, #fb7185);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .adm-kpis {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 0.7rem;
    }

    .kpi-tile {
      padding: 0.8rem 0.95rem;
      border-radius: 16px;
      background: rgba(14, 9, 13, 0.62);
      border: 1px solid rgba(251, 191, 36, 0.24);
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
    }

    .kpi-val {
      font-size: 1.35rem;
      font-weight: 950;
      color: var(--gold);
      line-height: 1.15;
    }

    .kpi-lbl {
      font-size: 0.74rem;
      font-weight: 700;
      color: var(--muted);
    }

    .adm-tabs {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 0.55rem;
      padding: 0.45rem;
      border-radius: 18px;
      background: rgba(16, 10, 14, 0.78);
      border: 1px solid var(--border);
    }

    .adm-nav-btn {
      appearance: none;
      padding: 0.74rem 0.85rem;
      border-radius: 13px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--muted);
      font-size: 0.82rem;
      font-weight: 850;
      cursor: pointer;
      text-align: center;
      transition: all 0.16s ease;
    }

    .adm-nav-btn:hover {
      color: #fff;
      background: rgba(255, 255, 255, 0.05);
      border-color: rgba(251, 191, 36, 0.3);
    }

    .adm-nav-btn.active {
      background: linear-gradient(135deg, var(--crimson), var(--crimson-dark));
      border-color: var(--gold);
      color: #fff;
      box-shadow: 0 6px 20px var(--crimson-glow);
      transform: translateY(-1px);
    }

    .adm-card {
      display: flex;
      flex-direction: column;
      gap: 1.15rem;
      animation: cardFade 0.22s ease;
    }

    @keyframes cardFade {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .adm-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      flex-wrap: wrap;
      padding-bottom: 0.65rem;
      border-bottom: 1px solid rgba(251, 191, 36, 0.16);
    }

    .adm-card h2 {
      margin: 0 0 0.2rem;
      font-size: 1.25rem;
      font-weight: 900;
    }

    .adm-sub {
      margin: 0;
      color: var(--muted);
      font-size: 0.87rem;
    }

    .adm-two {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      align-items: start;
    }

    @media (max-width: 840px) {
      .adm-two {
        grid-template-columns: 1fr;
      }
    }

    .adm-box {
      background: var(--surface-glass);
      border: 1px solid rgba(251, 191, 36, 0.2);
      border-radius: 18px;
      padding: 1.15rem 1.2rem;
    }

    .adm-box h3 {
      margin: 0 0 0.8rem;
      font-size: 1rem;
      font-weight: 850;
      color: var(--gold-soft);
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      margin-bottom: 0.85rem;
    }

    .form-group label {
      font-size: 0.79rem;
      font-weight: 800;
      color: var(--muted);
    }

    .form-group input,
    .form-group select,
    .form-group textarea {
      width: 100%;
      padding: 0.66rem 0.82rem;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(20, 13, 18, 0.9);
      color: var(--ink);
      font-size: 0.88rem;
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
    }

    .form-group input:focus,
    .form-group select:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: var(--gold);
      box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.15);
    }

    .adm-rows {
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .adm-row {
      background: rgba(28, 18, 25, 0.86);
      border: 1px solid rgba(251, 191, 36, 0.2);
      border-radius: 15px;
      padding: 0.9rem 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.55rem;
      transition: transform 0.15s ease, border-color 0.15s ease;
    }

    .adm-row:hover {
      transform: translateY(-1px);
      border-color: rgba(251, 191, 36, 0.45);
    }

    .adm-row.is-pinned {
      border-color: var(--gold);
      background: linear-gradient(90deg, rgba(251, 191, 36, 0.11), rgba(28, 18, 25, 0.9));
      box-shadow: inset 3px 0 0 var(--gold);
    }

    .adm-row-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .adm-title {
      font-weight: 850;
      font-size: 0.94rem;
      display: block;
    }

    .adm-meta {
      font-size: 0.78rem;
      color: var(--muted);
      display: block;
      margin-top: 0.18rem;
    }

    .adm-actions {
      display: flex;
      gap: 0.45rem;
      flex-wrap: wrap;
      align-items: center;
    }

    .adm-empty {
      text-align: center;
      padding: 1.1rem;
      color: var(--muted);
      font-size: 0.85rem;
      border: 1px dashed rgba(251, 191, 36, 0.26);
      border-radius: 14px;
    }

    .adm-check {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--muted);
      cursor: pointer;
    }

    .adm-check input {
      width: auto;
      margin: 0;
      accent-color: var(--gold);
    }

    .roles-simple-box {
      display: none;
      flex-direction: column;
      gap: 0.9rem;
      background: rgba(16, 11, 15, 0.78);
      border: 1px solid var(--border-strong);
      border-radius: 16px;
      padding: 1.1rem;
    }

    .roles-simple-box.open {
      display: flex;
    }

    .roles-btn-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }

    .role-pick-btn {
      appearance: none;
      background: var(--surface-2);
      border: 1px solid var(--border);
      color: var(--ink);
      font-weight: 800;
      font-size: 0.82rem;
      padding: 0.5rem 0.85rem;
      border-radius: 12px;
      cursor: pointer;
    }

    .role-pick-btn.active {
      background: rgba(251, 191, 36, 0.2);
      border-color: var(--gold);
      color: var(--gold-soft);
    }

    .person-check-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.65rem 0.85rem;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      cursor: pointer;
      font-weight: 700;
      font-size: 0.88rem;
    }

    .person-check-row input {
      width: 17px;
      height: 17px;
      margin: 0;
      accent-color: var(--gold);
      cursor: pointer;
    }

    .app-details-box {
      background: rgba(14, 9, 13, 0.65);
      border: 1px solid rgba(251, 191, 36, 0.18);
      border-radius: 12px;
      padding: 0.7rem 0.85rem;
      font-size: 0.83rem;
      line-height: 1.5;
    }

    .app-details-box p {
      margin: 0.2rem 0;
    }

    .msg-count-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 19px;
      height: 19px;
      padding: 0 5px;
      border-radius: 999px;
      background: var(--gold);
      color: #181410;
      font-size: 0.7rem;
      font-weight: 900;
      margin-left: 0.35rem;
    }

    .app-chat-panel {
      display: none;
      flex-direction: column;
      gap: 0.55rem;
      background: rgba(14, 9, 13, 0.72);
      border: 1px solid var(--border);
      border-radius: 13px;
      padding: 0.75rem;
    }

    .app-chat-panel.open {
      display: flex;
    }

    .app-chat-messages {
      max-height: 220px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 0.42rem;
    }

    .app-chat-bubble {
      padding: 0.52rem 0.72rem;
      border-radius: 11px;
      font-size: 0.82rem;
      background: var(--surface);
      border: 1px solid var(--border);
    }

    .app-chat-bubble.mine {
      border-color: var(--gold);
      background: rgba(251, 191, 36, 0.08);
    }

    .app-chat-sender {
      font-size: 0.72rem;
      font-weight: 850;
      color: var(--gold-soft);
      display: block;
      margin-bottom: 0.12rem;
    }

    .app-chat-form {
      display: flex;
      gap: 0.45rem;
    }

    .app-chat-form input {
      flex: 1;
      padding: 0.52rem 0.72rem;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      background: var(--surface-2);
      color: var(--ink);
      font-size: 0.84rem;
    }

    .cd-preview-box {
      background: rgba(14, 9, 13, 0.72);
      border: 1px solid var(--border);
      border-left: 3px solid var(--gold);
      border-radius: 13px;
      padding: 0.85rem 1rem;
      font-size: 0.84rem;
      line-height: 1.55;
    }

    .page-grid-picks {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(165px, 1fr));
      gap: 0.48rem;
      margin-top: 0.35rem;
    }

    .page-pick-card {
      display: flex;
      align-items: center;
      gap: 0.48rem;
      padding: 0.55rem 0.7rem;
      border-radius: 12px;
      background: rgba(28, 18, 25, 0.88);
      border: 1px solid var(--border);
      font-size: 0.8rem;
      font-weight: 750;
      cursor: pointer;
      transition: border-color 0.15s ease, background 0.15s ease;
    }

    .page-pick-card:hover {
      border-color: var(--gold);
    }

    .page-pick-card input {
      width: auto;
      accent-color: var(--gold);
      cursor: pointer;
    }

    .adm-alert {
      display: none;
      padding: 0.8rem 1rem;
      border-radius: 14px;
      font-size: 0.86rem;
      font-weight: 800;
      background: linear-gradient(90deg, rgba(251, 191, 36, 0.18), rgba(225, 29, 72, 0.16));
      border: 1px solid var(--gold);
      color: var(--gold-soft);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
    }
  </style>
</head>
<body>
  <div class="garland" aria-hidden="true">
    <span class="bulb"></span><span class="bulb"></span><span class="bulb"></span><span class="bulb"></span>
    <span class="bulb"></span><span class="bulb"></span><span class="bulb"></span><span class="bulb"></span>
    <span class="bulb"></span><span class="bulb"></span><span class="bulb"></span><span class="bulb"></span>
    <span class="bulb"></span><span class="bulb"></span><span class="bulb"></span><span class="bulb"></span>
  </div>

  <div class="snow-layer" id="snow-layer" aria-hidden="true"></div>

  <div class="topbar">
    <div class="topbar-left">
      <button type="button" class="menu-btn" id="menu-open" aria-label="Ouvrir le menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
      <a href="index.html" class="brand">
        <img src="logo-jspdefrance.jpg" alt="Logo JSP de France" class="brand-logo">
        <div>JSP <span>FRANCE</span></div>
      </a>
    </div>
    <a href="login.html" id="top-auth-btn" class="btn btn-small">Connexion</a>
  </div>

  <div class="nav-backdrop" id="nav-backdrop"></div>

  <aside class="drawer" id="drawer">
    <div class="drawer-header">
      <a href="index.html" class="brand">
        <img src="logo-jspdefrance.jpg" alt="Logo JSP de France" class="brand-logo">
        <div>JSP <span>FRANCE</span></div>
      </a>
      <button type="button" class="close-btn" id="menu-close" aria-label="Fermer le menu">&times;</button>
    </div>

    <div class="drawer-label">Navigation</div>
    <nav></nav>

    <div id="drawer-profile-box" class="profile-widget" style="display: none;">
      <div class="profile-avatar" id="drawer-profile-avatar">JS</div>
      <div class="profile-meta">
        <strong class="profile-name" id="drawer-profile-name"></strong>
        <span class="profile-tag" id="drawer-profile-role">membre</span>
      </div>
    </div>

    <a href="login.html" id="drawer-auth-btn" class="btn">Connexion</a>
    <button type="button" id="drawer-logout-btn" class="btn btn-secondary btn-small" style="display: none;">Deconnexion</button>
  </aside>

  <div class="page-shell">
    <main class="container">
      <div class="adm-wrap">
        <div id="adm-alert" class="adm-alert"></div>

        <section class="festive-card adm-card" id="adm-denied" style="display: none; text-align: center;">
          <span class="ribbon-tag">Acces restreint</span>
          <h1>Acces admin uniquement</h1>
          <p class="adm-sub">Connecte-toi avec un compte admin ou superadmin pour acceder au panneau.</p>
          <div><a href="login.html" class="btn btn-small">Connexion</a></div>
        </section>

        <div id="adm-content" style="display: none; flex-direction: column; gap: 1.15rem;">
          <header class="festive-card adm-hero">
            <div class="adm-hero-top">
              <div>
                <span class="ribbon-tag ribbon-gold" id="adm-role-badge">admin</span>
                <h1>QG <span>Administration</span> JSP</h1>
                <p class="adm-sub">Pilotage complet : membres, contenus, candidatures, forum prive staff, compte a rebours &amp; maintenance ciblee.</p>
              </div>
              <div class="adm-actions">
                <a href="index.html" class="btn btn-secondary btn-small">Accueil</a>
                <a href="mail.html" class="btn btn-small">Messagerie</a>
                <button type="button" id="adm-logout" class="btn btn-secondary btn-small">Deconnexion</button>
              </div>
            </div>

            <div class="adm-kpis">
              <div class="kpi-tile">
                <span class="kpi-val" id="kpi-users">0</span>
                <span class="kpi-lbl">Membres inscrits</span>
              </div>
              <div class="kpi-tile">
                <span class="kpi-val" id="kpi-props">0</span>
                <span class="kpi-lbl">Propositions en attente</span>
              </div>
              <div class="kpi-tile">
                <span class="kpi-val" id="kpi-apps">0</span>
                <span class="kpi-lbl">Candidatures</span>
              </div>
              <div class="kpi-tile">
                <span class="kpi-val" id="kpi-threads">0</span>
                <span class="kpi-lbl">Fils Forum Admin</span>
              </div>
              <div class="kpi-tile">
                <span class="kpi-val" id="kpi-mnt">OFF</span>
                <span class="kpi-lbl">Maintenance</span>
              </div>
            </div>
          </header>

          <nav class="adm-tabs">
            <button type="button" class="adm-nav-btn active" data-sec="membres">1. Membres &amp; Mails</button>
            <button type="button" class="adm-nav-btn" data-sec="actus">2. Actus &amp; Propositions</button>
            <button type="button" class="adm-nav-btn" data-sec="mod">3. Forum &amp; Galerie</button>
            <button type="button" class="adm-nav-btn" data-sec="recrut">4. Recrutement</button>
            <button type="button" class="adm-nav-btn" data-sec="forumadmin">5. Forum Admin</button>
            <button type="button" class="adm-nav-btn" data-sec="compte">6. Compte a rebours</button>
            <button type="button" class="adm-nav-btn" data-sec="maint" id="nav-btn-maint" style="display: none;">7. Maintenance &amp; OTP</button>
          </nav>

          <section class="festive-card adm-card" id="sec-membres">
            <div class="adm-head">
              <div>
                <h2>Membres &amp; adresses mail admin</h2>
                <p class="adm-sub">Gere les comptes, les roles et les adresses de l'equipe.</p>
              </div>
              <button type="button" id="btn-voir-roles" class="btn btn-small">Voir les roles</button>
            </div>

            <div id="roles-simple-box" class="roles-simple-box">
              <strong>Choisis un role :</strong>
              <div class="roles-btn-list" id="roles-btn-list"></div>

              <div id="role-people-box" style="display: none; flex-direction: column; gap: 0.6rem;">
                <strong id="role-people-title">Attribuer le role a :</strong>
                <div class="adm-rows" id="role-people-list"></div>
              </div>
            </div>

            <div class="adm-two">
              <div class="adm-box">
                <h3>Creer une adresse mail admin</h3>
                <form id="mail-form">
                  <div class="form-group">
                    <label for="mail-addr">Adresse ou pseudo mail</label>
                    <input type="text" id="mail-addr" required placeholder="Ex. : leo ou leo@vos-jsp.com">
                  </div>
                  <div class="form-group">
                    <label for="mail-holder">Nom affiche</label>
                    <input type="text" id="mail-holder" required placeholder="Ex. : [ ADMIN ] Leo">
                  </div>
                  <div class="form-group">
                    <label for="mail-uid">UID lie (optionnel)</label>
                    <input type="text" id="mail-uid" placeholder="UID Firebase">
                  </div>
                  <button type="submit" class="btn btn-small">Ajouter</button>
                </form>
                <div class="adm-rows" id="mails-list" style="margin-top: 0.9rem;"></div>
              </div>

              <div class="adm-box">
                <h3>Liste des membres</h3>
                <div class="form-group">
                  <input type="search" id="user-search" placeholder="Chercher un membre...">
                </div>
                <div class="adm-rows" id="users-list"></div>
              </div>
            </div>
          </section>

          <section class="festive-card adm-card" id="sec-actus" style="display: none;">
            <div>
              <h2>Actualites &amp; Propositions</h2>
              <p class="adm-sub">Publie une actualite ou valide les propositions envoyees par les membres.</p>
            </div>

            <div class="adm-two">
              <div class="adm-box">
                <h3>Nouvelle actualite</h3>
                <form id="actu-form">
                  <div class="form-group">
                    <label for="actu-title">Titre</label>
                    <input type="text" id="actu-title" required>
                  </div>
                  <div class="form-group">
                    <label for="actu-cat">Categorie</label>
                    <select id="actu-cat">
                      <option value="Cursus JSP">Cursus JSP</option>
                      <option value="Secourisme">Secourisme</option>
                      <option value="Securite Civile">Securite Civile</option>
                      <option value="Vie de section">Vie de section</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label for="actu-summary">Resume</label>
                    <textarea id="actu-summary" rows="2" required></textarea>
                  </div>
                  <div class="form-group">
                    <label for="actu-body">Texte complet</label>
                    <textarea id="actu-body" rows="4" required></textarea>
                  </div>
                  <button type="submit" class="btn btn-small">Publier</button>
                </form>
              </div>

              <div class="adm-box">
                <h3>Propositions en attente</h3>
                <div class="adm-rows" id="props-list"></div>
                <h3 style="margin-top: 1rem;">Actus en ligne</h3>
                <div class="adm-rows" id="actus-list"></div>
              </div>
            </div>
          </section>

          <section class="festive-card adm-card" id="sec-mod" style="display: none;">
            <div>
              <h2>Forum &amp; Galerie</h2>
              <p class="adm-sub">Modere et supprime les publications inappropriees.</p>
            </div>

            <div class="adm-two">
              <div class="adm-box">
                <h3>Sujets du forum</h3>
                <div class="adm-rows" id="forum-list"></div>
              </div>
              <div class="adm-box">
                <h3>Photos de la galerie</h3>
                <div class="adm-rows" id="gallery-list"></div>
              </div>
            </div>
          </section>

          <section class="festive-card adm-card" id="sec-recrut" style="display: none;">
            <div>
              <h2>Recrutement &amp; Candidatures</h2>
              <p class="adm-sub">Ajoute un poste, ferme un poste quand il est complet et gere les candidatures.</p>
            </div>

            <div class="adm-two">
              <div class="adm-box">
                <h3>Ajouter un poste</h3>
                <form id="role-form">
                  <div class="form-group">
                    <label for="role-title">Titre du poste</label>
                    <input type="text" id="role-title" required placeholder="Ex. : Moderateur">
                  </div>
                  <div class="form-group">
                    <label for="role-desc">Description</label>
                    <textarea id="role-desc" rows="3" required></textarea>
                  </div>
                  <button type="submit" class="btn btn-small">Ajouter le poste</button>
                </form>
                <div class="adm-rows" id="roles-list" style="margin-top: 0.9rem;"></div>
              </div>

              <div class="adm-box">
                <h3>Candidatures recues</h3>
                <div class="adm-rows" id="apps-list"></div>
              </div>
            </div>
          </section>

          <section class="festive-card adm-card" id="sec-forumadmin" style="display: none;">
            <div>
              <span class="ribbon-tag ribbon-gold">Espace prive staff</span>
              <h2 style="margin-top: 0.45rem;">Forum special Admin</h2>
              <p class="adm-sub">Fils de discussion prives entre admins &amp; superadmins, epinglage, statuts et bloc-notes equipe.</p>
            </div>

            <div class="adm-two">
              <div class="adm-box">
                <h3>Nouveau fil admin</h3>
                <form id="admin-forum-form">
                  <div class="form-group">
                    <label for="af-title">Titre du sujet</label>
                    <input type="text" id="af-title" required placeholder="Ex. : Organisation maj Noel / Blocage page">
                  </div>
                  <div class="form-group">
                    <label for="af-channel">Canal / Categorie</label>
                    <select id="af-channel">
                      <option value="Decisions & Reunions">Decisions &amp; Reunions</option>
                      <option value="Technique & Maintenance">Technique &amp; Maintenance</option>
                      <option value="Moderation & Litiges">Moderation &amp; Litiges</option>
                      <option value="Recrutement & Staff">Recrutement &amp; Staff</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label for="af-priority">Priorite / Statut</label>
                    <select id="af-priority">
                      <option value="En cours">En cours</option>
                      <option value="Urgent">Urgent</option>
                      <option value="Resolu">Resolu</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label for="af-body">Message d'ouverture</label>
                    <textarea id="af-body" rows="4" required placeholder="Detaille le sujet pour l'equipe..."></textarea>
                  </div>
                  <button type="submit" class="btn btn-small">Publier le fil</button>
                </form>

                <div style="margin-top: 1.25rem; padding-top: 1rem; border-top: 1px solid var(--border);">
                  <h3>Bloc-notes rapide staff</h3>
                  <div class="form-group">
                    <textarea id="admin-notes-input" rows="3" placeholder="Consignes rapides partagees entre admins..."></textarea>
                  </div>
                  <button type="button" class="btn btn-secondary btn-small" id="btn-save-admin-notes">Enregistrer les notes</button>
                </div>
              </div>

              <div class="adm-box">
                <div class="adm-head" style="margin-bottom: 0.75rem;">
                  <h3 style="margin: 0;">Discussions admin</h3>
                  <select id="af-filter-channel" style="max-width: 210px; padding: 0.42rem 0.65rem; border-radius: 10px; border: 1px solid rgba(255,255,255,0.14); background: var(--surface-2); font-size: 0.8rem;">
                    <option value="ALL">Tous les canaux</option>
                    <option value="Decisions & Reunions">Decisions &amp; Reunions</option>
                    <option value="Technique & Maintenance">Technique &amp; Maintenance</option>
                    <option value="Moderation & Litiges">Moderation &amp; Litiges</option>
                    <option value="Recrutement & Staff">Recrutement &amp; Staff</option>
                  </select>
                </div>
                <div class="adm-rows" id="admin-forum-list"></div>
              </div>
            </div>
          </section>

          <section class="festive-card adm-card" id="sec-compte" style="display: none;">
            <div>
              <h2>Compte a rebours d'ouverture</h2>
              <p class="adm-sub">Lance, retarde ou stoppe le compte a rebours affiche sur l'accueil.</p>
            </div>

            <div class="adm-two">
              <div class="adm-box">
                <h3>Parametres &amp; message</h3>
                <div class="form-group">
                  <label for="cd-admin-datetime">Date et heure d'ouverture cible</label>
                  <input type="datetime-local" id="cd-admin-datetime">
                </div>
                <div class="form-group">
                  <label for="cd-admin-message">Message d'annonce (optionnel)</label>
                  <textarea id="cd-admin-message" rows="3" placeholder="Ex. : Ouverture reportee a 19h."></textarea>
                </div>
                <div class="adm-actions">
                  <button type="button" class="btn btn-small" id="cd-btn-start">Lancer / Mettre a jour</button>
                  <button type="button" class="btn btn-secondary btn-small" id="cd-btn-delay">Retarder</button>
                  <button type="button" class="btn btn-secondary btn-small" id="cd-btn-stop">Stopper</button>
                </div>
              </div>

              <div class="adm-box">
                <h3>Etat actuel sur l'accueil</h3>
                <div class="cd-preview-box" id="cd-admin-current">Chargement...</div>
              </div>
            </div>
          </section>

          <section class="festive-card adm-card" id="sec-maint" style="display: none;">
            <div>
              <span class="ribbon-tag ribbon-pine">SuperAdmin uniquement</span>
              <h2 style="margin-top: 0.45rem;">Maintenance ciblee (par page ou globale) &amp; OTP</h2>
              <p class="adm-sub">Bloque une ou plusieurs pages precises au lieu de couper tout le site, ou active la maintenance globale.</p>
            </div>

            <div class="adm-two">
              <div class="adm-box">
                <h3>Etat de la maintenance</h3>
                <div class="form-group">
                  <label for="mnt-scope">Portee du blocage</label>
                  <select id="mnt-scope">
                    <option value="pages">Pages selectionnees uniquement</option>
                    <option value="all">Tout le site (globale)</option>
                  </select>
                </div>

                <div class="form-group" id="mnt-pages-group">
                  <label>Pages a mettre en maintenance</label>
                  <div class="page-grid-picks" id="mnt-pages-list"></div>
                  <div class="adm-actions" style="margin-top: 0.55rem;">
                    <button type="button" class="btn btn-secondary btn-small" id="btn-mnt-select-none">Tout decocher</button>
                    <button type="button" class="btn btn-secondary btn-small" id="btn-mnt-save-pages">Appliquer aux pages cochees</button>
                  </div>
                </div>

                <div class="form-group">
                  <label for="mnt-admin-msg">Message affiche sur la page / maintenance</label>
                  <textarea id="mnt-admin-msg" rows="3" placeholder="Message de maintenance..."></textarea>
                </div>

                <div class="adm-actions">
                  <button type="button" class="btn btn-small" id="btn-mnt-on">Activer la maintenance</button>
                  <button type="button" class="btn btn-secondary btn-small" id="btn-mnt-off">Desactiver la maintenance</button>
                </div>
                <div class="cd-preview-box" id="mnt-admin-status" style="margin-top: 0.9rem;">Chargement...</div>
              </div>

              <div class="adm-box">
                <h3>Creer un code OTP a usage unique</h3>
                <form id="otp-create-form">
                  <div class="form-group">
                    <label for="otp-target-login">Identifiant temporaire (prenom.nom)</label>
                    <input type="text" id="otp-target-login" required placeholder="Ex. : leo.pujolas">
                  </div>
                  <div class="form-group">
                    <label for="otp-target-uid">UID concerne (optionnel)</label>
                    <input type="text" id="otp-target-uid" placeholder="UID Firebase">
                  </div>
                  <button type="submit" class="btn btn-small">Generer un OTP unique</button>
                </form>
                <div class="cd-preview-box" id="otp-generated-box" style="display: none; margin-top: 0.85rem;"></div>
                <div class="adm-rows" id="otp-list" style="margin-top: 0.9rem;"></div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>

    <footer>
      <div class="footer-container">
        <div><strong>Jeunes Sapeurs-Pompiers de France</strong> — Espace communautaire independant.</div>
        <div class="footer-links">
          <a href="mentions-legales.html">Mentions legales</a>
          <a href="confidentialite.html">Confidentialite</a>
          <a href="a-propos.html">Contact</a>
        </div>
      </div>
    </footer>
  </div>

  <script>
    (function initSnow() {
      const snowLayer = document.getElementById('snow-layer');
      if (!snowLayer) return;
      for (let i = 0; i < 22; i++) {
        const flake = document.createElement('span');
        flake.className = 'flake';
        const px = 3 + (i % 4) * 1.5;
        flake.style.width = `${px}px`;
        flake.style.height = `${px}px`;
        flake.style.left = `${(i * 4.5) % 100}%`;
        flake.style.animationDuration = `${7 + (i % 6) * 1.5}s`;
        flake.style.animationDelay = `${(i % 5) * -1.3}s`;
        snowLayer.appendChild(flake);
      }
    })();
  </script>

  <script type="module">
    import { auth, db } from './js/firebase-config.js';
    import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
    import {
      collection, doc, addDoc, setDoc, updateDoc, deleteDoc, onSnapshot, query, orderBy, serverTimestamp
    } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

    const alertEl = document.getElementById('adm-alert');
    const deniedEl = document.getElementById('adm-denied');
    const contentEl = document.getElementById('adm-content');
    const roleBadge = document.getElementById('adm-role-badge');

    const kpiUsers = document.getElementById('kpi-users');
    const kpiProps = document.getElementById('kpi-props');
    const kpiApps = document.getElementById('kpi-apps');
    const kpiThreads = document.getElementById('kpi-threads');
    const kpiMnt = document.getElementById('kpi-mnt');

    const navBtns = Array.from(document.querySelectorAll('.adm-nav-btn'));
    const navBtnMaint = document.getElementById('nav-btn-maint');
    const secs = {
      membres: document.getElementById('sec-membres'),
      actus: document.getElementById('sec-actus'),
      mod: document.getElementById('sec-mod'),
      recrut: document.getElementById('sec-recrut'),
      forumadmin: document.getElementById('sec-forumadmin'),
      compte: document.getElementById('sec-compte'),
      maint: document.getElementById('sec-maint')
    };

    const rolesSimpleBox = document.getElementById('roles-simple-box');
    const rolesBtnList = document.getElementById('roles-btn-list');
    const rolePeopleBox = document.getElementById('role-people-box');
    const rolePeopleTitle = document.getElementById('role-people-title');
    const rolePeopleList = document.getElementById('role-people-list');

    const cdDatetimeInput = document.getElementById('cd-admin-datetime');
    const cdMessageInput = document.getElementById('cd-admin-message');
    const cdCurrentBox = document.getElementById('cd-admin-current');

    const mntScopeSelect = document.getElementById('mnt-scope');
    const mntPagesGroup = document.getElementById('mnt-pages-group');
    const mntPagesListEl = document.getElementById('mnt-pages-list');
    const mntAdminMsg = document.getElementById('mnt-admin-msg');
    const mntAdminStatus = document.getElementById('mnt-admin-status');
    const otpGeneratedBox = document.getElementById('otp-generated-box');
    const otpListEl = document.getElementById('otp-list');

    const adminForumListEl = document.getElementById('admin-forum-list');
    const afFilterChannelEl = document.getElementById('af-filter-channel');
    const adminNotesInput = document.getElementById('admin-notes-input');

    const SITE_PAGES = [
      { file: 'index.html', label: 'Accueil & Avent' },
      { file: 'actus.html', label: 'Actualites' },
      { file: 'ressources.html', label: 'Ressources' },
      { file: 'galerie.html', label: 'Galerie' },
      { file: 'forum.html', label: 'Forum' },
      { file: 'proposer.html', label: 'Proposer une idee' },
      { file: 'recrutement.html', label: 'Recrutement' },
      { file: 'a-propos.html', label: 'A propos' },
      { file: 'profil.html', label: 'Profil' },
      { file: 'login.html', label: 'Connexion' }
    ];

    const DEFAULT_ROLES = [
      'Moderateur / Moderatrice',
      'Redacteur / Redactrice Actus',
      'Redacteur Fiches & Cours JSP',
      'Animateur / Staff Discord'
    ];

    let currentUser = null;
    let isSuperAdmin = false;
    let adminLabel = 'Admin';
    let authSub = null;
    let dataSubs = [];
    let chatSubs = {};
    let adminThreadSubs = {};
    let openAppChats = new Set();
    let openAdminThreads = new Set();
    let appMessagesMap = {};
    let adminThreadRepliesMap = {};
    let activeRole = null;
    let selectedMaintPages = new Set();
    let currentMaintScope = 'pages';
    let currentMaintEnabled = false;

    let users = [], mails = [], props = [], actus = [], forum = [], galerie = [], roles = [], apps = [], otps = [], adminThreads = [];

    function notify(msg) {
      alertEl.style.display = 'block';
      alertEl.textContent = msg;
    }

    function refreshKpis() {
      if (kpiUsers) kpiUsers.textContent = String(users.length);
      if (kpiProps) kpiProps.textContent = String(props.length);
      if (kpiApps) kpiApps.textContent = String(apps.length);
      if (kpiThreads) kpiThreads.textContent = String(adminThreads.length);
      if (kpiMnt) {
        if (!currentMaintEnabled) kpiMnt.textContent = 'OFF';
        else if (currentMaintScope === 'all') kpiMnt.textContent = 'GLOBAL';
        else kpiMnt.textContent = `${selectedMaintPages.size} page(s)`;
      }
    }

    function formatAdminPseudo(d, fallback) {
      const raw = (d && (d.prenom || d.pseudo || d.displayName)) || fallback || 'Membre';
      const first = String(raw).replace(/^\s*\[[^\]]+\]\s*/g, '').trim().split(/\s+/)[0] || 'Membre';
      return `[ ADMIN ] ${first}`;
    }

    navBtns.forEach((b) => {
      b.addEventListener('click', () => {
        const key = b.dataset.sec;
        if (key === 'maint' && !isSuperAdmin) return;
        navBtns.forEach((x) => x.classList.toggle('active', x === b));
        Object.entries(secs).forEach(([k, el]) => {
          el.style.display = k === key ? 'flex' : 'none';
        });
      });
    });

    function sanitizeIp(ip) {
      return String(ip || '').trim().replace(/[^a-zA-Z0-9_-]/g, '_');
    }

    function getAllRoles() {
      const s = new Set(DEFAULT_ROLES);
      roles.forEach((r) => { if (r && r.title) s.add(String(r.title).trim()); });
      users.forEach((u) => {
        if (Array.isArray(u.staffRoles)) u.staffRoles.forEach((x) => { if (x) s.add(String(x).trim()); });
      });
      return Array.from(s);
    }

    function renderRolesSimple() {
      const allRoles = getAllRoles();
      rolesBtnList.innerHTML = '';

      allRoles.forEach((rName) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `role-pick-btn ${activeRole === rName ? 'active' : ''}`;
        b.textContent = rName;
        b.addEventListener('click', () => {
          activeRole = rName;
          renderRolesSimple();
        });
        rolesBtnList.appendChild(b);
      });

      if (!activeRole || !allRoles.includes(activeRole)) {
        rolePeopleBox.style.display = 'none';
        return;
      }

      rolePeopleBox.style.display = 'flex';
      rolePeopleTitle.textContent = `Attribuer le role « ${activeRole} » a :`;
      rolePeopleList.innerHTML = '';

      users.forEach((u) => {
        const current = Array.isArray(u.staffRoles) ? u.staffRoles : [];
        const hasIt = current.includes(activeRole);

        const row = document.createElement('label');
        row.className = 'person-check-row';

        const nameSpan = document.createElement('span');
        nameSpan.textContent = u.pseudo || u.email || 'Membre';

        const chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.checked = hasIt;
        chk.addEventListener('change', async () => {
          const next = chk.checked
            ? Array.from(new Set([...current, activeRole]))
            : current.filter((x) => x !== activeRole);
          await updateDoc(doc(db, 'users', u.id), { staffRoles: next });
        });

        row.append(nameSpan, chk);
        rolePeopleList.appendChild(row);
      });
    }

    document.getElementById('btn-voir-roles').addEventListener('click', () => {
      const open = rolesSimpleBox.classList.toggle('open');
      if (open) renderRolesSimple();
    });

    function renderUsers() {
      refreshKpis();
      const box = document.getElementById('users-list');
      const q = (document.getElementById('user-search').value || '').trim().toLowerCase();
      const list = users.filter((u) => {
        if (!q) return true;
        const rTxt = Array.isArray(u.staffRoles) ? u.staffRoles.join(' ') : '';
        return `${u.pseudo || ''} ${u.email || ''} ${u.id || ''} ${u.lastIp || ''} ${u.ip || ''} ${rTxt}`.toLowerCase().includes(q);
      });
      box.innerHTML = '';
      if (!list.length) {
        box.innerHTML = '<div class="adm-empty">Aucun membre.</div>';
        return;
      }
      list.forEach((u) => {
        const role = String(u.role || u.grade || 'membre').toLowerCase();
        const banned = u.banned === true;
        const ip = u.lastIp || u.ip || '';
        const teamRoles = Array.isArray(u.staffRoles) ? u.staffRoles : [];
        const row = document.createElement('div');
        row.className = 'adm-row';

        const top = document.createElement('div');
        top.className = 'adm-row-top';

        const info = document.createElement('div');
        const t = document.createElement('span');
        t.className = 'adm-title';
        t.textContent = `${u.pseudo || 'Membre'} (${u.email || '—'})`;
        const s = document.createElement('span');
        s.className = 'adm-meta';
        s.textContent = `Role : ${role}${teamRoles.length ? ` • ${teamRoles.join(', ')}` : ''}${banned ? ' • BANNI' : ''}${ip ? ` • IP : ${ip}` : ''}`;
        info.append(t, s);

        const acts = document.createElement('div');
        acts.className = 'adm-actions';

        if (isSuperAdmin && u.id !== (currentUser && currentUser.uid)) {
          const roleBtn = document.createElement('button');
          roleBtn.type = 'button';
          roleBtn.className = 'btn btn-secondary btn-small';
          roleBtn.textContent = role === 'admin' ? 'Retrograder' : 'Passer admin';
          roleBtn.addEventListener('click', async () => {
            const next = role === 'admin' ? 'membre' : 'admin';
            await updateDoc(doc(db, 'users', u.id), { role: next, grade: next });
            notify(`Role change : ${next}`);
          });
          acts.appendChild(roleBtn);
        }

        if (!banned) {
          const reasonIn = document.createElement('input');
          reasonIn.type = 'text';
          reasonIn.placeholder = 'Raison du ban';
          reasonIn.style.maxWidth = '165px';
          reasonIn.style.padding = '0.42rem 0.65rem';
          reasonIn.style.borderRadius = '10px';
          reasonIn.style.border = '1px solid rgba(255,255,255,0.14)';
          reasonIn.style.background = 'var(--surface-2)';
          reasonIn.style.color = 'var(--ink)';

          const ipChk = document.createElement('input');
          ipChk.type = 'checkbox';
          const ipLbl = document.createElement('label');
          ipLbl.className = 'adm-check';
          ipLbl.append(ipChk, document.createTextNode('Ban IP'));

          const banBtn = document.createElement('button');
          banBtn.type = 'button';
          banBtn.className = 'btn btn-small';
          banBtn.textContent = 'Bannir';
          banBtn.addEventListener('click', async () => {
            const reason = reasonIn.value.trim();
            if (!reason) {
              notify('Ecris une raison avant de bannir.');
              return;
            }
            const msg = `Madame, Monsieur,\n\nA la suite d'un manquement aux regles du portail (${reason}), votre compte a ete suspendu.\n\nVous pouvez faire une demande via la page Contester si besoin.\n\nCordialement,\nL'equipe.`;
            await updateDoc(doc(db, 'users', u.id), {
              banned: true, banReason: reason, banMessage: msg, bannedAt: serverTimestamp()
            });
            if (ipChk.checked && ip) {
              await setDoc(doc(db, 'banned_ips', sanitizeIp(ip)), {
                ip, uid: u.id, reason, createdAt: serverTimestamp()
              }, { merge: true });
            }
            notify('Membre banni.');
          });
          acts.append(reasonIn, ipLbl, banBtn);
        } else {
          const unbanBtn = document.createElement('button');
          unbanBtn.type = 'button';
          unbanBtn.className = 'btn btn-secondary btn-small';
          unbanBtn.textContent = 'Debannir';
          unbanBtn.addEventListener('click', async () => {
            await updateDoc(doc(db, 'users', u.id), { banned: false, banReason: '', banMessage: '' });
            if (ip) { try { await deleteDoc(doc(db, 'banned_ips', sanitizeIp(ip))); } catch (_) {} }
            notify('Ban retire.');
          });
          acts.appendChild(unbanBtn);
        }

        if (isSuperAdmin && u.id !== (currentUser && currentUser.uid)) {
          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'btn btn-secondary btn-small';
          delBtn.textContent = 'Suppr.';
          delBtn.addEventListener('click', async () => {
            if (!confirm(`Supprimer le profil Firestore de ${u.pseudo || u.email} ?`)) return;
            await deleteDoc(doc(db, 'users', u.id));
            notify('Profil supprime.');
          });
          acts.appendChild(delBtn);
        }

        top.append(info, acts);
        row.appendChild(top);
        box.appendChild(row);
      });
    }

    document.getElementById('user-search').addEventListener('input', renderUsers);

    function renderMails() {
      const box = document.getElementById('mails-list');
      box.innerHTML = '';
      if (!mails.length) {
        box.innerHTML = '<div class="adm-empty">Aucune adresse mail admin.</div>';
        return;
      }
      mails.forEach((m) => {
        const row = document.createElement('div');
        row.className = 'adm-row';
        const top = document.createElement('div');
        top.className = 'adm-row-top';
        const info = document.createElement('div');
        info.innerHTML = `<span class="adm-title">${m.address || m.email || m.id} — ${m.holderName || m.pseudo || ''}</span><span class="adm-meta">${m.uid ? `UID : ${m.uid}` : 'Non lie'}</span>`;
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'btn btn-secondary btn-small';
        del.textContent = 'Suppr.';
        del.addEventListener('click', async () => {
          await deleteDoc(doc(db, 'admin_mailboxes', m.id));
          notify('Adresse supprimee.');
        });
        top.append(info, del);
        row.appendChild(top);
        box.appendChild(row);
      });
    }

    document.getElementById('mail-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      let addr = document.getElementById('mail-addr').value.trim().toLowerCase();
      const holderName = document.getElementById('mail-holder').value.trim();
      const uid = document.getElementById('mail-uid').value.trim();
      if (!addr.includes('@')) addr = `${addr.replace(/[^a-z0-9._-]/g, '')}@vos-jsp.com`;
      await addDoc(collection(db, 'admin_mailboxes'), {
        address: addr, email: addr, holderName, pseudo: holderName, uid, active: true, createdAt: serverTimestamp()
      });
      e.target.reset();
      notify('Adresse mail admin ajoutee.');
    });

    function renderProps() {
      refreshKpis();
      const box = document.getElementById('props-list');
      box.innerHTML = '';
      if (!props.length) {
        box.innerHTML = '<div class="adm-empty">Aucune proposition en attente.</div>';
        return;
      }
      props.forEach((p) => {
        const row = document.createElement('div');
        row.className = 'adm-row';
        const top = document.createElement('div');
        top.className = 'adm-row-top';
        const info = document.createElement('div');
        info.innerHTML = `<span class="adm-title">${p.title || 'Sans titre'}</span><span class="adm-meta">${p.category || 'Actu'} • Par ${p.authorName || 'Membre'}</span>`;
        const acts = document.createElement('div');
        acts.className = 'adm-actions';

        const okBtn = document.createElement('button');
        okBtn.type = 'button';
        okBtn.className = 'btn btn-small';
        okBtn.textContent = 'Publier';
        okBtn.addEventListener('click', async () => {
          await addDoc(collection(db, 'actus'), {
            title: p.title || 'Actualite',
            category: p.category || 'Cursus JSP',
            summary: p.summary || (p.body || '').slice(0, 140),
            body: p.body || p.summary || '',
            authorUid: currentUser.uid,
            createdAt: serverTimestamp()
          });
          await deleteDoc(doc(db, 'propositions', p.id));
          notify('Proposition publiee.');
        });

        const noBtn = document.createElement('button');
        noBtn.type = 'button';
        noBtn.className = 'btn btn-secondary btn-small';
        noBtn.textContent = 'Refuser';
        noBtn.addEventListener('click', async () => {
          await deleteDoc(doc(db, 'propositions', p.id));
          notify('Proposition refusee.');
        });

        acts.append(okBtn, noBtn);
        top.append(info, acts);
        row.appendChild(top);
        box.appendChild(row);
      });
    }

    function renderActus() {
      const box = document.getElementById('actus-list');
      box.innerHTML = '';
      if (!actus.length) {
        box.innerHTML = '<div class="adm-empty">Aucune actu.</div>';
        return;
      }
      actus.forEach((a) => {
        const row = document.createElement('div');
        row.className = 'adm-row';
        const top = document.createElement('div');
        top.className = 'adm-row-top';
        const info = document.createElement('div');
        info.innerHTML = `<span class="adm-title">${a.title || 'Sans titre'}</span><span class="adm-meta">${a.category || ''}</span>`;
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'btn btn-secondary btn-small';
        del.textContent = 'Suppr.';
        del.addEventListener('click', async () => {
          await deleteDoc(doc(db, 'actus', a.id));
          notify('Actu supprimee.');
        });
        top.append(info, del);
        row.appendChild(top);
        box.appendChild(row);
      });
    }

    document.getElementById('actu-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      await addDoc(collection(db, 'actus'), {
        title: document.getElementById('actu-title').value.trim(),
        category: document.getElementById('actu-cat').value,
        summary: document.getElementById('actu-summary').value.trim(),
        body: document.getElementById('actu-body').value.trim(),
        authorUid: currentUser.uid,
        createdAt: serverTimestamp()
      });
      e.target.reset();
      notify('Actualite publiee.');
    });

    function renderMod() {
      const fBox = document.getElementById('forum-list');
      fBox.innerHTML = '';
      if (!forum.length) fBox.innerHTML = '<div class="adm-empty">Aucun sujet.</div>';
      forum.forEach((f) => {
        const row = document.createElement('div');
        row.className = 'adm-row';
        const top = document.createElement('div');
        top.className = 'adm-row-top';
        const info = document.createElement('div');
        info.innerHTML = `<span class="adm-title">${f.title || f.subject || 'Sujet'}</span><span class="adm-meta">Par ${f.authorPseudo || f.authorName || 'Membre'}</span>`;
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'btn btn-secondary btn-small';
        del.textContent = 'Suppr.';
        del.addEventListener('click', async () => {
          await deleteDoc(doc(db, 'forum', f.id));
          notify('Sujet supprime.');
        });
        top.append(info, del);
        row.appendChild(top);
        fBox.appendChild(row);
      });

      const gBox = document.getElementById('gallery-list');
      gBox.innerHTML = '';
      if (!galerie.length) gBox.innerHTML = '<div class="adm-empty">Aucune photo.</div>';
      galerie.forEach((g) => {
        const row = document.createElement('div');
        row.className = 'adm-row';
        const top = document.createElement('div');
        top.className = 'adm-row-top';
        const info = document.createElement('div');
        info.innerHTML = `<span class="adm-title">${g.title || 'Photo'}</span><span class="adm-meta">Par ${g.authorPseudo || g.authorName || 'Membre'}</span>`;
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'btn btn-secondary btn-small';
        del.textContent = 'Suppr.';
        del.addEventListener('click', async () => {
          await deleteDoc(doc(db, 'galerie', g.id));
          notify('Photo supprimee.');
        });
        top.append(info, del);
        row.appendChild(top);
        gBox.appendChild(row);
      });
    }

    function renderRoles() {
      const box = document.getElementById('roles-list');
      box.innerHTML = '';
      if (!roles.length) {
        box.innerHTML = '<div class="adm-empty">Aucun poste.</div>';
        return;
      }
      roles.forEach((r) => {
        const isClosed = r.closed === true;
        const row = document.createElement('div');
        row.className = 'adm-row';
        const top = document.createElement('div');
        top.className = 'adm-row-top';
        const info = document.createElement('div');
        info.innerHTML = `
          <span class="adm-title">${r.title || 'Poste'} ${isClosed ? '• FERME' : '• OUVERT'}</span>
          <span class="adm-meta">${r.description || ''}</span>
        `;
        const acts = document.createElement('div');
        acts.className = 'adm-actions';

        const toggleCloseBtn = document.createElement('button');
        toggleCloseBtn.type = 'button';
        toggleCloseBtn.className = isClosed ? 'btn btn-small' : 'btn btn-secondary btn-small';
        toggleCloseBtn.textContent = isClosed ? 'Reouvrir' : 'Fermer';
        toggleCloseBtn.addEventListener('click', async () => {
          const nextClosed = !isClosed;
          await updateDoc(doc(db, 'recrutement_postes', r.id), { closed: nextClosed });
          notify(nextClosed ? `Poste « ${r.title || 'Poste'} » ferme.` : `Poste « ${r.title || 'Poste'} » reouvert.`);
        });

        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'btn btn-secondary btn-small';
        del.textContent = 'Suppr.';
        del.addEventListener('click', async () => {
          await deleteDoc(doc(db, 'recrutement_postes', r.id));
          notify('Poste supprime.');
        });

        acts.append(toggleCloseBtn, del);
        top.append(info, acts);
        row.appendChild(top);
        box.appendChild(row);
      });
      if (rolesSimpleBox.classList.contains('open')) renderRolesSimple();
    }

    document.getElementById('role-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      await addDoc(collection(db, 'recrutement_postes'), {
        title: document.getElementById('role-title').value.trim(),
        description: document.getElementById('role-desc').value.trim(),
        closed: false,
        createdAt: serverTimestamp()
      });
      e.target.reset();
      notify('Poste ajoute.');
    });

    function ensureAppChatListener(appId) {
      if (chatSubs[appId]) return;
      const qChat = query(collection(db, 'candidatures', appId, 'messages'), orderBy('createdAt', 'asc'));
      chatSubs[appId] = onSnapshot(qChat, (snap) => {
        appMessagesMap[appId] = snap.docs.map((d) => ({ id: d.id, ...(d.data() || {}) }));
        renderApps();
      });
    }

    function renderApps() {
      refreshKpis();
      const box = document.getElementById('apps-list');
      box.innerHTML = '';
      if (!apps.length) {
        box.innerHTML = '<div class="adm-empty">Aucune candidature.</div>';
        return;
      }
      apps.forEach((a) => {
        ensureAppChatListener(a.id);
        const msgs = appMessagesMap[a.id] || [];
        const unread = Number(a.unreadForAdmin) || 0;
        const isChatOpen = openAppChats.has(a.id);
        const candidateName = a.applicantName || a.name || a.pseudo || 'Candidat';
        const roleLabel = a.roleTitle || a.role || 'Poste non precise';
        const jspLabel = a.jspLevel || 'Non precise';

        const row = document.createElement('div');
        row.className = 'adm-row';

        const top = document.createElement('div');
        top.className = 'adm-row-top';

        const info = document.createElement('div');
        info.innerHTML = `
          <span class="adm-title">${candidateName} — ${roleLabel}</span>
          <span class="adm-meta">Contact : ${a.contact || '—'} • Statut : ${a.status || 'en_attente'}</span>
        `;

        const acts = document.createElement('div');
        acts.className = 'adm-actions';

        const accBtn = document.createElement('button');
        accBtn.type = 'button';
        accBtn.className = 'btn btn-small';
        accBtn.textContent = 'Accepter';
        accBtn.addEventListener('click', async () => {
          await updateDoc(doc(db, 'candidatures', a.id), { status: 'acceptee' });
          notify('Candidature acceptee.');
        });

        const refBtn = document.createElement('button');
        refBtn.type = 'button';
        refBtn.className = 'btn btn-secondary btn-small';
        refBtn.textContent = 'Refuser';
        refBtn.addEventListener('click', async () => {
          await updateDoc(doc(db, 'candidatures', a.id), { status: 'refusee' });
          notify('Candidature refusee.');
        });

        const msgBtn = document.createElement('button');
        msgBtn.type = 'button';
        msgBtn.className = 'btn btn-secondary btn-small';
        msgBtn.innerHTML = `Message${unread > 0 ? `<span class="msg-count-badge">${unread}</span>` : ''}`;
        msgBtn.addEventListener('click', async () => {
          if (openAppChats.has(a.id)) {
            openAppChats.delete(a.id);
          } else {
            openAppChats.add(a.id);
            if (unread > 0) {
              await updateDoc(doc(db, 'candidatures', a.id), { unreadForAdmin: 0 });
            }
          }
          renderApps();
        });

        const delAppBtn = document.createElement('button');
        delAppBtn.type = 'button';
        delAppBtn.className = 'btn btn-secondary btn-small';
        delAppBtn.textContent = 'Suppr.';
        delAppBtn.addEventListener('click', async () => {
          if (!confirm(`Supprimer definitivement la candidature de ${candidateName} ?`)) return;
          if (chatSubs[a.id]) {
            chatSubs[a.id]();
            delete chatSubs[a.id];
          }
          openAppChats.delete(a.id);
          await deleteDoc(doc(db, 'candidatures', a.id));
          notify('Candidature supprimee.');
        });

        acts.append(accBtn, refBtn, msgBtn, delAppBtn);
        top.append(info, acts);

        const details = document.createElement('div');
        details.className = 'app-details-box';
        details.innerHTML = `
          <p><strong>Poste :</strong> ${roleLabel}</p>
          <p><strong>Niveau JSP :</strong> ${jspLabel}</p>
          <p><strong>Disponibilites :</strong> ${a.availability || 'Non precise'}</p>
          <p><strong>Motivation :</strong> ${a.motivation || 'Non precise'}</p>
        `;

        row.append(top, details);

        const chatPanel = document.createElement('div');
        chatPanel.className = `app-chat-panel ${isChatOpen ? 'open' : ''}`;

        const chatList = document.createElement('div');
        chatList.className = 'app-chat-messages';
        if (!msgs.length) {
          chatList.innerHTML = '<div class="adm-empty">Aucun message dans cette discussion.</div>';
        } else {
          msgs.forEach((m) => {
            const bubble = document.createElement('div');
            bubble.className = `app-chat-bubble ${m.senderRole === 'admin' ? 'mine' : ''}`;
            const sender = document.createElement('span');
            sender.className = 'app-chat-sender';
            sender.textContent = m.senderName || (m.senderRole === 'admin' ? adminLabel : candidateName);
            const txt = document.createElement('div');
            txt.textContent = m.text || '';
            bubble.append(sender, txt);
            chatList.appendChild(bubble);
          });
        }

        const chatForm = document.createElement('form');
        chatForm.className = 'app-chat-form';
        const chatInput = document.createElement('input');
        chatInput.type = 'text';
        chatInput.required = true;
        chatInput.placeholder = `Repondre a ${candidateName}...`;
        const sendBtn = document.createElement('button');
        sendBtn.type = 'submit';
        sendBtn.className = 'btn btn-small';
        sendBtn.textContent = 'Envoyer';

        chatForm.addEventListener('submit', async (ev) => {
          ev.preventDefault();
          const text = chatInput.value.trim();
          if (!text) return;
          await addDoc(collection(db, 'candidatures', a.id, 'messages'), {
            text,
            senderUid: currentUser.uid,
            senderName: adminLabel,
            senderRole: 'admin',
            createdAt: serverTimestamp()
          });
          await updateDoc(doc(db, 'candidatures', a.id), {
            unreadForApplicant: (Number(a.unreadForApplicant) || 0) + 1,
            unreadForAdmin: 0,
            lastMessageAt: serverTimestamp(),
            lastMessagePreview: text.slice(0, 120)
          });
          chatInput.value = '';
        });

        chatForm.append(chatInput, sendBtn);
        chatPanel.append(chatList, chatForm);
        row.appendChild(chatPanel);
        box.appendChild(row);
      });
    }

    function ensureAdminThreadListener(threadId) {
      if (adminThreadSubs[threadId]) return;
      const qRep = query(collection(db, 'admin_forum', threadId, 'replies'), orderBy('createdAt', 'asc'));
      adminThreadSubs[threadId] = onSnapshot(qRep, (snap) => {
        adminThreadRepliesMap[threadId] = snap.docs.map((d) => ({ id: d.id, ...(d.data() || {}) }));
        renderAdminForum();
      });
    }

    function renderAdminForum() {
      refreshKpis();
      if (!adminForumListEl) return;
      const filterCh = afFilterChannelEl ? afFilterChannelEl.value : 'ALL';

      const sorted = [...adminThreads]
        .filter((t) => filterCh === 'ALL' || (t.channel || 'Decisions & Reunions') === filterCh)
        .sort((a, b) => {
          const pinDiff = (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
          if (pinDiff !== 0) return pinDiff;
          return (Number(b.createdAtMs) || 0) - (Number(a.createdAtMs) || 0);
        });

      adminForumListEl.innerHTML = '';
      if (!sorted.length) {
        adminForumListEl.innerHTML = '<div class="adm-empty">Aucun fil admin dans ce canal.</div>';
        return;
      }

      sorted.forEach((t) => {
        ensureAdminThreadListener(t.id);
        const replies = adminThreadRepliesMap[t.id] || [];
        const isOpen = openAdminThreads.has(t.id);
        const row = document.createElement('div');
        row.className = `adm-row ${t.pinned ? 'is-pinned' : ''}`;

        const top = document.createElement('div');
        top.className = 'adm-row-top';

        const info = document.createElement('div');
        const title = document.createElement('span');
        title.className = 'adm-title';
        title.textContent = `${t.pinned ? '📌 ' : ''}${t.title || 'Sujet staff'}`;

        const meta = document.createElement('span');
        meta.className = 'adm-meta';
        meta.textContent = `${t.channel || 'Decisions & Reunions'} • Statut : ${t.priority || 'En cours'} • Par ${t.authorName || adminLabel} • ${replies.length} reponse(s)`;

        info.append(title, meta);

        const acts = document.createElement('div');
        acts.className = 'adm-actions';

        const pinBtn = document.createElement('button');
        pinBtn.type = 'button';
        pinBtn.className = 'btn btn-secondary btn-small';
        pinBtn.textContent = t.pinned ? 'Desepingler' : 'Epingler';
        pinBtn.addEventListener('click', async () => {
          await updateDoc(doc(db, 'admin_forum', t.id), { pinned: !t.pinned });
        });

        const statusBtn = document.createElement('button');
        statusBtn.type = 'button';
        statusBtn.className = 'btn btn-secondary btn-small';
        statusBtn.textContent = t.priority === 'Resolu' ? 'Rouvrir' : 'Marquer resolu';
        statusBtn.addEventListener('click', async () => {
          const nextP = t.priority === 'Resolu' ? 'En cours' : 'Resolu';
          await updateDoc(doc(db, 'admin_forum', t.id), { priority: nextP });
        });

        const openBtn = document.createElement('button');
        openBtn.type = 'button';
        openBtn.className = 'btn btn-small';
        openBtn.textContent = isOpen ? 'Fermer fil' : `Repondre (${replies.length})`;
        openBtn.addEventListener('click', () => {
          if (openAdminThreads.has(t.id)) openAdminThreads.delete(t.id);
          else openAdminThreads.add(t.id);
          renderAdminForum();
        });

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn btn-secondary btn-small';
        delBtn.textContent = 'Suppr.';
        delBtn.addEventListener('click', async () => {
          if (!confirm('Supprimer ce fil du forum admin ?')) return;
          if (adminThreadSubs[t.id]) {
            adminThreadSubs[t.id]();
            delete adminThreadSubs[t.id];
          }
          openAdminThreads.delete(t.id);
          await deleteDoc(doc(db, 'admin_forum', t.id));
          notify('Fil admin supprime.');
        });

        acts.append(pinBtn, statusBtn, openBtn, delBtn);
        top.append(info, acts);

        const bodyBox = document.createElement('div');
        bodyBox.className = 'app-details-box';
        bodyBox.textContent = t.body || '';

        row.append(top, bodyBox);

        const panel = document.createElement('div');
        panel.className = `app-chat-panel ${isOpen ? 'open' : ''}`;

        const listEl = document.createElement('div');
        listEl.className = 'app-chat-messages';
        if (!replies.length) {
          listEl.innerHTML = '<div class="adm-empty">Aucune reponse pour le moment.</div>';
        } else {
          replies.forEach((r) => {
            const bubble = document.createElement('div');
            bubble.className = 'app-chat-bubble mine';
            const snd = document.createElement('span');
            snd.className = 'app-chat-sender';
            snd.textContent = r.authorName || adminLabel;
            const txt = document.createElement('div');
            txt.textContent = r.text || '';
            bubble.append(snd, txt);
            listEl.appendChild(bubble);
          });
        }

        const repForm = document.createElement('form');
        repForm.className = 'app-chat-form';
        const repInput = document.createElement('input');
        repInput.type = 'text';
        repInput.required = true;
        repInput.placeholder = 'Ecrire une reponse interne au staff...';
        const repSend = document.createElement('button');
        repSend.type = 'submit';
        repSend.className = 'btn btn-small';
        repSend.textContent = 'Poster';

        repForm.addEventListener('submit', async (ev) => {
          ev.preventDefault();
          const txt = repInput.value.trim();
          if (!txt) return;
          await addDoc(collection(db, 'admin_forum', t.id, 'replies'), {
            text: txt,
            authorUid: currentUser.uid,
            authorName: adminLabel,
            createdAtMs: Date.now(),
            createdAt: serverTimestamp()
          });
          repInput.value = '';
        });

        repForm.append(repInput, repSend);
        panel.append(listEl, repForm);
        row.appendChild(panel);

        adminForumListEl.appendChild(row);
      });
    }

    document.getElementById('admin-forum-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = document.getElementById('af-title').value.trim();
      const channel = document.getElementById('af-channel').value;
      const priority = document.getElementById('af-priority').value;
      const body = document.getElementById('af-body').value.trim();
      if (!title || !body) return;

      await addDoc(collection(db, 'admin_forum'), {
        title,
        channel,
        priority,
        body,
        pinned: false,
        authorUid: currentUser.uid,
        authorName: adminLabel,
        createdAtMs: Date.now(),
        createdAt: serverTimestamp()
      });

      e.target.reset();
      notify('Nouveau fil publie dans le Forum Admin.');
    });

    if (afFilterChannelEl) {
      afFilterChannelEl.addEventListener('change', renderAdminForum);
    }

    document.getElementById('btn-save-admin-notes').addEventListener('click', async () => {
      const notes = adminNotesInput ? adminNotesInput.value : '';
      await setDoc(doc(db, 'site_config', 'admin_notes'), {
        text: notes,
        updatedBy: adminLabel,
        updatedAt: serverTimestamp()
      }, { merge: true });
      notify('Bloc-notes staff enregistre.');
    });

    function toDatetimeLocalValue(ms) {
      if (!ms) return '';
      const d = new Date(Number(ms));
      if (Number.isNaN(d.getTime())) return '';
      const pad = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    function renderCountdownAdmin(data) {
      const d = data || {};
      const status = d.status || 'stopped';
      const targetMs = Number(d.targetAtMs) || 0;
      const msg = d.message || '';
      const statusLabel = status === 'running' ? 'En cours' : (status === 'delayed' ? 'Retarde' : 'Stoppe');
      const dateStr = targetMs
        ? new Date(targetMs).toLocaleString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })
        : 'Aucune date definie';

      cdCurrentBox.innerHTML = `
        <strong>Statut :</strong> ${statusLabel}<br>
        <strong>Echeance cible :</strong> ${dateStr}<br>
        <strong>Message actif :</strong> ${msg ? msg : 'Message par defaut selon le statut'}
      `;
    }

    async function saveCountdownState(nextStatus) {
      const rawDt = cdDatetimeInput.value;
      const parsedMs = rawDt ? new Date(rawDt).getTime() : 0;
      const customMsg = cdMessageInput.value.trim();

      if ((nextStatus === 'running' || nextStatus === 'delayed') && (!parsedMs || Number.isNaN(parsedMs))) {
        notify('Choisis une date et heure valide pour lancer ou retarder le compte a rebours.');
        return;
      }

      const payload = {
        status: nextStatus,
        targetAtMs: parsedMs || null,
        message: customMsg,
        updatedBy: currentUser.uid,
        updatedAtMs: Date.now(),
        updatedAt: serverTimestamp()
      };

      await setDoc(doc(db, 'site_config', 'countdown'), payload, { merge: true });
      const labelMap = {
        running: 'Compte a rebours lance / mis a jour.',
        delayed: 'Compte a rebours marque comme retarde.',
        stopped: 'Compte a rebours stoppe.'
      };
      notify(labelMap[nextStatus] || 'Compte a rebours mis a jour.');
    }

    document.getElementById('cd-btn-start').addEventListener('click', () => saveCountdownState('running'));
    document.getElementById('cd-btn-delay').addEventListener('click', () => saveCountdownState('delayed'));
    document.getElementById('cd-btn-stop').addEventListener('click', () => saveCountdownState('stopped'));

    function renderPageCheckboxes() {
      if (!mntPagesListEl) return;
      mntPagesListEl.innerHTML = '';
      SITE_PAGES.forEach((p) => {
        const lbl = document.createElement('label');
        lbl.className = 'page-pick-card';

        const chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.checked = selectedMaintPages.has(p.file);
        chk.addEventListener('change', () => {
          if (chk.checked) selectedMaintPages.add(p.file);
          else selectedMaintPages.delete(p.file);
        });

        const txt = document.createElement('span');
        txt.textContent = p.label;

        lbl.append(chk, txt);
        mntPagesListEl.appendChild(lbl);
      });
    }

    function syncScopeVisibility() {
      if (!mntScopeSelect || !mntPagesGroup) return;
      const isGlobal = mntScopeSelect.value === 'all';
      mntPagesGroup.style.display = isGlobal ? 'none' : 'block';
    }

    if (mntScopeSelect) {
      mntScopeSelect.addEventListener('change', () => {
        currentMaintScope = mntScopeSelect.value;
        syncScopeVisibility();
      });
    }

    document.getElementById('btn-mnt-select-none').addEventListener('click', () => {
      selectedMaintPages.clear();
      renderPageCheckboxes();
    });

    function generateOneTimeOtpCode() {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let a = '';
      let b = '';
      for (let i = 0; i < 4; i++) a += chars[Math.floor(Math.random() * chars.length)];
      for (let i = 0; i < 4; i++) b += chars[Math.floor(Math.random() * chars.length)];
      return `JSP-${a}-${b}`;
    }

    function renderMaintenanceAdmin(data) {
      const d = data || {};
      const enabled = d.enabled === true;
      const scope = d.scope === 'all' ? 'all' : 'pages';
      const lockedPages = Array.isArray(d.pages) ? d.pages : [];

      currentMaintEnabled = enabled;
      currentMaintScope = scope;
      selectedMaintPages = new Set(lockedPages);

      if (mntScopeSelect) mntScopeSelect.value = scope;
      syncScopeVisibility();
      renderPageCheckboxes();
      refreshKpis();

      const pagesLabel = lockedPages.length ? lockedPages.join(', ') : 'Aucune page selectionnee';
      mntAdminStatus.innerHTML = `
        <strong>Etat :</strong> ${enabled ? 'MAINTENANCE ACTIVEE' : 'SITE / PAGES ACCESSIBLES'}<br>
        <strong>Mode :</strong> ${scope === 'all' ? 'Tout le site (globale)' : 'Par page'}<br>
        <strong>Pages bloquees :</strong> ${scope === 'all' ? 'Toutes les pages' : pagesLabel}<br>
        <strong>Message :</strong> ${d.message || 'Message par defaut'}
      `;
    }

    async function persistMaintenanceConfig(forceEnabled) {
      if (!isSuperAdmin) return;
      const nextEnabled = typeof forceEnabled === 'boolean' ? forceEnabled : currentMaintEnabled;
      const scope = mntScopeSelect ? mntScopeSelect.value : 'pages';
      const pagesArr = Array.from(selectedMaintPages);
      const msg = mntAdminMsg.value.trim() || "Maintenance en cours sur cette page. Merci de patienter.";

      await setDoc(doc(db, 'site_config', 'maintenance'), {
        enabled: nextEnabled,
        scope,
        pages: pagesArr,
        message: msg,
        updatedBy: currentUser.uid,
        updatedAt: serverTimestamp()
      }, { merge: true });
    }

    document.getElementById('btn-mnt-save-pages').addEventListener('click', async () => {
      await persistMaintenanceConfig(true);
      notify('Liste des pages en maintenance mise a jour.');
    });

    document.getElementById('btn-mnt-on').addEventListener('click', async () => {
      await persistMaintenanceConfig(true);
      notify('Maintenance ACTIVEE.');
    });

    document.getElementById('btn-mnt-off').addEventListener('click', async () => {
      await persistMaintenanceConfig(false);
      notify('Maintenance DESACTIVEE.');
    });

    function renderOtpsList() {
      otpListEl.innerHTML = '';
      if (!otps.length) {
        otpListEl.innerHTML = '<div class="adm-empty">Aucun code OTP genere.</div>';
        return;
      }
      otps.forEach((o) => {
        const row = document.createElement('div');
        row.className = 'adm-row';
        const top = document.createElement('div');
        top.className = 'adm-row-top';
        const info = document.createElement('div');
        info.innerHTML = `
          <span class="adm-title">${o.loginId || '—'} • <code>${o.otpCode || '—'}</code></span>
          <span class="adm-meta">${o.used ? 'Deja utilise' : 'Valide (1 usage)'}</span>
        `;
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'btn btn-secondary btn-small';
        del.textContent = 'Suppr.';
        del.addEventListener('click', async () => {
          await deleteDoc(doc(db, 'maintenance_otps', o.id));
          notify('Code OTP supprime.');
        });
        top.append(info, del);
        row.appendChild(top);
        otpListEl.appendChild(row);
      });
    }

    document.getElementById('otp-create-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!isSuperAdmin) return;
      const loginId = document.getElementById('otp-target-login').value.trim().toLowerCase();
      const targetUid = document.getElementById('otp-target-uid').value.trim();
      const otpCode = generateOneTimeOtpCode();

      await addDoc(collection(db, 'maintenance_otps'), {
        loginId,
        otpCode,
        targetUid,
        used: false,
        createdBy: currentUser.uid,
        createdAt: serverTimestamp()
      });

      otpGeneratedBox.style.display = 'block';
      otpGeneratedBox.innerHTML = `
        <strong>Code OTP a usage unique cree :</strong><br>
        Identifiant : <code>${loginId}</code><br>
        Mot de passe OTP : <code>${otpCode}</code><br>
        <small>Usage unique : inutilisable des la premiere connexion.</small>
      `;
      e.target.reset();
      notify(`OTP genere pour ${loginId}.`);
    });

    function clearListeners() {
      dataSubs.forEach((fn) => { try { fn(); } catch (_) {} });
      dataSubs = [];
      Object.values(chatSubs).forEach((fn) => { try { fn(); } catch (_) {} });
      chatSubs = {};
      Object.values(adminThreadSubs).forEach((fn) => { try { fn(); } catch (_) {} });
      adminThreadSubs = {};
      appMessagesMap = {};
      adminThreadRepliesMap = {};
    }

    function startListeners() {
      clearListeners();
      dataSubs.push(onSnapshot(collection(db, 'users'), (s) => {
        users = s.docs.map((d) => ({ id: d.id, ...(d.data() || {}) }));
        renderUsers();
        if (rolesSimpleBox.classList.contains('open')) renderRolesSimple();
      }));
      dataSubs.push(onSnapshot(collection(db, 'admin_mailboxes'), (s) => {
        mails = s.docs.map((d) => ({ id: d.id, ...(d.data() || {}) }));
        renderMails();
      }));
      dataSubs.push(onSnapshot(collection(db, 'propositions'), (s) => {
        props = s.docs.map((d) => ({ id: d.id, ...(d.data() || {}) }));
        renderProps();
      }));
      dataSubs.push(onSnapshot(collection(db, 'actus'), (s) => {
        actus = s.docs.map((d) => ({ id: d.id, ...(d.data() || {}) }));
        renderActus();
      }));
      dataSubs.push(onSnapshot(collection(db, 'forum'), (s) => {
        forum = s.docs.map((d) => ({ id: d.id, ...(d.data() || {}) }));
        renderMod();
      }));
      dataSubs.push(onSnapshot(collection(db, 'galerie'), (s) => {
        galerie = s.docs.map((d) => ({ id: d.id, ...(d.data() || {}) }));
        renderMod();
      }));
      dataSubs.push(onSnapshot(collection(db, 'recrutement_postes'), (s) => {
        roles = s.docs.map((d) => ({ id: d.id, ...(d.data() || {}) }));
        renderRoles();
      }));
      dataSubs.push(onSnapshot(collection(db, 'candidatures'), (s) => {
        apps = s.docs.map((d) => ({ id: d.id, ...(d.data() || {}) }));
        renderApps();
      }));
      dataSubs.push(onSnapshot(collection(db, 'admin_forum'), (s) => {
        adminThreads = s.docs.map((d) => ({ id: d.id, ...(d.data() || {}) }));
        renderAdminForum();
      }));
      dataSubs.push(onSnapshot(doc(db, 'site_config', 'admin_notes'), (snap) => {
        if (snap.exists() && adminNotesInput && document.activeElement !== adminNotesInput) {
          adminNotesInput.value = (snap.data() || {}).text || '';
        }
      }));
      dataSubs.push(onSnapshot(doc(db, 'site_config', 'countdown'), (snap) => {
        const d = snap.exists() ? (snap.data() || {}) : {};
        if (d.targetAtMs && !cdDatetimeInput.value) {
          cdDatetimeInput.value = toDatetimeLocalValue(d.targetAtMs);
        }
        if (typeof d.message === 'string' && !cdMessageInput.value && d.message) {
          cdMessageInput.value = d.message;
        }
        renderCountdownAdmin(d);
      }));

      if (isSuperAdmin) {
        dataSubs.push(onSnapshot(doc(db, 'site_config', 'maintenance'), (snap) => {
          const d = snap.exists() ? (snap.data() || {}) : {};
          if (typeof d.message === 'string' && !mntAdminMsg.value && d.message) {
            mntAdminMsg.value = d.message;
          }
          renderMaintenanceAdmin(d);
        }));
        dataSubs.push(onSnapshot(collection(db, 'maintenance_otps'), (s) => {
          otps = s.docs.map((d) => ({ id: d.id, ...(d.data() || {}) }));
          renderOtpsList();
        }));
      }
    }

    async function doLogout() {
      clearListeners();
      await signOut(auth);
      window.location.replace('login.html');
    }

    document.getElementById('adm-logout').addEventListener('click', doLogout);

    onAuthStateChanged(auth, (user) => {
      if (authSub) { authSub(); authSub = null; }
      clearListeners();

      if (!user) {
        currentUser = null;
        isSuperAdmin = false;
        navBtnMaint.style.display = 'none';
        deniedEl.style.display = 'flex';
        contentEl.style.display = 'none';
        return;
      }

      currentUser = user;
      const fallback = user.displayName || (user.email ? user.email.split('@')[0] : 'Membre');

      authSub = onSnapshot(doc(db, 'users', user.uid), (snap) => {
        const d = snap.exists() ? (snap.data() || {}) : {};
        if (d.banned === true) {
          window.location.replace('ban.html');
          return;
        }
        const r = String(d.role || d.grade || 'membre').toLowerCase();
        const isAdmin = r === 'admin' || r === 'superadmin';
        isSuperAdmin = r === 'superadmin';
        adminLabel = isAdmin ? formatAdminPseudo(d, fallback) : (d.pseudo || fallback);
        navBtnMaint.style.display = isSuperAdmin ? 'block' : 'none';

        if (!isSuperAdmin && secs.maint.style.display !== 'none') {
          navBtns[0].click();
        }

        if (!isAdmin) {
          deniedEl.style.display = 'flex';
          contentEl.style.display = 'none';
          return;
        }

        roleBadge.textContent = isSuperAdmin ? 'superadmin' : 'admin';
        deniedEl.style.display = 'none';
        contentEl.style.display = 'flex';
        startListeners();
      });
    });
  </script>
</body>
</html>
