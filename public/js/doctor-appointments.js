(async function(){
  const API_BASE = (location.port && location.port !== '5000') ? 'http://localhost:5000' : '';
  const user = JSON.parse(localStorage.getItem('user')||'null');
  const token = localStorage.getItem('token');
  if (!user || user.role !== 'doctor') { window.location = 'login.html'; return; }

  const container = document.getElementById('appointments');
  async function load() {
    const url = API_BASE + '/api/doctor/appointments';
    const res = await fetch(url, { headers: { 'Authorization': 'Bearer ' + token } });
    if (!res.ok) {
      let body = '';
      try { body = await res.text(); } catch (e) { body = ''; }
      container.innerHTML = `<div class="small">Failed to load appointments: ${res.status} ${res.statusText}</div><pre>${body}</pre>`;
      return;
    }
    const appts = await res.json();
    container.innerHTML = '';
    if (!appts.length) { container.textContent = 'No appointments for this doctor'; return; }
    appts.forEach(a => {
      const div = document.createElement('div'); div.className='app-item';
      const left = document.createElement('div'); left.innerHTML = `<strong>${a.patient ? a.patient.name : 'Unknown'}</strong><div class="small">ID: ${a._id} — ${a.doctorName} — ${new Date(a.date).toLocaleDateString()} ${a.time} — ${a.status}</div><div class="small">Patient email: ${a.patient ? a.patient.email : 'n/a'}</div>`;
      const right = document.createElement('div');
      const approve = document.createElement('button'); approve.textContent='Approve';
      approve.onclick = async () => { const r = await fetch(API_BASE + '/api/doctor/appointments/'+a._id, { method:'PUT', headers:{ 'Content-Type':'application/json','Authorization':'Bearer '+token }, body: JSON.stringify({ status:'approved' }) }); if (r.ok) { alert('Approved'); load(); } };
      const reject = document.createElement('button'); reject.textContent='Reject'; reject.style.marginLeft='8px';
      reject.onclick = async () => { const r = await fetch(API_BASE + '/api/doctor/appointments/'+a._id, { method:'PUT', headers:{ 'Content-Type':'application/json','Authorization':'Bearer '+token }, body: JSON.stringify({ status:'rejected' }) }); if (r.ok) { alert('Rejected'); load(); } };
      const del = document.createElement('button'); del.textContent='Delete'; del.style.marginLeft='8px';
      del.onclick = async () => { if (!confirm('Delete appointment?')) return; const r = await fetch(API_BASE + '/api/doctor/appointments/'+a._id, { method:'DELETE', headers:{ 'Authorization':'Bearer '+token } }); if (r.ok) { alert('Deleted'); load(); } };
      right.appendChild(approve); right.appendChild(reject); right.appendChild(del);
      div.appendChild(left); div.appendChild(right);
      container.appendChild(div);
    });
  }
  load();
})();
