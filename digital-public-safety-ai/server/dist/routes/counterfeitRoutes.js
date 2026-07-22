import { Router } from 'express';
import multer from 'multer';
import { counterfeitStorage } from '../config/cloudinary.js';
import { scanCurrency, getScanHistory } from '../controllers/counterfeitController.js';
const router = Router();
// Configure Multer with Cloudinary Storage for note scan
const upload = multer({
    storage: counterfeitStorage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});
router.post('/scan', upload.single('image'), scanCurrency);
router.get('/history', getScanHistory);
export default router;
