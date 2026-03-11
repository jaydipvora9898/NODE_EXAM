const express = require('express');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Route files
const auth = require('./routes/auth');
const recipes = require('./routes/recipes');
const comments = require('./routes/comments');

const app = express();

// Body parser
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));

// Cookie parser
app.use(cookieParser());

// Mount routers
app.use('/api/auth', auth);
app.use('/api/recipes', recipes);
app.use('/api/comments', comments);

// Home route - simple API message
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Culinary Recipe Sharing API' });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, console.log(`Server running on port ${PORT}`));

process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  server.close();
});
