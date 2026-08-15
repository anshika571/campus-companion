import mongoose from 'mongoose';

const noticeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  priority: {
    type: String,
    enum: ['normal', 'important', 'urgent'],
    default: 'normal',
  },
  department: {
    type: String,
    // Optional, if not provided, it's a general university notice
  }
}, { timestamps: true });

const Notice = mongoose.model('Notice', noticeSchema);

export default Notice;
