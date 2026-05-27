# Expense Tracker Module

A simple and intuitive expense tracking application built with **Node.js** and **Express.js**, designed to help users manage their personal finances efficiently.

## Features

✨ **User Authentication**
- Secure user registration and login
- Session-based authentication
- User account management

💰 **Expense Management**
- Add, edit, and delete expenses
- Categorize expenses
- Track daily, monthly, and yearly expenses
- View expense summaries

📊 **Detailed Analytics**
- Monthly expense reports
- Yearly expense reports
- Visual expense tracking

🔐 **Security**
- Password protection
- Session management
- Secure data storage with MongoDB

## Technology Stack

- **Frontend**: EJS (Embedded JavaScript Templating)
- **Backend**: Node.js with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Session Management**: express-session
- **Styling**: CSS

## Installation

### Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (local or remote instance)
- npm (Node Package Manager)

### Setup Steps

1. **Clone or navigate to the project directory:**
   ```bash
   cd "d:\MCS\Projects\expense tracker module"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure MongoDB Connection:**
   - Ensure MongoDB is running on `mongodb://127.0.0.1:27017/`
   - The application will automatically connect to the `expenseTracker` database
   - To use a different MongoDB URI, update the connection string in `app.js`

4. **Start the application:**
   ```bash
   npm start
   ```

5. **Access the application:**
   - Open your browser and navigate to `http://localhost:3000` (or the configured port)
   - The app will redirect to the login page

## Project Structure

```
expense-tracker-module/
│
├── app.js                    # Main application file
├── package.json              # Project dependencies and scripts
├── README.md                 # This file
│
├── models/                   # Mongoose schemas
│   ├── User.js              # User model
│   └── Expense.js           # Expense model
│
├── routes/                   # API routes
│   ├── authRoutes.js        # Authentication routes (login, register)
│   └── expenseRoutes.js     # Expense management routes
│
├── data/                     # Data utilities (if any)
│   ├── users.js             # User data helpers
│   └── expenses.js          # Expense data helpers
│
├── views/                    # EJS templates
│   ├── login.ejs            # Login page
│   ├── register.ejs         # Registration page
│   ├── index.ejs            # Dashboard/home page
│   ├── add.ejs              # Add expense form
│   ├── edit.ejs             # Edit expense form
│   ├── monthly-expenses.ejs # Monthly report
│   └── yearly-expenses.ejs  # Yearly report
│
└── public/                   # Static files
    └── style.css            # Stylesheet
```

## Usage

### User Registration
1. Navigate to the register page
2. Enter your details (username, email, password)
3. Submit the form to create an account

### User Login
1. Go to the login page
2. Enter your credentials
3. Click login to access your dashboard

### Managing Expenses
- **Add Expense**: Click "Add Expense" button and fill in the details
- **View Expenses**: See all expenses on the dashboard
- **Edit Expense**: Click the edit button on any expense to modify details
- **Delete Expense**: Remove unwanted expenses with the delete button

### Viewing Reports
- **Monthly Report**: View expenses grouped by month
- **Yearly Report**: View expenses summarized by year

## Dependencies

```json
{
  "ejs": "^3.1.9",           // Template engine
  "express": "^4.18.2",      // Web framework
  "express-session": "^1.18.2", // Session management
  "mongodb": "^7.0.0",       // Database driver
  "mongoose": "^9.1.6"       // ODM for MongoDB
}
```

To install or update dependencies:
```bash
npm install
```

## Configuration

The application uses the following default configuration:

- **Port**: 3000 (can be configured in `app.js`)
- **MongoDB URI**: `mongodb://127.0.0.1:27017/expenseTracker`
- **Session Secret**: `expense_secret_key` (change in production)

⚠️ **IMPORTANT for Production**:
- Change the session secret to a strong, random string
- Use environment variables for sensitive configuration
- Consider using MongoDB Atlas for remote database hosting

## Future Enhancements

Potential features to add:
- Budget limits and alerts
- Expense categories with custom colors
- Multi-user sharing and expense splitting
- Export reports as PDF or Excel
- Dark mode UI
- Mobile app version

## Troubleshooting

**MongoDB Connection Error**
- Ensure MongoDB service is running
- Check the connection string in `app.js`
- Verify port 27017 is accessible

**Session Not Persisting**
- Clear browser cookies
- Restart the application
- Check session configuration in `app.js`

**Port Already in Use**
- Change the port in `app.js`
- Kill the process using the occupied port

## License

This project is open source and available under the MIT License.

## Notes

- This is a development version. For production use, implement additional security measures
- Regularly backup your MongoDB data
- Use HTTPS in production environments

---

**Last Updated**: March 2026  
**Version**: 1.0.0
