const express = require('express');
const cookieParser = require('cookie-parser');

const authRouter = require('./routes/auth.routes');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

// Application-level middlewares

app.use(express.json());
app.use(cookieParser());

// Health check route

app.get('/', (req, res) => {
    res.send('Server is running');
});

// API routes

app.use('/api/auth', authRouter);

// Centralized error handler

app.use(errorHandler);

module.exports = app;