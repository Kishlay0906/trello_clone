const authorizeRoles = (...allowedRoles) => {

    return (req, res, next) => {

        // 1. Ensure membership has been verified

        if (!req.membership) {

            return res.status(403).json({
                success: false,
                message: 'Project membership required'
            });

        }

        // 2. Check whether the user's role is allowed

        if (!allowedRoles.includes(req.membership.role)) {

            return res.status(403).json({
                success: false,
                message: 'Insufficient permissions'
            });

        }

        // 3. Allow the request to proceed

        next();
    };
};

module.exports = authorizeRoles;