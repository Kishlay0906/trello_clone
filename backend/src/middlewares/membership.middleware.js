const mongoose = require('mongoose');
const Membership = require('../models/membership');

const isProjectMember = async (req, res, next) => {

    try {

        // 1. Extract user ID and project ID

        const userId = req.user._id;
        const { projectId } = req.params;

        // 2. Validate the project ID

        if (!mongoose.isObjectIdOrHexString(projectId)) {

            return res.status(400).json({
                success: false,
                message: 'Invalid project ID'
            });

        }

        // 3. Check project membership

        const membership = await Membership.findOne({
            userId,
            projectId
        });

        if (!membership) {

            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });

        }

        // 4. Attach membership to request

        req.membership = membership;

        // 5. Continue to next middleware

        next();

    } catch (error) {

        next(error);

    }
};

module.exports = isProjectMember;