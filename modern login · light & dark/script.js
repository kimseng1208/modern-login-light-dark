(function() {
  'use strict';

  // ----- DOM -----
  const form = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const togglePwBtn = document.getElementById('togglePwBtn');
  const eyeIcon = document.getElementById('eyeIcon');
  const statusBanner = document.getElementById('statusBanner');
  const statusMessage = document.getElementById('statusMessage');
  const statusIcon = document.getElementById('statusIcon');
  const loginBtn = document.getElementById('loginBtn');

  // ----- THEME -----
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const htmlElement = document.documentElement;

  function getInitialTheme() {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    // respect system preference on first visit
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  }

  function applyTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    themeIcon.className = theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('theme', theme);
  }

  applyTheme(getInitialTheme());

  themeToggle.addEventListener('click', function() {
    const current = htmlElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // ----- HELPERS -----
  function setError(el, show, message) {
    if (show) {
      if (message) el.querySelector('span').textContent = message;
      el.classList.add('show');
    } else {
      el.classList.remove('show');
    }
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function validatePassword(pw) {
    return pw.length >= 6;
  }

  // ----- REAL-TIME VALIDATION -----
  emailInput.addEventListener('input', function() {
    const v = emailInput.value.trim();
    if (v === '') setError(emailError, false);
    else if (!validateEmail(v)) setError(emailError, true, 'enter a valid email address');
    else setError(emailError, false);
  });

  passwordInput.addEventListener('input', function() {
    const v = passwordInput.value;
    if (v === '') setError(passwordError, false);
    else if (!validatePassword(v)) setError(passwordError, true, 'password must be at least 6 characters');
    else setError(passwordError, false);
  });

  // ----- PASSWORD VISIBILITY -----
  togglePwBtn.addEventListener('click', function() {
    const isPw = passwordInput.type === 'password';
    passwordInput.type = isPw ? 'text' : 'password';
    eyeIcon.className = isPw ? 'fas fa-eye' : 'fas fa-eye-slash';
  });

  // ----- STATUS BANNER -----
  let statusTimer = null;

  function showStatus(message, isSuccess) {
    if (statusTimer) clearTimeout(statusTimer);

    statusBanner.classList.remove('status-error');
    if (isSuccess) {
      statusIcon.className = 'fas fa-circle-check';
    } else {
      statusBanner.classList.add('status-error');
      statusIcon.className = 'fas fa-circle-exclamation';
    }
    statusMessage.textContent = message;
    statusBanner.classList.add('show');

    statusTimer = setTimeout(function() {
      statusBanner.classList.remove('show');
    }, 4200);
  }

  // ----- SUBMIT -----
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    setError(emailError, false);
    setError(passwordError, false);

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    let valid = true;

    if (!validateEmail(email)) {
      setError(emailError, true, email === '' ? 'email is required' : 'enter a valid email address');
      valid = false;
    }
    if (!validatePassword(password)) {
      setError(passwordError, true, password === '' ? 'password is required' : 'password must be at least 6 characters');
      valid = false;
    }

    if (!valid) {
      (validateEmail(email) ? passwordInput : emailInput).focus();
      return;
    }

    // simulate network request
    loginBtn.disabled = true;
    loginBtn.innerHTML = '<span>logging in…</span> <i class="fas fa-spinner fa-pulse"></i>';

    setTimeout(function() {
      let msg;
      if (email === 'kimseng@user.com' && password === 'password123') {
        msg = '✨ welcome back, kimseng!';
      } else {
        msg = 'logged in as ' + email;
      }
      showStatus(msg, true);

      loginBtn.disabled = false;
      loginBtn.innerHTML = '<span>log in</span> <i class="fas fa-arrow-right-to-bracket"></i>';
    }, 900);

    statusBanner.classList.remove('show');
  });

  // ----- DEMO LINKS -----
  document.getElementById('forgotLink').addEventListener('click', function(e) {
    e.preventDefault();
    showStatus('🔐 password reset link would be sent to your email (demo)', true);
  });

  document.getElementById('signupLink').addEventListener('click', function(e) {
    e.preventDefault();
    showStatus('📝 sign-up page would open (demo)', true);
  });

  // ----- BLUR CLEANUP -----
  emailInput.addEventListener('blur', function() {
    const v = emailInput.value.trim();
    if (v && validateEmail(v)) setError(emailError, false);
  });

  passwordInput.addEventListener('blur', function() {
    const v = passwordInput.value;
    if (v && validatePassword(v)) setError(passwordError, false);
  });

  // init error state (pre-filled values are valid)
  if (validateEmail(emailInput.value.trim())) setError(emailError, false);
  if (validatePassword(passwordInput.value)) setError(passwordError, false);
})();