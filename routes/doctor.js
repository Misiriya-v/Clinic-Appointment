const express = require('express');
const Appointment = require('../models/Appointment');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

const router = express.Router();

// Doctor: view appointments for themselves
router.get('/appointments', auth, roleCheck('doctor'), async (req, res) => {
  try {
    const appts = await Appointment.find({ doctor: req.user.id }).sort({ date: 1 }).populate('patient', 'name email');
    res.json(appts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Doctor: approve/reject or edit
router.put('/appointments/:id', auth, roleCheck('doctor'), async (req, res) => {
  try {
    const appt = await Appointment.findById(req.params.id);
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });
    if (!appt.doctor || appt.doctor.toString() !== req.user.id) return res.status(403).json({ message: 'Not allowed' });

    const { status, date, time, notes } = req.body;
    if (status && ['pending', 'approved', 'rejected', 'cancelled'].includes(status)) appt.status = status;
    if (date) appt.date = new Date(date);
    if (time) appt.time = time;
    if (notes !== undefined) appt.notes = notes;
    await appt.save();
    res.json(appt);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Doctor: delete appointment
router.delete('/appointments/:id', auth, roleCheck('doctor'), async (req, res) => {
  try {
    const appt = await Appointment.findById(req.params.id);
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });
    if (!appt.doctor || appt.doctor.toString() !== req.user.id) return res.status(403).json({ message: 'Not allowed' });

    await appt.remove();
    res.json({ message: 'Appointment deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
