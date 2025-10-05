# Blog Website - Installation Guide

A full-stack blog website with CRUD operations, user authentication, and comment system built with Node.js, Express, MongoDB, and EJS.

## Features

- User authentication (register, login, logout)
- Create, read, update, delete blog posts
- Comment system on blog posts
- User authorization (users can only edit/delete their own content)
- Password validation (min 8 chars, uppercase, lowercase, number, special character)
- Flash messages for user feedback
- Responsive Bootstrap UI

## Prerequisites

Before installation, ensure you have:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Atlas account** (free tier) - [Sign up here](https://www.mongodb.com/cloud/atlas)

## Installation Steps

### 1. Clone or Download the Project

```bash
cd path/to/project
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages:
- express
- mongoose
- ejs & ejs-mate
- passport & passport-local & passport-local-mongoose
- express-session
- connect-flash
- joi
- method-override

### 3. Configure MongoDB

The project is configured to use MongoDB Atlas. The connection string is already set in `index.js`:

```javascript
mongodb+srv://animatrixdx_db_user:43E95O3UA6FHcUIf@cluster0.l6ufsov.mongodb.net/blog-app
```

**If you want to use your own MongoDB Atlas database:**

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a database user with username and password
3. Get your connection string
4. Replace the connection string in `index.js` (line 17)

**For local MongoDB:**

Replace line 17 in `index.js` with:
```javascript
mongoose.connect('mongodb://localhost:27017/blog-app', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
```

### 4. Start the Application

```bash
node index.js
```

Or for development with auto-restart:
```bash
npm run dev
```

You should see:
```
Serving on port 3000
Database connected
```

### 5. Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## Usage Guide

### Creating an Account

1. Click **Register** in the navigation bar
2. Enter username, email, and password
   - Password requirements:
     - Minimum 8 characters
     - At least one uppercase letter
     - At least one lowercase letter
     - At least one number
     - At least one special character
   - Example: `Password123!`
3. Click **Register**

### Creating a Blog Post

1. Login to your account
2. Click **New Blog** in the navigation bar
3. Fill in:
   - Title
   - Image URL (must be a valid image URL)
   - Body (main content)
   - Description (short summary)
4. Click **Add Blog**

### Viewing & Commenting

1. Click **Blogs** to see all blog posts
2. Click **View [Blog Title]** to see a specific blog
3. Scroll down to leave comments (requires login)
4. Only comment authors can delete their own comments

### Editing/Deleting Blogs

- You can only edit or delete blogs you created
- Click **Edit** or **Delete** buttons on your blog posts
- Edit and Delete buttons only appear for your own content

## Exposing to Internet (Optional)

To share your local server with others using ngrok:

1. Install ngrok: https://ngrok.com/download
2. Run in a new terminal:
   ```bash
   ngrok http 3000
   ```
3. Share the generated URL (e.g., `https://abc123.ngrok.io`)

## Project Structure

```
Bachchu/
├── models/
│   ├── blog.js           # Blog schema
│   ├── comment.js        # Comment schema
│   └── user.js           # User schema
├── routes/
│   ├── blogroutes.js     # Blog CRUD routes
│   ├── commentroutes.js  # Comment routes
│   └── userroutes.js     # Auth routes
├── views/
│   ├── campgrounds/      # Blog views
│   ├── users/            # Auth views
│   ├── layouts/          # Page layouts
│   └── partials/         # Reusable components
├── public/
│   ├── stylesheets/      # CSS files
│   └── form-validation.js
├── utils/
│   ├── catchAsync.js     # Async error handler
│   └── ExpressError.js   # Custom error class
├── middleware.js         # Auth & validation middleware
├── schemas.js            # Joi validation schemas
├── index.js              # Main server file
└── package.json
```

## Troubleshooting

### MongoDB Connection Error

**Error:** `MongooseServerSelectionError`

**Solution:**
- Check your internet connection
- Verify MongoDB Atlas connection string is correct
- Ensure your IP address is whitelisted in MongoDB Atlas Network Access
- For Atlas: Go to Network Access → Add IP Address → Allow Access from Anywhere (0.0.0.0/0)

### Port Already in Use

**Error:** `EADDRINUSE: address already in use :::3000`

**Solution:**
- Kill the process using port 3000
- Windows: `netstat -ano | findstr :3000` then `taskkill /PID <PID> /F`
- Or change the port in `index.js` (line 85)

### Password Validation Fails

**Error:** "Password must be at least 8 characters..."

**Solution:**
- Ensure password meets all requirements:
  - Min 8 characters
  - Contains uppercase (A-Z)
  - Contains lowercase (a-z)
  - Contains number (0-9)
  - Contains special character (!@#$%^&*)

### Views Not Rendering

**Error:** Pages show "Cannot GET /blogs"

**Solution:**
- Ensure MongoDB is connected (check console for "Database connected")
- Restart the server
- Clear browser cache

## Security Notes

- Change the session secret in `index.js` (line 39) before deploying to production
- Never commit your MongoDB credentials to Git
- Consider using environment variables for sensitive data
- The current setup is for development only

## Support

For issues or questions:
- Check the console logs for detailed error messages
- Ensure all dependencies are installed (`npm install`)
- Verify MongoDB connection is active

## Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** Passport.js with Local Strategy
- **Validation:** Joi (server-side), Bootstrap (client-side)
- **Template Engine:** EJS with ejs-mate
- **Frontend:** Bootstrap 5
- **Session Management:** express-session
- **Flash Messages:** connect-flash
