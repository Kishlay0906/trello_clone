const jwt = require('jsonwebtoken');
const User = require('../models/user');

const authenticate = async (req, res, next) => {

    // 1. Extract token from cookie

    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        });
    }

    // 2. Verify the JWT

    let decoded;

    try {
        decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }

    // 3. Validate the user ID inside the token

    if (
        typeof decoded.sub !== 'string' ||
        !/^[a-fA-F0-9]{24}$/.test(decoded.sub)
    ) {
        return res.status(401).json({
            success: false,
            message: 'Invalid token payload'
        });
    }

    try {

        // 4. Find the user in MongoDB

        const user = await User.findById(decoded.sub)
            .select('_id name email avatar');

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'User no longer exists'
            });
        }

        // 5. Attach user to the request

        req.user = user;

        // 6. Pass control to the next function

        next();

    } catch (error) {

        next(error);

    }
};

module.exports = authenticate;