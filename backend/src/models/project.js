const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100
        },

        description: {
            type: String,
            trim: true,
            maxlength: 2000,
            default: ''
        },

        ownerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'user',
            required: true
        },

        status: {
            type: String,
            enum: ['active', 'completed', 'archived'],
            default: 'active'
        },

        startDate: {
            type: Date,
            default: null
        },

        deadline: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Project', projectSchema);