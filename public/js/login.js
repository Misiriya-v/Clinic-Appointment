// Use API_BASE to allow serving HTML via Live Server (e.g. :5500)
// Use a simple port check so detection works with `127.0.0.1` or `localhost`.
const API_BASE = (location.port && location.port !== '5000') ? 'http://localhost:5000' : '';

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const res = await fetch(API_BASE + '/api/auth/login', {
    // send request to backend (uses API_BASE when running Live Server)
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  // Parse JSON safely only when returned content-type is JSON
  let data = {};
  const ctype = res.headers.get('content-type') || '';
  if (ctype.includes('application/json')) {
    try { data = await res.json(); } catch (e) { data = {}; }
  }
  const msg = document.getElementById('msg');
  if (res.ok) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    // Redirect based on role
    if (data.user.role === 'doctor') {
      window.location = 'doctor-dashboard.html';
    } else {
      window.location = 'patient-dashboard.html';
    }
  } else {
    msg.textContent = data.message || 'Login failed';
  }
});
