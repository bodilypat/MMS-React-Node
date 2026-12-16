/*  */

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

class AuthService {
  async register({ name, email, password, role }) {
    const existingUser = await User.findOne({ email: email.toLowerCase() });

    if (existingUser) {
      const error = new Error('Email is already registered');
      error.statusCode = 409;
      throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role
    });

    return this.buildAuthResult(user);
  }

  async login({ email, password }) {
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    if (!user || !(await bcrypt.compare(password, user.password))) {
      const error = new Error('Invalid email or password');
      error.statusCode = 401;
      throw error;
    }

    if (typeof user.isActive === 'boolean' && !user.isActive) {
      const error = new Error('Account is inactive');
      error.statusCode = 403;
      throw error;
    }

    return this.buildAuthResult(user);
  }

  async logout() {
    // JWT logout is handled by removing the client-side token.
    return { message: 'Logged out successfully' };
  }

  async authenticate(token) {
    if (!token) {
      const error = new Error('Authentication token is required');
      error.statusCode = 401;
      throw error;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      const error = new Error('User no longer exists');
      error.statusCode = 401;
      throw error;
    }

    return user;
  }

  buildAuthResult(user) {
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    );

    const safeUser = typeof user.toObject === 'function' ? user.toObject() : { ...user };
    delete safeUser.password;

    return { token, user: safeUser };
  }
}

export default new AuthService();
export { AuthService };





