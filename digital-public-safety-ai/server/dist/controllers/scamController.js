import ScamAlert from '../models/ScamAlert.js';
export const analyzeScam = async (req, res) => {
    try {
        const textLogs = req.body.textLogs || '';
        const files = req.files;
        // Retrieve file paths if uploaded (Multer-Cloudinary returns remote URL in file.path)
        const imageUrl = files && files['image'] ? files['image'][0].path : undefined;
        const audioUrl = files && files['audio'] ? files['audio'][0].path : undefined;
        // Simulate AI inference engine
        // Risk score calculation based on suspicious keywords or just randomized for mock
        let riskScore = Math.floor(Math.random() * 60) + 30; // 30-90
        if (textLogs.toLowerCase().includes('cbi') || textLogs.toLowerCase().includes('arrest') || textLogs.toLowerCase().includes('money laundering') || textLogs.toLowerCase().includes('customs')) {
            riskScore = Math.floor(Math.random() * 21) + 80; // 80-100 (Critical)
        }
        let aiVerdict = 'LOW';
        if (riskScore >= 75) {
            aiVerdict = 'HIGH';
        }
        else if (riskScore >= 40) {
            aiVerdict = 'MEDIUM';
        }
        const userId = req.user?.id;
        // Save alert to database
        const alert = await ScamAlert.create({
            user: userId,
            imageUrl,
            audioUrl,
            textLogs: textLogs || 'Multi-modal scam scan',
            riskScore,
            aiVerdict,
            status: 'Pending',
        });
        // Handle Socket.io real-time alert trigger
        const io = req.app.get('io');
        if (io) {
            if (aiVerdict === 'HIGH') {
                console.log(`[SOCKET.IO] Emitting critical_scam_alert for alert ID: ${alert._id}`);
                io.emit('critical_scam_alert', {
                    alertId: alert._id,
                    riskScore,
                    aiVerdict,
                    timestamp: alert.createdAt,
                    message: 'CRITICAL WARNING: Digital Arrest Scam Session Detected! MHA Alert Dispatched.',
                    dispatchLogs: [
                        `[MHA] [${new Date().toLocaleTimeString()}] Triggered emergency cellular broadcast to telecom circles.`,
                        `[NCRB] [${new Date().toLocaleTimeString()}] Logged cyber threat signature onto National Portal.`,
                        `[ISP] [${new Date().toLocaleTimeString()}] Blocking suspect server IP and routing headers.`
                    ]
                });
            }
            else {
                // Normal real-time update
                io.emit('new_scam_alert', {
                    alertId: alert._id,
                    riskScore,
                    aiVerdict,
                    timestamp: alert.createdAt,
                });
            }
        }
        res.status(201).json({
            success: true,
            message: 'Scam pattern analysis completed successfully',
            data: alert,
            mhaDispatch: aiVerdict === 'HIGH' ? {
                smsSent: true,
                emailSent: true,
                dispatchLogs: [
                    'Initiating MHA Emergency Cyber Shield Protocols...',
                    'Broadcasting IMEI/Device fingerprints to telecom service providers.',
                    'Notifying designated Nodal Officers at respective Cyber Cells.',
                    'Drafting automated complaint report for NCRB portal submission.'
                ]
            } : null
        });
    }
    catch (error) {
        console.error('Scam Analysis Error:', error);
        res.status(500).json({
            success: false,
            message: 'Error analyzing scam alert',
            error: error instanceof Error ? error.message : error
        });
    }
};
export const getScamAlerts = async (req, res) => {
    try {
        const alerts = await ScamAlert.find().sort({ createdAt: -1 }).limit(10);
        res.json({ success: true, count: alerts.length, data: alerts });
    }
    catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching scam history' });
    }
};
