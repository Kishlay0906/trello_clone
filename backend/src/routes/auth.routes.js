const express = require('express');

const authController = require('../controllers/auth.controller');

const validate = require('../middlewares/validate.middleware');

const authenticate = require('../middlewares/auth.middleware');

const {
    registerSchema,
    loginSchema
} = require('../validators/auth.validator');

const router = express.Router();

// Public routes

router.post(
    '/register',
    validate(registerSchema),
    authController.register
);

router.post(
    '/login',
    validate(loginSchema),
    authController.login
);

// Protected route

router.get(
    '/me',
    authenticate,
    authController.getMe
);

router.post('/logout', authController.logout);

module.exports = router;