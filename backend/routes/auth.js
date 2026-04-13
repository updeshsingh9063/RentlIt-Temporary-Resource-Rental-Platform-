const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const User = require('../models/User');

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    console.log('Register attempt:', { name, email, role });
    
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists' });

    user = new User({ name, email, password, role });
    await user.save();

    if (!process.env.JWT_SECRET) {
      console.error('CRITICAL: JWT_SECRET is not defined in environment');
      return res.status(500).json({ message: 'Server configuration error' });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.status(201).json({ token, user: { id: user._id, name, email, role } });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Login attempt:', email);
    
    const user = await User.findOne({ email });
    if (!user) {
      console.log('Login failed: User not found', email);
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      console.log('Login failed: Password mismatch', email);
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    if (!process.env.JWT_SECRET) {
      console.error('CRITICAL: JWT_SECRET is not defined in environment');
      return res.status(500).json({ message: 'Server configuration error' });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user: { id: user._id, name: user.name, email, role: user.role } });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: err.message });
  }
});

// Forgot Password
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      // Security: Don't reveal account existence
      return res.json({ message: 'If an account exists with this email, a reset link has been sent.' });
    }

    // Generate Token
    const resetToken = crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    user.resetPasswordExpires = Date.now() + 10 * 60 * 1000; // 10 Minutes

    await user.save();

    // Create Reset URL (Frontend Route)
    const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;

    // Email content
    const message = `
      <div style="background: #020617; color: #f8fafc; padding: 40px; font-family: sans-serif; border-radius: 20px;">
        <h1 style="color: #22d3ee; margin-bottom: 20px;">Password Reset Protocol</h1>
        <p style="font-size: 16px; line-height: 1.6;">A request to restore access has been initiated for your account. If you did not request this, please ignore this transmission.</p>
        <div style="margin: 40px 0;">
          <a href="${resetUrl}" style="background: #22d3ee; color: #020617; padding: 15px 30px; text-decoration: none; border-radius: 12px; font-weight: bold; text-transform: uppercase;">Restore Access</a>
        </div>
        <p style="color: #64748b; font-size: 12px;">This link will expire in 10 minutes for your security.</p>
      </div>
    `;

    // Configure Mailer
    const transporter = nodemailer.createTransport({
      service: 'Gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    try {
      await transporter.sendMail({
        from: '"RentIt Ecosystem" <noreply@rentit.io>',
        to: user.email,
        subject: 'Protocol: Restore Access Request',
        html: message
      });
      console.log('Recovery link sent to:', user.email);
    } catch (mailErr) {
      console.error('Email could not be sent. Simulator Link:', resetUrl);
    }

    res.json({ message: 'If an account exists with this email, a reset link has been sent.' });
  } catch (err) {
    console.error('Forgot password error:', err);
    res.status(500).json({ message: 'Protocol failure.' });
  }
});

// Reset Password
router.post('/reset-password/:token', async (req, res) => {
  try {
    const resetPasswordToken = crypto.createHash('sha256').update(req.params.token).digest('hex');

    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired recovery token.' });
    }

    // Update password (pre-save hook will hash it)
    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();

    res.json({ message: 'Identity restored. You can now resume your session.' });
  } catch (err) {
    console.error('Reset password error:', err);
    res.status(500).json({ message: 'Protocol failure.' });
  }
});

// Upgrade Identity
router.put('/upgrade', require('../middleware/auth').auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'Identity not found' });
    
    user.role = 'owner';
    await user.save();
    
    res.json({ message: 'Identity upgraded to Owner.', user: { id: user._id, name: user.name, email: user.email, role: 'owner' } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
