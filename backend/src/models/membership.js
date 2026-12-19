const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        projectId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Project',
            required: true
        },

        role: {
            type: String,
            enum: ['owner', 'admin', 'member'],
            default: 'member',
            required: true
        }
    },
    {
        timestamps: true
    }
);

// Prevent duplicate memberships
membershipSchema.index(
    { projectId: 1, userId: 1 },
    { unique: true }
);

// Efficiently retrieve projects belonging to a user
membershipSchema.index({ userId: 1 });

module.exports = mongoose.model(
    'Membership',
    membershipSchema
);