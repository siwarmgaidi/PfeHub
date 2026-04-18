function switchTab(tab) {
  document.getElementById('tab-login').classList.toggle('active', tab === 'login');
  document.getElementById('tab-register').classList.toggle('active', tab === 'register');
  document.getElementById('form-login').classList.toggle('active', tab === 'login');
  document.getElementById('form-register').classList.toggle('active', tab === 'register');
  document.getElementById('success-panel').classList.remove('show');
  clearErrors();
}

function clearErrors() {
  document.querySelectorAll('.err-msg').forEach(function(e) {
    e.classList.remove('show');
  });
  document.querySelectorAll('input').forEach(function(i) {
    i.classList.remove('error');
  });
}

function showErr(msgId, inputId) {
  document.getElementById(msgId).classList.add('show');
  document.getElementById(inputId).classList.add('error');
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function handleLogin() {
  clearErrors();

  var email = document.getElementById('login-email').value.trim();
  var pass  = document.getElementById('login-pass').value;
  var ok    = true;

  if (!isEmail(email)) {
    showErr('login-email-err', 'login-email');
    ok = false;
  }
  if (pass.length < 6) {
    showErr('login-pass-err', 'login-pass');
    ok = false;
  }
  if (!ok) return;

  document.getElementById('form-login').classList.remove('active');
  document.getElementById('success-title').textContent = 'Welcome back!';
  document.getElementById('success-msg').textContent   = 'You have signed in successfully. Ready to explore?';
  document.getElementById('success-panel').classList.add('show');
}

function handleRegister() {
  clearErrors();

  var firstName = document.getElementById('reg-fname').value.trim();
  var lastName  = document.getElementById('reg-lname').value.trim();
  var email     = document.getElementById('reg-email').value.trim();
  var pass1     = document.getElementById('reg-pass').value;
  var pass2     = document.getElementById('reg-pass2').value;
  var ok        = true;

  if (!firstName) {
    showErr('reg-fname-err', 'reg-fname');
    ok = false;
  }
  if (!lastName) {
    showErr('reg-lname-err', 'reg-lname');
    ok = false;
  }
  if (!isEmail(email)) {
    showErr('reg-email-err', 'reg-email');
    ok = false;
  }
  if (pass1.length < 6) {
    showErr('reg-pass-err', 'reg-pass');
    ok = false;
  }
  if (pass1 !== pass2) {
    showErr('reg-pass2-err', 'reg-pass2');
    ok = false;
  }
  if (!ok) return;

  document.getElementById('form-register').classList.remove('active');
  document.getElementById('success-title').textContent = 'Account created!';
  document.getElementById('success-msg').textContent   = 'Welcome to PfeHub, ' + firstName + '! Your account is ready.';
  document.getElementById('success-panel').classList.add('show');
}
