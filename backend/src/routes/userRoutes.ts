import express, { Response } from 'express';
import { protect, AuthRequest } from '../middleware/auth';
import Attendance from '../models/Attendance';
import Reminder from '../models/Reminder';

const router = express.Router();

// @route   GET /api/users/:id/attendance
// @access  Private
router.get('/:id/attendance', protect, async (req: AuthRequest, res: Response) => {
  try {
    // Ideally ensure req.user._id === req.params.id or user is admin
    const attendance = await Attendance.find({ student: req.params.id });
    res.json(attendance);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/:id/reminders
// @access  Private
router.get('/:id/reminders', protect, async (req: AuthRequest, res: Response) => {
  try {
    const reminders = await Reminder.find({ user: req.params.id }).sort({ createdAt: -1 });
    res.json(reminders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/users/:id/reminders
// @access  Private
router.post('/:id/reminders', protect, async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, date, time } = req.body;
    const reminder = await Reminder.create({
      user: req.params.id as any,
      title,
      description,
      date,
      time,
    });
    res.status(201).json(reminder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PATCH /api/users/:id/reminders/:reminderId
// @access  Private
router.patch('/:id/reminders/:reminderId', protect, async (req: AuthRequest, res: Response) => {
  try {
    const { completed } = req.body;
    const reminder = await Reminder.findById(req.params.reminderId);

    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }

    if (reminder.user.toString() !== req.params.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    reminder.completed = completed !== undefined ? completed : reminder.completed;
    await reminder.save();

    res.json(reminder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
