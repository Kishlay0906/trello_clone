const mongoose = require('mongoose');

const authAccountSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        provider: {
            type: String,
            enum: ['google'],
            required: true
        },

        issuer: {
            type: String,
            required: true
        },

        providerId: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

authAccountSchema.index(
    { issuer: 1, providerId: 1 },
    { unique: true }
);

module.exports = mongoose.model(
    'AuthAccount',
    authAccountSchema
);