// API base: if serving pages from Live Server (not the Express backend),
// point API requests at the backend at port 5000. Use a simple port check
// so it works whether the hostname is `localhost` or `127.0.0.1`.
const API_BASE = (location.port && location.port !== '5000') ? 'http://localhost:5000' : '';

document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const role = document.getElementById('role').value;
  const res = await fetch(API_BASE + '/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, role })
  });

  // Safely parse JSON only when content-type indicates JSON to avoid
  // `Unexpected end of JSON input` when a non-JSON response is returned.
  let data = {};
  const ctype = res.headers.get('content-type') || '';
  if (ctype.includes('application/json')) {
    try { data = await res.json(); } catch (e) { data = {}; }
  }
  const msg = document.getElementById('msg');
  if (res.ok) {
    if (msg) {
      msg.textContent = 'Registered successfully. Redirecting to login...';
    } else {
      alert('Registered successfully. Redirecting to login...');
    }
    setTimeout(() => { window.location = 'login.html'; }, 1400);
  } else {
    const errText = data.message || 'Error';
    if (msg) {
      msg.textContent = errText;
    } else {
      alert(errText);
    }
  }
});
