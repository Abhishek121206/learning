# Sustainable Living Tracker - Setup Instructions

## Prerequisites
- Node.js installed (v14 or higher)
- MongoDB installed and running locally

## Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start MongoDB**
   Make sure MongoDB is running on your system:
   - Windows: MongoDB should be running as a service or start manually
   - Mac/Linux: `sudo systemctl start mongod` or `brew services start mongodb-community`

3. **Configure Environment Variables**
   The `.env` file is already configured with default settings:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/sustainable-living
   ```

4. **Start the Application**
   ```bash
   npm start
   ```

5. **Access the Application**
   Open your browser and visit: http://localhost:3000

## Features

### Authentication
- Register new account with name, email, and password
- Login with credentials
- Passwords are securely hashed using bcryptjs

### Dashboard
After logging in, you can:
- **Home**: View your sustainability statistics
- **Profile**: See your account information
- **Add Data**: Add new sustainable actions (water saving, energy saving, waste reduction, tree planting, recycling, transportation)
- **View Data**: Browse all your recorded actions

### API Endpoints

#### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/users` - Get all users (for testing)

#### Actions
- GET `/api/actions` - Get all actions (query param: ?userId=xxx)
- POST `/api/actions` - Create new action (requires User-ID header)
- PUT `/api/actions/:id` - Update action
- DELETE `/api/actions/:id` - Delete action

## Testing the Application

1. **Register a new account**
   - Click "Register" or go to /register.html
   - Fill in name, email, and password
   - Submit the form

2. **Login**
   - Use your registered email and password
   - You'll be redirected to the dashboard

3. **Add Sustainable Actions**
   - Click "Add Data" in the navigation
   - Fill in action details (title, description, category, impact level)
   - Submit to save

4. **View Your Actions**
   - Click "View Data" to see all your recorded actions

## Project Structure

```
├── config/          # Database configuration
├── controllers/     # Business logic
├── models/         # Mongoose schemas
├── routes/         # API routes
├── public/         # Frontend files
│   ├── css/       # Stylesheets
│   ├── js/        # Client-side JavaScript
│   └── *.html     # HTML pages
├── .env           # Environment variables
├── server.js      # Main application entry
└── package.json   # Dependencies
```

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Security**: bcryptjs for password hashing
- **Other**: dotenv for environment variables, cors for cross-origin requests

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check the MONGODB_URI in .env file
- Default: mongodb://localhost:27017/sustainable-living

**Port Already in Use:**
- Change PORT in .env file to another port (e.g., 3001)
- Or stop the process using port 3000

**API Not Responding:**
- Check console for error messages
- Verify all dependencies are installed: `npm install`
