(async function(){
  // If the page is served from a different port (e.g. Live Server :5500),
  // point API calls to the backend at :5000. This works for 'localhost' and '127.0.0.1'.
  const API_BASE = (location.port && location.port !== '5000') ? 'http://localhost:5000' : '';
  const user = JSON.parse(localStorage.getItem('user')||'null');
  const token = localStorage.getItem('token');
  if (!user || user.role !== 'patient') { window.location = 'login.html'; return; }

  const doctorSelect = document.getElementById('doctorSelect');
  // load doctors
  const resp = await fetch(API_BASE + '/api/appointments/doctors/list');
  const msg = document.getElementById('msg');
  if (resp.ok) {
    const docs = await resp.json();
    doctorSelect.innerHTML = '';
    if (!docs || !docs.length) {
      const opt = document.createElement('option'); opt.value=''; opt.textContent='No doctors available'; doctorSelect.appendChild(opt);
    } else {
      docs.forEach(d => {
        const opt = document.createElement('option');
        opt.value = d._id;
        // Show only the doctor's name in the dropdown. Keep email in a data attribute.
        opt.textContent = d.name;
        opt.dataset.email = d.email;
        doctorSelect.appendChild(opt);
      });
    }
  } else {
    // show server response for easier debugging
    let body = '';
    try { body = await resp.text(); } catch (e) { body = ''; }
    const opt = document.createElement('option'); opt.value=''; opt.textContent='No doctors (server error)'; doctorSelect.appendChild(opt);
    if (msg) msg.textContent = `Failed to load doctors: ${resp.status} ${resp.statusText} ${body}`;
  }

  document.getElementById('bookForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const doctorId = doctorSelect.value;
    const doctorName = doctorSelect.options[doctorSelect.selectedIndex].text.split(' (')[0];
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const notes = document.getElementById('notes').value;
    const res = await fetch(API_BASE + '/api/appointments', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify({ doctorId, doctorName, date, time, notes })
    });
    const data = await res.json();
    const msg = document.getElementById('msg');
    if (res.ok) {
      msg.textContent = 'Appointment booked — redirecting to My Appointments...';
      // Redirect to the patient's appointments page so they can see it immediately
      setTimeout(() => { window.location = 'patient-appointments.html'; }, 900);
    } else {
      msg.textContent = data.message || 'Error booking';
    }
  });
})();
