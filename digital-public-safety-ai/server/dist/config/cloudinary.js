import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import dotenv from 'dotenv';
dotenv.config();
// Configure Cloudinary with Environment variables
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});
// Storage configuration for Aditya's Digital Arrest Scam Module (handles images & audio)
export const scamStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: async (req, file) => {
        const isAudio = file.fieldname === 'audio' || file.mimetype.includes('audio');
        return {
            folder: 'safeguard/scams',
            resource_type: isAudio ? 'video' : 'image', // Cloudinary registers audio under 'video' resource type
            public_id: file.fieldname + '-' + Date.now(),
        };
    },
});
// Storage configuration for Bhumi's Counterfeit Note Module (only handles currency note images)
export const counterfeitStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: async (req, file) => {
        return {
            folder: 'safeguard/counterfeit',
            resource_type: 'image',
            public_id: 'counterfeit-' + Date.now(),
        };
    },
});
export { cloudinary };
