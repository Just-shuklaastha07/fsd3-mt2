const mongoose = require('mongoose');
const Event = require('../models/Event');

const createEvent = async (req, res) => {
    try {
        const event = await Event.create(req.body);
        return res.status(201).json(event);
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: error.message });
        }

        console.error('Error creating event:', error.message);
        return res.status(500).json({ message: 'Failed to create event' });
    }
};

const getEvents = async (req, res) => {
    try {
        const events = await Event.find();
        return res.json(events);
    } catch (error) {
        console.error('Error fetching events:', error.message);
        return res.status(500).json({ message: 'Failed to fetch events' });
    }
};

const deleteEvent = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'Invalid event ID' });
    }

    try {
        const event = await Event.findByIdAndDelete(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        return res.json({ message: 'Event deleted' });
    } catch (error) {
        console.error('Error deleting event:', error.message);
        return res.status(500).json({ message: 'Failed to delete event' });
    }
};

module.exports = { createEvent, getEvents, deleteEvent };
