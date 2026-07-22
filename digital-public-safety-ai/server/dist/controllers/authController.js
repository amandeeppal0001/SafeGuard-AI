import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET || 'supersecretjwtkeyforpublicsafetyintelligenceplatform12345', { expiresIn: '30d' });
};
export const registerUser = async (req, res) => {
    try {
        const { name, phone, email, password, role } = req.body;
        if (!name || !phone || !email || !password) {
            res.status(400).json({ message: 'Please provide all required fields' });
            return;
        }
        // Check if user already exists by email or phone
        const userExists = await User.findOne({ $or: [{ email }, { phone }] });
        if (userExists) {
            res.status(400).json({ message: 'User with this email or phone already exists' });
            return;
        }
        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        // Create user
        const user = await User.create({
            name,
            phone,
            email,
            password: hashedPassword,
            role: role || 'Citizen',
        });
        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                token: generateToken(user._id.toString(), user.role),
            });
        }
        else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    }
    catch (error) {
        console.error('Registration Error:', error);
        res.status(500).json({ message: 'Server error during registration', error: error instanceof Error ? error.message : error });
    }
};
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            res.status(400).json({ message: 'Please provide email and password' });
            return;
        }
        // Check user by email
        const user = await User.findOne({ email });
        if (!user) {
            res.status(401).json({ message: 'Invalid email or password' });
            return;
        }
        // Check password
        const isMatch = await bcrypt.compare(password, user.password || '');
        if (!isMatch) {
            res.status(401).json({ message: 'Invalid email or password' });
            return;
        }
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            token: generateToken(user._id.toString(), user.role),
        });
    }
    catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Server error during login', error: error instanceof Error ? error.message : error });
    }
};
