// ═══════════════════════════════════════════════════════════════════════════
// PAWGUARD — chatbot.js  |  Rule-based navigation chatbot (auth-aware)
// ═══════════════════════════════════════════════════════════════════════════

(function () {
  'use strict';

  /* ── Protected pages ─────────────────────────────────────────────────── */
  const PROTECTED_KEYWORDS = ['pet', 'adopt', 'vet', 'clinic', 'boarding', 'trust', 'ngo', 'shelter'];

  /* ── Knowledge base ──────────────────────────────────────────────────── */
  const KB = [
    {
      patterns: ['emergency', 'accident', 'injured', 'hurt', 'help', 'sos', 'rescue', 'road', 'blood'],
      response: '🚨 <strong>Emergency?</strong> Call Blue Cross immediately!<br><a href="tel:+914428351120">📞 044-28351120</a><br><br>The <a href="emergency.html">Emergency Page</a> is always accessible — no login needed!',
      requiresLogin: false,
    },
    {
      patterns: ['buy pet', 'sell pet', 'adopt', 'adoption', 'pet listing', 'puppy', 'kitten', 'available pets', 'pet shop'],
      response: '🐾 Browse verified vendor listings on the <a href="pets.html">Pets Page</a>. All sellers are licensed vendors.',
      requiresLogin: true,
    },
    {
      patterns: ['vet', 'veterinary', 'doctor', 'clinic', 'hospital', 'treatment', 'medicine', 'checkup', 'vaccination'],
      response: '🏥 Find trusted vet clinics and pet stores on the <a href="vet.html">Vet & Pet Stores</a> page. Filter by city!',
      requiresLogin: true,
    },
    {
      patterns: ['trust', 'ngo', 'welfare', 'organisation', 'organization', 'charity', 'foundation', 'donate'],
      response: '🌿 Discover verified animal welfare organizations on the <a href="trusts.html">Trusts & NGOs</a> page.',
      requiresLogin: true,
    },
    {
      patterns: ['boarding', 'daycare', 'care center', 'shelter', 'leave pet', 'temporary stay', 'kennel'],
      response: '🏠 Find boarding centres and shelters on the <a href="boarding.html">Boarding Page</a>. Filter by city for results near you!',
      requiresLogin: true,
    },
    {
      patterns: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'namaste', 'vanakkam'],
      response: '👋 Hello! I\'m <strong>PawBot</strong>, PawGuard\'s assistant.<br><br>I can help with:<br>• 🚨 Emergency help (no login needed)<br>• 🐾 Pet listings<br>• 🏥 Vet clinics<br>• 🏠 Boarding centers<br>• 🌿 Animal trusts<br><br>Just tell me what you need!',
      requiresLogin: false,
    },
    {
      patterns: ['helpline', 'number', 'contact', 'call', 'phone'],
      response: '📞 <strong>Key Helplines:</strong><br>• Blue Cross: <a href="tel:+914428351120">044-28351120</a><br>• Animal Helpline: <a href="tel:1962">1962</a><br>• PFA Chennai: <a href="tel:+914424619000">044-24619000</a>',
      requiresLogin: false,
    },
    {
      patterns: ['stray', 'street dog', 'street cat', 'abandoned', 'lost animal'],
      response: '🐕 For stray or abandoned animals:<br>1. Keep a safe distance<br>2. Call Blue Cross: <a href="tel:+914428351120">044-28351120</a><br>3. Visit <a href="emergency.html">Emergency Page</a> for instructions.',
      requiresLogin: false,
    },
    {
      patterns: ['login', 'sign in', 'register', 'account', 'password'],
      response: '🔐 You can <a href="login.html">login or create an account</a> to access pet listings, vet clinics, boarding centers, and trusts pages.',
      requiresLogin: false,
    },
    {
      patterns: ['thanks', 'thank you', 'ok', 'okay', 'great', 'bye', 'goodbye'],
      response: '🐾 Happy to help! PawGuard is here 24/7 for animals and their humans. Stay safe! 💚',
      requiresLogin: false,
    },
  ];

  const QUICK_REPLIES = ['🚨 Emergency', '🐾 Adopt a pet', '🏥 Vet clinic', '🏠 Boarding', '🌿 NGOs'];

  let isOpen = false;
  let messageCount = 0;
  let userLoggedIn = false; // will be updated

  const fab      = document.getElementById('chatFab');
  const window_  = document.getElementById('chatWindow');
  const closeBtn = document.getElementById('chatClose');
  const messages = document.getElementById('chatMessages');
  const input    = document.getElementById('chatInput');
  const sendBtn  = document.getElementById('chatSend');
  const quickRepliesContainer = document.getElementById('quickReplies');

  if (!fab || !window_) return;

  // Check login state
  (async () => {
    if (typeof getAuthState === 'function') {
      const user = await getAuthState();
      userLoggedIn = !!user;
    }
  })();

  QUICK_REPLIES.forEach(label => {
    const btn = document.createElement('button');
    btn.className = 'quick-reply';
    btn.textContent = label;
    btn.addEventListener('click', () => sendMessage(label.replace(/^\S+\s/, '')));
    quickRepliesContainer.appendChild(btn);
  });

  fab.addEventListener('click', () => toggleChat());
  closeBtn.addEventListener('click', () => toggleChat(false));

  function toggleChat(forceState) {
    isOpen = forceState !== undefined ? forceState : !isOpen;
    window_.classList.toggle('open', isOpen);
    if (isOpen) {
      const badge = fab.querySelector('.badge');
      if (badge) badge.remove();
    }
    if (isOpen && messageCount === 0) {
      setTimeout(() => {
        appendMessage('bot', '👋 Hi! I\'m <strong>PawBot</strong>. How can I help you today?');
      }, 200);
    }
  }

  sendBtn.addEventListener('click', () => sendMessage(input.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(input.value); });

  function sendMessage(text) {
    text = text.trim();
    if (!text) return;
    appendMessage('user', text);
    input.value = '';
    messageCount++;
    const typingId = showTyping();
    setTimeout(() => {
      removeTyping(typingId);
      const response = getResponse(text.toLowerCase());
      appendMessage('bot', response);
    }, 600 + Math.random() * 400);
  }

  function getResponse(userText) {
    for (const rule of KB) {
      for (const pattern of rule.patterns) {
        if (userText.includes(pattern)) {
          // If the page requires login and user is not logged in, redirect
          if (rule.requiresLogin && !userLoggedIn) {
            return `🔐 That feature requires you to be logged in.<br><br><a href="login.html" style="background:#2d6a2d;color:#fff;padding:8px 16px;border-radius:6px;text-decoration:none;font-weight:600;">👉 Login / Register</a><br><br>The <a href="emergency.html">Emergency Page</a> is always accessible without login.`;
          }
          return rule.response;
        }
      }
    }
    return `🤔 I didn't quite catch that. Try asking about:<br>• <strong>emergency</strong> – immediate help<br>• <strong>vet</strong> – clinics near you<br>• <strong>boarding</strong> – pet care centers<br>• <strong>adopt</strong> – pet listings<br>• <strong>trusts</strong> – welfare NGOs`;
  }

  function appendMessage(sender, html) {
    const div = document.createElement('div');
    div.className = `chat-msg ${sender}`;
    div.innerHTML = html;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function showTyping() {
    const id  = 'typing-' + Date.now();
    const div = document.createElement('div');
    div.className = 'chat-msg bot';
    div.id = id;
    div.innerHTML = '<span style="letter-spacing:3px">•••</span>';
    div.style.opacity = '0.6';
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return id;
  }

  function removeTyping(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  }
})();
