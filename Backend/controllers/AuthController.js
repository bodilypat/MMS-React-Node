/* 
    * This file contains the base controller for handling common API responses.
    * Backend/src/controllers/AuthController.js 
*/

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const tokenCookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
};

const createToken = (userId) => jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
);

const publicUser = (user) => {
    const data = user.toObject ? user.toObject() : { ...user };
    delete data.password;
    delete data.__v;
    return data;
};

exports.register = async (req, res) => {
    try {
        const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
        const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
        const password = req.body.password;

        if (!name || !email || typeof password !== 'string' || password.length < 8) {
            return res.status(400).json({ message: 'Name, valid email, and a password of at least 8 characters are required.' });
        }

        if (await User.findOne({ email })) {
            return res.status(409).json({ message: 'An account with this email already exists.' });
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const user = await User.create({ name, email, password: hashedPassword });
        const token = createToken(user._id);
        res.cookie('token', token, tokenCookieOptions);
        return res.status(201).json({ user: publicUser(user), token });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'An account with this email already exists.' });
        }
        return res.status(500).json({ message: 'Unable to register account.' });
    }
};

exports.login = async (req, res) => {
    try {
        const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
        const password = req.body.password;
        if (!email || typeof password !== 'string') {
            return res.status(400).json({ message: 'Email and password are required.' });
        }

        const user = await User.findOne({ email }).select('+password');
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: 'Invalid email or password.' });
        }

        const token = createToken(user._id);
        res.cookie('token', token, tokenCookieOptions);
        return res.status(200).json({ user: publicUser(user), token });
    } catch (error) {
        return res.status(500).json({ message: 'Unable to log in.' });
    }
};

exports.logout = (_req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
    });
    return res.status(200).json({ message: 'Logged out successfully.' });
};

exports.getCurrentUser = async (req, res) => {
    try {
        const userId = req.user && (req.user._id || req.user.id);
        if (!userId) return res.status(401).json({ message: 'Authentication required.' });

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found.' });
        return res.status(200).json({ user: publicUser(user) });
    } catch (error) {
        return res.status(500).json({ message: 'Unable to retrieve current user.' });
    }
};


