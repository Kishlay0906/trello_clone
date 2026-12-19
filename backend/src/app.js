const express = require('express');
const cookieParser = require('cookie-parser');

const authRouter = require('./routes/auth.routes');
const projectRouter = require('./routes/project.routes');

const errorHandler = require('./middlewares/error.middleware');

const app = express();

// Application-level middlewares

app.use(express.json());
app.use(cookieParser());

// Health check

app.get('/', (req, res) => {
    res.send('Server is running');
});

// API routes

app.use('/api/auth', authRouter);
app.use('/api/projects', projectRouter);

// Centralized error handling

app.use(errorHandler);

module.exports = app;