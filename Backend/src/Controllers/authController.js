import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

const register = async (req, res) => {
try {
    const { email } = req.body;

    // Check if user exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
    return res.status(400).json({ error: 'User already exists' });
    }

    // Create user
    const user = await User.create(req.body);

    // Generate token
    const token = jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    secret,
    { expiresIn }
    );

    res.status(201).json({
    message: 'User registered successfully',
    user,
    token
    });
} catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
}
};

const login = async (req, res) => {
try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findByEmail(email);
    if (!user) {
    return res.status(400).json({ error: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await User.verifyPassword(password, user.password);
    if (!isMatch) {
    return res.status(400).json({ error: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    secret,
    { expiresIn }
    );

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    res.json({
    message: 'Login successful',
    user: userWithoutPassword,
    token
    });
} catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
}
};

export { register, login };