const express = require('express');
const router = express.Router();
const User = require('../models/user');

/* =========================
   LOGIN PAGE
========================= */
router.get('/login', (req, res) => {
    res.render('login');
});

/* =========================
   REGISTER PAGE
========================= */
router.get('/register', (req, res) => {
    res.render('register');
});

/* =========================
   REGISTER LOGIC (SAVES TO MONGODB)
========================= */
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Validate email format
        const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (!emailRegex.test(email)) {
            return res.send('Invalid email format. Please provide a valid email.');
        }

        // Check if user with username already exists
        const existingUserByUsername = await User.findOne({ username });
        if (existingUserByUsername) {
            return res.send('Username already exists. Please choose a different username.');
        }

        // Check if user with email already exists
        const existingUserByEmail = await User.findOne({ email: email.toLowerCase() });
        if (existingUserByEmail) {
            return res.send('Email already registered. Please use a different email or login.');
        }

        // Create new user
        const newUser = await User.create({ 
            username, 
            email: email.toLowerCase(), 
            password 
        });

        req.session.user = {
            _id: newUser._id,
            username: newUser.username,
            email: newUser.email
        };
        res.redirect('/dashboard');
    } catch (error) {
        res.send(`Registration error: ${error.message}`);
    }
});

/* =========================
   LOGIN LOGIC (CHECKS MONGODB)
========================= */
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate email format
        const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (!emailRegex.test(email)) {
            return res.send('Invalid email format.');
        }

        // Find user by email (case-insensitive)
        const user = await User.findOne({ 
            email: email.toLowerCase(), 
            password 
        });

        if (!user) {
            return res.send("Invalid email or password. Please check your credentials.");
        }

        // ✅ STORE USER INFORMATION IN SESSION
        req.session.user = {
            _id: user._id,
            username: user.username,
            email: user.email
        };

        res.redirect('/dashboard');
    } catch (error) {
        res.send(`Login error: ${error.message}`);
    }
});

/* =========================
   LOGOUT
========================= */
router.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
});

module.exports = router;
