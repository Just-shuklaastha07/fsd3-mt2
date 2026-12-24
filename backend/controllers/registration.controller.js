const mongoose = require('mongoose');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

const createRegistration = async (req, res) => {
    const { studentName, rollNumber, email, department, eventId } = req.body || {};
    const requiredValues = [studentName, rollNumber, email, department, eventId];

    if (!requiredValues.every(value => typeof value === 'string' && value.trim())) {
        return res.status(400).json({ message: 'All registration fields are required' });
    }

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
        return res.status(400).json({ message: 'Invalid event ID' });
    }

    const cleanRollNumber = rollNumber.trim();

    try {
        const event = await Event.findById(eventId);
        if (!event) {
            return res.status(404).json({ message: 'Selected event not found' });
        }

        const existingRegistration = await Registration.exists({
            rollNumber: cleanRollNumber,
            eventId
        });

        if (existingRegistration) {
            return res.status(409).json({ message: 'Student is already registered for this event' });
        }

        const registration = await Registration.create({
            studentName: studentName.trim(),
            rollNumber: cleanRollNumber,
            email: email.trim(),
            department: department.trim(),
            eventId
        });

        return res.status(201).json(registration);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'Student is already registered for this event' });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: error.message });
        }

        console.error('Error creating registration:', error.message);
        return res.status(500).json({ message: 'Failed to create registration' });
    }
};

const getRegistrations = async (req, res) => {
    try {
        const registrations = await Registration.find().populate('eventId');
        return res.json(registrations);
    } catch (error) {
        console.error('Error fetching registrations:', error.message);
        return res.status(500).json({ message: 'Failed to fetch registrations' });
    }
};

module.exports = { createRegistration, getRegistrations };
