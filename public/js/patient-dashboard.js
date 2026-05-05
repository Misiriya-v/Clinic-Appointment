(function(){
  const user = JSON.parse(localStorage.getItem('user')||'null');
  if (!user || user.role !== 'patient') { window.location = 'login.html'; return; }
  document.getElementById('patientName').textContent = user.name;
  document.getElementById('logout').addEventListener('click', () => { localStorage.removeItem('token'); localStorage.removeItem('user'); window.location = 'login.html'; });
})();
