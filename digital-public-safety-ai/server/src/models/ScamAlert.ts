import { Schema, model, Document, Types } from 'mongoose';

export interface IScamAlert extends Document {
  user?: Types.ObjectId;
  imageUrl?: string;
  audioUrl?: string;
  textLogs?: string;
  riskScore: number;
  aiVerdict: 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'Pending' | 'Investigating' | 'Resolved';
  createdAt: Date;
  updatedAt: Date;
}

const ScamAlertSchema = new Schema<IScamAlert>(
  {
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
  },
  {
    timestamps: true,
  }
);

export const ScamAlert = model<IScamAlert>('ScamAlert', ScamAlertSchema);
export default ScamAlert;
