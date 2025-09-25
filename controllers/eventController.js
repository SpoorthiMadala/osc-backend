import Event from '../models/Event.js';

// Get all active events
export const getEvents = async (req, res) => {
  try {
    // Only fetch events where isActive is true (or undefined defaults to true)
    const events = await Event.find({ isActive: { $ne: false } });
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create a new event
export const createEvent = async (req, res) => {
  try {
    console.log('Request body:', req.body);
    const ev = await Event.create(req.body);
    console.log('Event created:', ev);
    res.json(ev);
  } catch (err) {
    console.error('Error creating event:', err.message);
    res.status(500).json({ message: err.message });
  }
};

// Update an event
export const updateEvent = async (req, res) => {
  try {
    const updated = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete an event
export const deleteEvent = async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
