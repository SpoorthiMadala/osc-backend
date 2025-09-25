import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  description: String,
  registrationUrl: String, // <-- added
  isActive: { type: Boolean, default: true } // optional: for filtering
});

export default mongoose.model('Event', eventSchema);
