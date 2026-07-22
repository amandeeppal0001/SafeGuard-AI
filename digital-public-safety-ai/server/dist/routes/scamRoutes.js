import { Router } from 'express';
import multer from 'multer';
import { scamStorage } from '../config/cloudinary.js';
import { analyzeScam, getScamAlerts } from '../controllers/scamController.js';
const router = Router();
// Configure Multer with Cloudinary Storage for Multi-Modal Inputs
const upload = multer({
    storage: scamStorage,
    limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
});
const uploadFields = upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'audio', maxCount: 1 },
]);
// Routes
router.post('/analyze', uploadFields, analyzeScam);
router.get('/history', getScamAlerts);
export default router;
