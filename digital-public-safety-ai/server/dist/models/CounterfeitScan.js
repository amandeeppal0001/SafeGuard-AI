import { Schema, model } from 'mongoose';
const CounterfeitScanSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: false,
    },
    imageUrl: {
        type: String,
        required: true,
    },
    validationState: {
        type: String,
        enum: ['YES', 'NO', 'RETAKE'],
        required: true,
    },
    detectedFeatures: {
        securityThread: { type: Boolean, default: false },
        watermark: { type: Boolean, default: false },
        microprinting: { type: Boolean, default: false },
        colorShiftInk: { type: Boolean, default: false },
        paperQuality: { type: Boolean, default: false },
    },
    confidence: {
        type: Number,
        required: true,
        min: 0,
        max: 100,
    },
    denomination: {
        type: String,
        required: false,
        default: '₹500',
    },
    currency: {
        type: String,
        required: false,
        default: 'INR',
    },
}, {
    timestamps: true,
});
export const CounterfeitScan = model('CounterfeitScan', CounterfeitScanSchema);
export default CounterfeitScan;
