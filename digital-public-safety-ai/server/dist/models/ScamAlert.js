import { Schema, model } from 'mongoose';
const ScamAlertSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: false, // Optional for guests or anonymous reports
    },
    imageUrl: {
        type: String,
        required: false,
    },
    audioUrl: {
        type: String,
        required: false,
    },
    textLogs: {
        type: String,
        required: false,
    },
    riskScore: {
        type: Number,
        required: true,
        min: 0,
        max: 100,
    },
    aiVerdict: {
        type: String,
        enum: ['HIGH', 'MEDIUM', 'LOW'],
        required: true,
    },
    status: {
        type: String,
        enum: ['Pending', 'Investigating', 'Resolved'],
        default: 'Pending',
    },
}, {
    timestamps: true,
});
export const ScamAlert = model('ScamAlert', ScamAlertSchema);
export default ScamAlert;
