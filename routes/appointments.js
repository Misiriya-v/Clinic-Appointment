const express = require('express');
const Appointment = require('../models/Appointment');
const User = require('../models/User');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

const router = express.Router();

// Create appointment (patient)
router.post('/', auth, roleCheck('patient'), async (req, res) => {
  try {
    const { doctorId, doctorName, date, time, notes } = req.body;
    if (!doctorName || !date || !time) return res.status(400).json({ message: 'Missing fields' });

    const appointment = new Appointment({
      patient: req.user.id,
      doctor: doctorId || null,
      doctorName,
      date: new Date(date),
      time,
      notes
    });
    await appointment.save();
    console.log('Appointment created:', appointment._id.toString(), 'patient:', appointment.patient.toString(), 'doctorName:', appointment.doctorName);
    return res.status(201).json(appointment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Read appointments for patient
router.get('/', auth, roleCheck('patient'), async (req, res) => {
  try {
    const appts = await Appointment.find({ patient: req.user.id }).sort({ date: 1 }).populate('doctor', 'name email');
    res.json(appts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update appointment (patient reschedule)
router.put('/:id', auth, roleCheck('patient'), async (req, res) => {
  try {
    const appt = await Appointment.findById(req.params.id);
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });
    if (appt.patient.toString() !== req.user.id) return res.status(403).json({ message: 'Not allowed' });

    const { date, time, notes } = req.body;
    if (date) appt.date = new Date(date);
    if (time) appt.time = time;
    if (notes !== undefined) appt.notes = notes;
    appt.status = 'pending';
    await appt.save();
    res.json(appt);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete appointment (patient cancel OR doctor delete handled in doctor routes)
router.delete('/:id', auth, roleCheck('patient'), async (req, res) => {
  try {
    const appt = await Appointment.findById(req.params.id);
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });
    if (appt.patient.toString() !== req.user.id) return res.status(403).json({ message: 'Not allowed' });

    await appt.remove();
    res.json({ message: 'Appointment cancelled' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Public: get list of doctors (for booking dropdown)
router.get('/doctors/list', async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor' }).select('_id name email');
    res.json(doctors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
