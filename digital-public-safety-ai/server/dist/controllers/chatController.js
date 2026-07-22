import axios from 'axios';
const SYSTEM_PROMPT = `You are SafeGuard AI Assistant, an intelligent safety guidance system for the SafeGuard AI platform.
SafeGuard AI provides real-time public safety intelligence:
1. Digital Arrest Shield: Detects psychological hostage & scam calls by fraudsters impersonating law enforcement officers (CBI, ED, Customs, Police). Features multi-modal analysis (text logs, screenshots, audio recordings) and live WebRTC call simulation. High threats trigger MHA (Ministry of Home Affairs) emergency cellular broadcast protocols and NCRB reporting.
2. Counterfeit Currency Agent: Computer vision inspection of bank notes (e.g. ₹500 notes) verifying security thread color shifts, Gandhiji portrait watermarks, RBI microprinting, paper latency, and color-shift ink. Verdicts are YES (Genuine), NO (Counterfeit), or RETAKE.
3. User Roles: Citizens (public safety access) and LEA Officers (Law Enforcement Agency command portal with system audit logs).

Answer user questions accurately, professionally, concisely, and helpfully regarding digital safety, scam prevention, currency verification, and platform usage.`;
export const handleChat = async (req, res) => {
    try {
        const { message, messages, apiKey: userKey } = req.body;
        const apiKey = userKey || process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
        if (!apiKey) {
            res.status(400).json({
                success: false,
                message: 'Gemini API Key is not configured on the server. Please add GEMINI_API_KEY to your server .env file.',
            });
            return;
        }
        const conversation = [];
        if (messages && Array.isArray(messages)) {
            for (const msg of messages) {
                conversation.push({
                    role: msg.role === 'user' ? 'user' : 'model',
                    parts: [{ text: msg.content }],
                });
            }
        }
        else if (message) {
            conversation.push({
                role: 'user',
                parts: [{ text: message }],
            });
        }
        if (conversation.length === 0) {
            res.status(400).json({ success: false, message: 'No messages provided.' });
            return;
        }
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
        const payload = {
            systemInstruction: {
                parts: [{ text: SYSTEM_PROMPT }],
            },
            contents: conversation,
        };
        let geminiRes;
        try {
            geminiRes = await axios.post(url, payload, {
                headers: { 'Content-Type': 'application/json' },
            });
        }
        catch (err) {
            const fallbackUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
            geminiRes = await axios.post(fallbackUrl, payload, {
                headers: { 'Content-Type': 'application/json' },
            });
        }
        const candidates = geminiRes.data?.candidates;
        const responseText = candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated from Gemini AI.';
        res.json({
            success: true,
            reply: responseText,
        });
    }
    catch (error) {
        console.error('Chat error:', error?.response?.data || error?.message);
        const errMsg = error?.response?.data?.error?.message || error?.message || 'Error communicating with Gemini AI.';
        res.status(500).json({
            success: false,
            message: errMsg,
        });
    }
};
