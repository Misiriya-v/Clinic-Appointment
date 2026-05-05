(function(){
  const user = JSON.parse(localStorage.getItem('user')||'null');
  if (!user || user.role !== 'doctor') { window.location = 'login.html'; return; }
  document.getElementById('doctorName').textContent = user.name;
  document.getElementById('logout').addEventListener('click', () => { localStorage.removeItem('token'); localStorage.removeItem('user'); window.location = 'login.html'; });
})();
