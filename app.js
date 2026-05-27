const express = require('express');
const session = require('express-session');
const mongoose = require('mongoose');

const authRoutes = require('./routes/authRoutes');
const expenseRoutes = require('./routes/expenseRoutes');

const app = express();

/* =========================
   MongoDB Connection
========================= */
mongoose.connect('mongodb://127.0.0.1:27017/expenseTracker')
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.log(err));

/* =========================
   Middleware
========================= */
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use(session({
    secret: 'expense_secret_key',
    resave: false,
    saveUninitialized: false
}));

/* =========================
   ROOT ROUTE
========================= */
app.get('/', (req, res) => {
    if (req.session.user) {
        res.redirect('/dashboard');
    } else {
        res.redirect('/login');
    }
});

/* =========================
   ROUTES
========================= */
app.use('/', authRoutes);
app.use('/', expenseRoutes);

/* =========================
   SERVER
========================= */
app.listen(3000, () => {
    console.log('🚀 Server running at http://localhost:3000');
});
