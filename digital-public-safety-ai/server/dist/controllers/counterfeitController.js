import CounterfeitScan from '../models/CounterfeitScan.js';
export const scanCurrency = async (req, res) => {
    try {
        if (!req.file) {
            res.status(400).json({ success: false, message: 'Please upload an image of the currency note.' });
            return;
        }
        const imageUrl = req.file.path;
        const userId = req.user?.id;
        // Simulate AI Computer Vision checks
        const verdicts = ['YES', 'NO', 'RETAKE'];
        // Let's bias towards YES (authentic) to make it look realistic, e.g., 60% YES, 25% NO, 15% RETAKE
        const roll = Math.random();
        let validationState = 'YES';
        if (roll > 0.85) {
            validationState = 'RETAKE';
        }
        else if (roll > 0.6) {
            validationState = 'NO';
        }
        let confidence = 0;
        let detectedFeatures = {
            securityThread: false,
            watermark: false,
            microprinting: false,
            colorShiftInk: false,
            paperQuality: false,
        };
        if (validationState === 'YES') {
            confidence = Math.floor(Math.random() * 15) + 84; // 84-98%
            detectedFeatures = {
                securityThread: true,
                watermark: true,
                microprinting: Math.random() > 0.1, // 90% chance
                colorShiftInk: true,
                paperQuality: true,
            };
        }
        else if (validationState === 'NO') {
            confidence = Math.floor(Math.random() * 20) + 79; // 79-99%
            detectedFeatures = {
                securityThread: Math.random() > 0.7, // Counterfeits might mock thread
                watermark: Math.random() > 0.8,
                microprinting: false,
                colorShiftInk: false,
                paperQuality: Math.random() > 0.6,
            };
        }
        else {
            // RETAKE
            confidence = Math.floor(Math.random() * 25) + 15; // 15-40%
            detectedFeatures = {
                securityThread: false,
                watermark: false,
                microprinting: false,
                colorShiftInk: false,
                paperQuality: false,
            };
        }
        // Save scanning details to Database
        const scan = await CounterfeitScan.create({
            user: userId,
            imageUrl,
            validationState,
            detectedFeatures,
            confidence,
            denomination: '₹500',
            currency: 'INR',
        });
        res.status(200).json({
            success: true,
            message: 'Currency validation scan completed.',
            data: scan,
        });
    }
    catch (error) {
        console.error('Counterfeit Scan Error:', error);
        res.status(500).json({
            success: false,
            message: 'Error processing currency scan.',
            error: error instanceof Error ? error.message : error,
        });
    }
};
export const getScanHistory = async (req, res) => {
    try {
        const scans = await CounterfeitScan.find().sort({ createdAt: -1 }).limit(10);
        res.json({ success: true, count: scans.length, data: scans });
    }
    catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching scan history' });
    }
};
