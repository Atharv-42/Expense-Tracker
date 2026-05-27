const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');

/* =========================
   AUTH MIDDLEWARE
========================= */
function isLoggedIn(req, res, next) {
    if (!req.session.user) {
        return res.redirect('/login');
    }
    next();
}

/* =========================
   DASHBOARD     
========================= */
router.get('/dashboard', isLoggedIn, async (req, res) => {

    let query = { user: req.session.user._id };
    
    // Filter by month (format: YYYY-MM)
    if (req.query.month) {
        const [year, month] = req.query.month.split('-');
        const startDate = new Date(year, parseInt(month) - 1, 1);
        const endDate = new Date(year, parseInt(month), 0, 23, 59, 59);
        query.date = { $gte: startDate, $lte: endDate };
    }
    
    // Filter by specific date (format: YYYY-MM-DD)
    if (req.query.date) {
        const selectedDate = new Date(req.query.date);
        const nextDate = new Date(selectedDate);
        nextDate.setDate(nextDate.getDate() + 1);
        query.date = { $gte: selectedDate, $lt: nextDate };
    }

    const expenses = await Expense.find(query).sort({ date: -1 });

    let total = 0;
    let totalYearExpense = 0;
    let monthlyData = new Array(12).fill(0);
    let categoryMap = {};
    let yearMap = {}; // accumulate totals per calendar year

    expenses.forEach(exp => {

        total += exp.amount;

        const dateObj = new Date(exp.date);
        const month = dateObj.getMonth();
        const year = dateObj.getFullYear();

        if (!yearMap[year]) yearMap[year] = 0;

        // Recurring logic
        if (exp.frequency === "once") {
            totalYearExpense += exp.amount;
            monthlyData[month] += exp.amount;
            yearMap[year] += exp.amount;
        }
        else if (exp.frequency === "daily") {
            totalYearExpense += exp.amount * 365;
            const dailyMonthly = exp.amount * 30;
            for (let i = 0; i < 12; i++) {
                monthlyData[i] += dailyMonthly;
            }
            yearMap[year] += exp.amount * 365;
        }
        else if (exp.frequency === "monthly") {
            totalYearExpense += exp.amount * 12;
            for (let i = 0; i < 12; i++) {
                monthlyData[i] += exp.amount;
            }
            yearMap[year] += exp.amount * 12;
        }
        else if (exp.frequency === "half-yearly") {
            totalYearExpense += exp.amount * 2;
            monthlyData[month] += exp.amount;
            monthlyData[(month + 6) % 12] += exp.amount;
            yearMap[year] += exp.amount * 2;
        }
        else if (exp.frequency === "yearly") {
            totalYearExpense += exp.amount;
            monthlyData[month] += exp.amount;
            yearMap[year] += exp.amount;
        }

        // Category breakdown
        if (!categoryMap[exp.category]) {
            categoryMap[exp.category] = 0;
        }
        categoryMap[exp.category] += exp.amount;
    });

    const categoryLabels = Object.keys(categoryMap);
    const categoryValues = Object.values(categoryMap);

    // Prepare year labels/values sorted by year
    const yearLabels = Object.keys(yearMap).sort();
    const yearValues = yearLabels.map(y => yearMap[y]);

    res.render('index', {
        expenses,
        total,
        totalYearExpense,
        monthlyData,
        categoryLabels,
        categoryValues
        , yearLabels, yearValues
    });
});

/* =========================
   ADD EXPENSE
========================= */
router.post('/add', isLoggedIn, async (req, res) => {

    const { title, amount, category, date, frequency } = req.body;

    const newExpense = new Expense({
        title,
        amount,
        category,
        date,
        frequency,
        user: req.session.user._id   // ✅ This now works
    });

    await newExpense.save();

    res.redirect('/dashboard');
});

/* =========================
   SHOW ADD EXPENSE PAGE
========================= */
router.get('/add', isLoggedIn, (req, res) => {
    res.render('add');
});


/* =========================
   DELETE EXPENSE
========================= */
router.get('/delete/:id', isLoggedIn, async (req, res) => {

    await Expense.findOneAndDelete({
        _id: req.params.id,
        user: req.session.user._id
    });

    res.redirect('/dashboard');
});

