const { z } = require('zod');

const createProjectSchema = z.object({

    name: z.string()
        .trim()
        .min(2)
        .max(100),

    description: z.string()
        .trim()
        .max(2000)
        .optional(),

    startDate: z.string()
        .datetime({ offset: true })
        .optional(),

    deadline: z.string()
        .datetime({ offset: true })
        .optional()

}).refine(
    (data) => {
        if (data.startDate && data.deadline) {
            return new Date(data.deadline) >=
                   new Date(data.startDate);
        }

        return true;
    },
    {
        message: 'Deadline cannot be earlier than start date',
        path: ['deadline']
    }
);

module.exports = { createProjectSchema };