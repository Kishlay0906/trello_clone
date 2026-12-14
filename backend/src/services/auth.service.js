const generateToken = require('../utils/generateToken');
const User = require('../models/user');
const bcrypt = require('bcrypt');

const registerUser = async ({ name, email, password }) => {

    // 1. Check whether user already exists

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        const error = new Error('Email is already registered');
        error.statusCode = 409;
        throw error;
    }

    // 2. Hash the password

    const passwordHash = await bcrypt.hash(password, 12);

    // 3. Create user in MongoDB

    const user = await User.create({
        name,
        email,
        passwordHash
    });

    // 4. Return safe user information

    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        createdAt: user.createdAt
    };
};

const loginUser = async ({ email, password }) => {

    // 1. Find the user

    const user = await User.findOne({ email })
        .select('+passwordHash');

    // 2. Check if password-based login is available

    if (!user || !user.passwordHash) {

        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        throw error;

    }

    // 3. Compare the submitted password

    const isPasswordValid = await bcrypt.compare(
        password,
        user.passwordHash
    );

    if (!isPasswordValid) {

        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        throw error;

    }

    // 4. Generate JWT

    const token = generateToken(user._id);

    // 5. Return token and safe user information

    return {
        token,
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar
        }
    };

};

module.exports = { registerUser, loginUser };