/* ======================================================
   SKYGATE AIRPORT — AUTH PAGE JAVASCRIPT
   Tab switching, validation, animations, and interactivity
====================================================== */

// ============================================================
// 1. GENERATE STARS IN THE BACKGROUND
// ============================================================
(function generateStars() {
  const container = document.getElementById('stars');
  const count = 120;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    const size = Math.random() * 2.5 + 0.5;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const dur = (Math.random() * 4 + 3).toFixed(1) + 's';
    const delay = (Math.random() * 5).toFixed(1) + 's';
    const minOp = (Math.random() * 0.3 + 0.1).toFixed(2);
    const maxOp = (Math.random() * 0.5 + 0.5).toFixed(2);
    star.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      top: ${y}%;
      --dur: ${dur};
      --delay: ${delay};
      --min-op: ${minOp};
      --max-op: ${maxOp};
    `;
    container.appendChild(star);
  }
})();

// ============================================================
// 2. TAB SWITCHER
// ============================================================
let currentTab = 'login';

function switchTab(tab) {
  if (tab === currentTab) return;
  currentTab = tab;

  const slider = document.getElementById('formsSlider');
  const indicator = document.getElementById('tabIndicator');
  const loginBtn = document.getElementById('loginTab');
  const regBtn = document.getElementById('registerTab');

  if (tab === 'register') {
    slider.classList.add('slide-right');
    indicator.classList.add('slide-right');
    loginBtn.classList.remove('active');
    regBtn.classList.add('active');
  } else {
    slider.classList.remove('slide-right');
    indicator.classList.remove('slide-right');
    regBtn.classList.remove('active');
    loginBtn.classList.add('active');
  }

  // Scroll the card into view on mobile
  document.getElementById('authCard').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ============================================================
// 3. TOGGLE PASSWORD VISIBILITY
// ============================================================
function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';

  const eyeOpen = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
  const eyeClosed = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
  btn.innerHTML = isHidden ? eyeClosed : eyeOpen;
}

// ============================================================
// 4. PASSWORD STRENGTH CHECKER
// ============================================================
function checkPasswordStrength(pw) {
  const fill = document.getElementById('pwFill');
  const label = document.getElementById('pwLabel');

  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;

  const levels = [
    { pct: '0%', color: 'transparent', text: 'Enter a password' },
    { pct: '25%', color: '#f87171', text: 'Weak' },
    { pct: '50%', color: '#fbbf24', text: 'Fair' },
    { pct: '75%', color: '#60a5fa', text: 'Good' },
    { pct: '100%', color: '#34d399', text: 'Strong ✓' },
  ];

  const lvl = pw.length === 0 ? levels[0] : levels[score];
  fill.style.width = lvl.pct;
  fill.style.backgroundColor = lvl.color;
  label.textContent = lvl.text;
  label.style.color = lvl.color === 'transparent' ? 'var(--text-muted)' : lvl.color;
}

// ============================================================
// 5. TOAST NOTIFICATION
// ============================================================
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  const msg = document.getElementById('toastMsg');
  const icon = document.getElementById('toastIcon');

  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  icon.textContent = icons[type] || icons.info;
  msg.textContent = message;

  toast.className = `toast ${type}`;
  toast.classList.add('show');

  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ============================================================
// 6. FORM VALIDATION HELPERS
// ============================================================
function setError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input) input.classList.add('invalid');
  if (input) input.classList.remove('valid');
  if (error) error.textContent = message;
}

function clearError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input) input.classList.remove('invalid');
  if (input) input.classList.add('valid');
  if (error) error.textContent = '';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Real-time input validation
document.getElementById('loginEmail').addEventListener('blur', function () {
  if (!this.value) return;
  if (isValidEmail(this.value)) clearError('loginEmail', 'loginEmailError');
  else setError('loginEmail', 'loginEmailError', 'Please enter a valid email address');
});

document.getElementById('loginPassword').addEventListener('blur', function () {
  if (!this.value) return;
  if (this.value.length >= 6) clearError('loginPassword', 'loginPasswordError');
  else setError('loginPassword', 'loginPasswordError', 'Password must be at least 6 characters');
});

document.getElementById('regEmail').addEventListener('blur', function () {
  if (!this.value) return;
  if (isValidEmail(this.value)) clearError('regEmail', 'regEmailError');
  else setError('regEmail', 'regEmailError', 'Please enter a valid email address');
});

document.getElementById('regPassword').addEventListener('blur', function () {
  if (!this.value) return;
  if (this.value.length >= 8) clearError('regPassword', 'regPasswordError');
  else setError('regPassword', 'regPasswordError', 'Password must be at least 8 characters');
});

document.getElementById('regConfirmPassword').addEventListener('blur', function () {
  if (!this.value) return;
  const pw = document.getElementById('regPassword').value;
  if (this.value === pw) clearError('regConfirmPassword', 'confirmPasswordError');
  else setError('regConfirmPassword', 'confirmPasswordError', 'Passwords do not match');
});

// ============================================================
// 7. LOGIN FORM HANDLER
// ============================================================
function handleLogin(e) {
  e.preventDefault();
  let valid = true;

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  // Validate
  if (!email || !isValidEmail(email)) {
    setError('loginEmail', 'loginEmailError', 'Please enter a valid email address');
    valid = false;
  } else {
    clearError('loginEmail', 'loginEmailError');
  }

  if (!password || password.length < 6) {
    setError('loginPassword', 'loginPasswordError', 'Password must be at least 6 characters');
    valid = false;
  } else {
    clearError('loginPassword', 'loginPasswordError');
  }

  if (!valid) return;

  // Simulate loading
  const btn = document.getElementById('loginBtn');
  btn.classList.add('loading');
  btn.disabled = true;

  setTimeout(() => {
    btn.classList.remove('loading');
    btn.disabled = false;
    // In a real app, redirect to dashboard/home page here:
    // window.location.href = 'home.html';
    showToast('Welcome back! Redirecting to your dashboard…', 'success');
    setTimeout(() => {
      // Placeholder redirect — uncomment and set correct path when ready:
      // window.location.href = 'home.html';
    }, 2000);
  }, 1800);
}

// ============================================================
// 8. REGISTER FORM HANDLER
// ============================================================
function handleRegister(e) {
  e.preventDefault();
  let valid = true;

  const firstName = document.getElementById('regFirstName').value.trim();
  const lastName = document.getElementById('regLastName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const phone = document.getElementById('regPhone').value.trim();
  const password = document.getElementById('regPassword').value;
  const confirm = document.getElementById('regConfirmPassword').value;
  const terms = document.getElementById('agreeTerms').checked;

  if (!firstName) {
    setError('regFirstName', 'firstNameError', 'First name is required');
    valid = false;
  } else {
    clearError('regFirstName', 'firstNameError');
  }

  if (!lastName) {
    setError('regLastName', 'lastNameError', 'Last name is required');
    valid = false;
  } else {
    clearError('regLastName', 'lastNameError');
  }

  if (!email || !isValidEmail(email)) {
    setError('regEmail', 'regEmailError', 'Please enter a valid email address');
    valid = false;
  } else {
    clearError('regEmail', 'regEmailError');
  }

  if (!phone || phone.length < 7) {
    setError('regPhone', 'phoneError', 'Please enter a valid phone number');
    valid = false;
  } else {
    clearError('regPhone', 'phoneError');
  }

  if (!password || password.length < 8) {
    setError('regPassword', 'regPasswordError', 'Password must be at least 8 characters');
    valid = false;
  } else {
    clearError('regPassword', 'regPasswordError');
  }

  if (password !== confirm) {
    setError('regConfirmPassword', 'confirmPasswordError', 'Passwords do not match');
    valid = false;
  } else if (confirm) {
    clearError('regConfirmPassword', 'confirmPasswordError');
  }

  if (!terms) {
    showToast('Please agree to the Terms of Service to continue', 'error');
    valid = false;
  }

  if (!valid) return;

  // Simulate loading
  const btn = document.getElementById('registerBtn');
  btn.classList.add('loading');
  btn.disabled = true;

  setTimeout(() => {
    btn.classList.remove('loading');
    btn.disabled = false;
    showToast(`🎉 Account created! Welcome aboard, ${firstName}!`, 'success');
    // In a real app, redirect after success or auto-login:
    // window.location.href = 'home.html';
  }, 2000);
}

// ============================================================
// 9. LIVE FLIGHT TICKER (auto-cycle)
// ============================================================
const flightData = [
  { code: 'SG-201', route: 'Baghdad → Dubai', status: 'on-time', label: 'On Time' },
  { code: 'SG-415', route: 'Istanbul → London', status: 'boarding', label: 'Boarding' },
  { code: 'SG-788', route: 'Cairo → Paris', status: 'delayed', label: 'Delayed' },
  { code: 'SG-103', route: 'Riyadh → New York', status: 'on-time', label: 'On Time' },
  { code: 'SG-612', route: 'Berlin → Tokyo', status: 'on-time', label: 'On Time' },
  { code: 'SG-330', route: 'Dubai → Manchester', status: 'boarding', label: 'Boarding' },
  { code: 'SG-509', route: 'Amman → Frankfurt', status: 'on-time', label: 'On Time' },
  { code: 'SG-774', route: 'Beirut → Vienna', status: 'delayed', label: 'Delayed' },
];

let flightOffset = 0;

function rotateFlight() {
  const container = document.getElementById('liveFlights');
  if (!container) return;

  flightOffset = (flightOffset + 1) % flightData.length;
  const start = flightOffset;
  const visible = [];
  for (let i = 0; i < 4; i++) {
    visible.push(flightData[(start + i) % flightData.length]);
  }

  container.style.opacity = '0';
  setTimeout(() => {
    container.innerHTML = visible.map(f => `
      <div class="flight-row">
        <span class="flight-code">${f.code}</span>
        <span class="flight-route">${f.route}</span>
        <span class="flight-status ${f.status}">${f.label}</span>
      </div>
    `).join('');
    container.style.opacity = '1';
    container.style.transition = 'opacity 0.5s ease';
  }, 300);
}

setInterval(rotateFlight, 5000);
