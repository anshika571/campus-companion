import express, { Request, Response } from 'express';
import { protect, admin, AuthRequest } from '../middleware/auth';
import Notice from '../models/Notice';
import Timetable from '../models/Timetable';
import StudyMaterial from '../models/StudyMaterial';
import multer from 'multer';
import path from 'path';

const router = express.Router();

// --- NOTICES ---

// @route   GET /api/notices
// @access  Private
router.get('/notices', protect, async (req: AuthRequest, res: Response) => {
  try {
    const notices = await Notice.find({}).sort({ date: -1 });
    res.json(notices);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/notices
// @access  Private/Admin
router.post('/notices', protect, admin, async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, date, author, priority, department } = req.body;
    const notice = await Notice.create({
      title, description, date, author, priority, department
    });
    res.status(201).json(notice);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// --- TIMETABLE ---

// @route   GET /api/timetable
// @access  Private
router.get('/timetable', protect, async (req: AuthRequest, res: Response) => {
  try {
    const { department, year } = req.query;
    let query = {};
    if (department) query = { ...query, department };
    if (year) query = { ...query, year };
    
    const timetable = await Timetable.find(query);
    res.json(timetable);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// --- STUDY MATERIALS ---

// Setup multer for file upload
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

// @route   GET /api/materials
// @access  Private
router.get('/materials', protect, async (req: AuthRequest, res: Response) => {
  try {
    const { department, year, subject } = req.query;
    let query = {};
    if (department) query = { ...query, department };
    if (year) query = { ...query, year };
    if (subject) query = { ...query, subject };
    
    const materials = await StudyMaterial.find(query).sort({ uploadDate: -1 });
    res.json(materials);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/materials
// @access  Private/Admin
router.post('/materials', protect, admin, upload.single('file'), async (req: AuthRequest, res: Response) => {
  try {
    const { subject, department, year } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const material = await StudyMaterial.create({
      fileName: req.file.originalname,
      subject,
      uploadedBy: req.user.name,
      fileSize: `${(req.file.size / (1024 * 1024)).toFixed(2)} MB`,
      fileType: path.extname(req.file.originalname).substring(1).toUpperCase() || 'UNKNOWN',
      fileUrl: `/uploads/${req.file.filename}`,
      department,
      year,
    });

    res.status(201).json(material);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
