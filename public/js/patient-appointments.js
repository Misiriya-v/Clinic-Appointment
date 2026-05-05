(async function(){
  const API_BASE = (location.port && location.port !== '5000') ? 'http://localhost:5000' : '';
  const user = JSON.parse(localStorage.getItem('user')||'null');
  const token = localStorage.getItem('token');
  if (!user || user.role !== 'patient') { window.location = 'login.html'; return; }

  const container = document.getElementById('appointments');
  async function load() {
    const res = await fetch(API_BASE + '/api/appointments', { headers: { 'Authorization': 'Bearer ' + token } });
    if (!res.ok) { container.textContent = 'Error loading'; return; }
    const appts = await res.json();
    container.innerHTML = '';
    if (!appts.length) { container.textContent = 'No appointments'; return; }
    appts.forEach(a => {
      const div = document.createElement('div'); div.className='app-item';
      const left = document.createElement('div'); left.innerHTML = `<strong>${a.doctorName}</strong><div class="small">${new Date(a.date).toLocaleDateString()} ${a.time} — ${a.status}</div>`;
      const right = document.createElement('div');
      const edit = document.createElement('button'); edit.textContent='Reschedule';
      edit.onclick = async () => {
        const newDate = prompt('New date (YYYY-MM-DD)', a.date.split('T')[0]);
        const newTime = prompt('New time (HH:MM)', a.time);
        if (newDate && newTime) {
          const r = await fetch(API_BASE + '/api/appointments/'+a._id, { method:'PUT', headers:{ 'Content-Type':'application/json','Authorization':'Bearer '+token }, body: JSON.stringify({ date: newDate, time: newTime }) });
          if (r.ok) { alert('Rescheduled'); load(); } else { alert('Failed'); }
        }
      };
      const del = document.createElement('button'); del.textContent='Cancel';
      del.style.marginLeft='8px';
      del.onclick = async () => {
        if (!confirm('Cancel appointment?')) return;
        const r = await fetch(API_BASE + '/api/appointments/'+a._id, { method:'DELETE', headers:{ 'Authorization':'Bearer '+token } });
        if (r.ok) { alert('Cancelled'); load(); } else { alert('Failed'); }
      };
      right.appendChild(edit); right.appendChild(del);
      div.appendChild(left); div.appendChild(right);
      container.appendChild(div);
    });
  }
  load();
})();
