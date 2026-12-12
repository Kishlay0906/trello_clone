const jwt = require('jsonwebtoken');

const generateToken = (userId) => {

    return jwt.sign(
        { sub: userId.toString() },
        process.env.JWT_SECRET,
        {
            algorithm: 'HS256',
            expiresIn: '1h'
        }
    );

};

module.exports = generateToken;