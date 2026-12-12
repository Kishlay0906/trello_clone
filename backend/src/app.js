const express = require('express');

const authRouter = require('./routes/auth.routes');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

// Application-level middleware

app.use(express.json());

// Health check route

app.get('/', (req, res) => {
    res.send('Server is running');
});

// API routes

app.use('/api/auth', authRouter);

// Error-handling middleware

app.use(errorHandler);

module.exports = app;