import mongoose from 'mongoose';

const timetableSchema = new mongoose.Schema({
  day: {
    type: String,
    required: true,
  },
  subject: {
    type: String,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  classroom: {
    type: String,
    required: true,
  },
  teacher: {
    type: String,
    required: true,
  },
  department: {
    type: String,
    required: true,
  },
  year: {
    type: String,
    required: true,
  }
}, { timestamps: true });

const Timetable = mongoose.model('Timetable', timetableSchema);

export default Timetable;