/* =========================
   EDIT PAGE
========================= */
router.get('/edit/:id', isLoggedIn, async (req, res) => {

    const expense = await Expense.findOne({
        _id: req.params.id,
        user: req.session.user._id
    });

    if (!expense) return res.redirect('/dashboard');

    res.render('edit', { expense });
});

/* =========================
   UPDATE EXPENSE
========================= */
router.post('/update/:id', isLoggedIn, async (req, res) => {

    const { title, amount, category, date, frequency } = req.body;

    await Expense.findOneAndUpdate(
        { _id: req.params.id, user: req.session.user._id },
        { title, amount, category, date, frequency }
    );

    res.redirect('/dashboard');
});

/* =========================
   MONTHLY EXPENSES PAGE
========================= */
router.get('/monthly-expenses', isLoggedIn, async (req, res) => {

    const expenses = await Expense.find({ user: req.session.user._id }).sort({ date: -1 });

    let total = 0;
    let monthlyData = new Array(12).fill(0);
    let categoryMap = {};

    expenses.forEach(exp => {
        total += exp.amount;

        const dateObj = new Date(exp.date);
        const month = dateObj.getMonth();

        // Recurring logic
        if (exp.frequency === "once") {
            monthlyData[month] += exp.amount;
        }
        else if (exp.frequency === "daily") {
            const dailyMonthly = exp.amount * 30;
            for (let i = 0; i < 12; i++) {
                monthlyData[i] += dailyMonthly;
            }
        }
        else if (exp.frequency === "monthly") {
            for (let i = 0; i < 12; i++) {
                monthlyData[i] += exp.amount;
            }
        }
        else if (exp.frequency === "half-yearly") {
            monthlyData[month] += exp.amount;
            monthlyData[(month + 6) % 12] += exp.amount;
        }
        else if (exp.frequency === "yearly") {
            monthlyData[month] += exp.amount;
        }

        // Category breakdown
        if (!categoryMap[exp.category]) {
            categoryMap[exp.category] = 0;
        }
        categoryMap[exp.category] += exp.amount;
    });

    const categoryLabels = Object.keys(categoryMap);
    const categoryValues = Object.values(categoryMap);

    res.render('monthly-expenses', {
        expenses,
        total,
        monthlyData,
        categoryLabels,
        categoryValues
    });
});

/* =========================
   YEARLY EXPENSES PAGE
========================= */
router.get('/yearly-expenses', isLoggedIn, async (req, res) => {

    const expenses = await Expense.find({ user: req.session.user._id }).sort({ date: -1 });

    let totalYearExpense = 0;
    let yearMap = {};
    let categoryMap = {};

    expenses.forEach(exp => {
        
        const dateObj = new Date(exp.date);
        const year = dateObj.getFullYear();

        if (!yearMap[year]) yearMap[year] = 0;

        // Recurring logic
        if (exp.frequency === "once") {
            totalYearExpense += exp.amount;
            yearMap[year] += exp.amount;
        }
        else if (exp.frequency === "daily") {
            totalYearExpense += exp.amount * 365;
            yearMap[year] += exp.amount * 365;
        }
        else if (exp.frequency === "monthly") {
            totalYearExpense += exp.amount * 12;
            yearMap[year] += exp.amount * 12;
        }
        else if (exp.frequency === "half-yearly") {
            totalYearExpense += exp.amount * 2;
            yearMap[year] += exp.amount * 2;
        }
        else if (exp.frequency === "yearly") {
            totalYearExpense += exp.amount;
            yearMap[year] += exp.amount;
        }

        // Category breakdown
        if (!categoryMap[exp.category]) {
            categoryMap[exp.category] = 0;
        }
        categoryMap[exp.category] += exp.amount;
    });

    const yearLabels = Object.keys(yearMap).sort();
    const yearValues = yearLabels.map(y => yearMap[y]);
    const categoryLabels = Object.keys(categoryMap);
    const categoryValues = Object.values(categoryMap);

    res.render('yearly-expenses', {
        expenses,
        totalYearExpense,
        yearLabels,
        yearValues,
        categoryLabels,
        categoryValues
    });
});

module.exports = router;
