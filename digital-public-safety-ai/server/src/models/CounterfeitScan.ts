import { Schema, model, Document, Types } from 'mongoose';

export interface ICounterfeitScan extends Document {
  user?: Types.ObjectId;
  imageUrl: string;
  validationState: 'YES' | 'NO' | 'RETAKE';
  detectedFeatures: {
    securityThread: boolean;
    watermark: boolean;
    microprinting: boolean;
    colorShiftInk: boolean;
    paperQuality: boolean;
  };
  confidence: number;
  denomination?: string;
  currency?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CounterfeitScanSchema = new Schema<ICounterfeitScan>(
  {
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
  },
  {
    timestamps: true,
  }
);

export const CounterfeitScan = model<ICounterfeitScan>('CounterfeitScan', CounterfeitScanSchema);
export default CounterfeitScan;
