import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  subject: {
    type: String,
    required: true,
  },
  totalClasses: {
    type: Number,
    required: true,
    default: 0,
  },
  attended: {
    type: Number,
    required: true,
    default: 0,
  },
}, { timestamps: true });

// Virtual property for percentage
attendanceSchema.virtual('percentage').get(function() {
  if (this.totalClasses === 0) return 0;
  return Math.round((this.attended / this.totalClasses) * 100);
});

// Ensure virtuals are included when converting document to JSON
attendanceSchema.set('toJSON', { virtuals: true });

const Attendance = mongoose.model('Attendance', attendanceSchema);

export default Attendance;
