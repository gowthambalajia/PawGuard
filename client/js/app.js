// ═══════════════════════════════════════════════════════════════════════════
// PAWGUARD — app.js  |  Shared utilities, auth, navigation
// ═══════════════════════════════════════════════════════════════════════════

const API_BASE = 'http://localhost:5000/api';

// ─── Auth State (cached after first check) ───────────────────────────────────
let _authState = null;

async function getAuthState() {
  if (_authState !== null) return _authState;
  try {
    const res  = await fetch(`${API_BASE}/auth/me`, { credentials: 'include' });
    const data = await res.json();
    _authState = data.loggedIn ? data.user : null;
    return _authState;
  } catch {
    _authState = null;
    return null;
  }
}

// ─── Logout ───────────────────────────────────────────────────────────────────
async function doLogout() {
  await fetch(`${API_BASE}/auth/logout`, { method: 'POST', credentials: 'include' });
  _authState = null;
  window.location.href = 'login.html';
}

// ─── Redirect to login if not authenticated ───────────────────────────────────
async function requireAuth() {
  const user = await getAuthState();
  if (!user) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

// ─── Toast notifications ──────────────────────────────────────────────────────
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || icons.info}</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3600);
}

// ─── Fetch wrapper (JSON, with credentials) ───────────────────────────────────
async function apiFetch(endpoint, options = {}) {
  const res  = await fetch(`${API_BASE}${endpoint}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await res.json();
  if (res.status === 401) {
    window.location.href = 'login.html';
    throw new Error('Unauthorized');
  }
  if (!res.ok) throw new Error(data.message || 'API error');
  return data;
}

// ─── Render card meta item ────────────────────────────────────────────────────
function metaItem(icon, text) {
  if (!text) return '';
  return `<div class="card-meta-item"><span class="icon">${icon}</span><span>${text}</span></div>`;
}

// ─── Build Navbar HTML ────────────────────────────────────────────────────────
async function getNavbarHTML() {
  const user = await getAuthState();
  const authSection = user
    ? `<li class="nav-user">👤 <strong>${user.username}</strong></li>
       <li><button class="btn btn-outline-sm" onclick="doLogout()">Logout</button></li>`
    : `<li><a href="login.html" class="btn btn-primary btn-sm">Login</a></li>`;

  return `
  <nav class="navbar">
    <div class="nav-inner">
      <a href="index.html" class="nav-logo">🐾 Paw<span>Guard</span></a>
      <ul class="nav-links" id="navLinks">
        <li><a href="index.html">Home</a></li>
        <li><a href="emergency.html" class="nav-emergency">🚨 Emergency</a></li>
        <li><a href="pets.html">🐾 Pets</a></li>
        <li><a href="boarding.html">🏠 Boarding</a></li>
        <li><a href="vet.html">🏥 Vets</a></li>
        <li><a href="trusts.html">🌿 Trusts</a></li>
        ${authSection}
      </ul>
      <button class="hamburger" id="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>`;
}

// ─── Build Footer HTML ────────────────────────────────────────────────────────
function getFooterHTML() {
  return `
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <div class="logo">🐾 PawGuard</div>
        <p>AI-Assisted Centralized Web Application for Animal Emergency Response and Care Services.</p>
      </div>
      <div class="footer-col">
        <h5>Services</h5>
        <a href="emergency.html">Emergency Help</a>
        <a href="boarding.html">Pet Boarding</a>
        <a href="pets.html">Pet Listings</a>
        <a href="vet.html">Vet Clinics</a>
      </div>
      <div class="footer-col">
        <h5>Resources</h5>
        <a href="trusts.html">Animal Trusts</a>
        <a href="emergency.html">First Aid Guide</a>
      </div>
      <div class="footer-col">
        <h5>Helplines</h5>
        <a href="tel:+914428351120">Blue Cross: 044-28351120</a>
        <a href="tel:1962">Animal Helpline: 1962</a>
        <a href="tel:+914424619000">PFA: 044-24619000</a>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2025 PawGuard. Built with ❤️ for animals. Final Year CS Project.</p>
    </div>
  </footer>`;
}

// ─── Inject nav + footer ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  const navPlaceholder    = document.getElementById('navbar-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');

  if (navPlaceholder) {
    const navHTML = await getNavbarHTML();
    navPlaceholder.outerHTML = navHTML;

    // Active link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
      if (link.getAttribute('href') === currentPage) link.classList.add('active');
    });

    // Hamburger
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('navLinks');
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
    }
  }

  if (footerPlaceholder) {
    footerPlaceholder.outerHTML = getFooterHTML();
  }
});
