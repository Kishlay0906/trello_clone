const authService = require('../services/auth.service');

const register = async (req, res, next) => {

    try {

        const user = await authService.registerUser(req.body);

        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: user
        });

    } catch (error) {

        next(error);

    }
};

const login = async (req, res, next) => {

    try {

        const { token, user } =
            await authService.loginUser(req.body);

        // Store JWT inside a cookie

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 1000,
            path: '/'
        });

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            data: user
        });

    } catch (error) {

        next(error);

    }

};

const getMe = (req, res) => {

    return res.status(200).json({
        success: true,
        data: req.user
    });

};

const logout = (req, res) => {

    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
    });

    return res.status(200).json({
        success: true,
        message: 'Logout successful'
    });

};

module.exports = { register, login, getMe, logout };