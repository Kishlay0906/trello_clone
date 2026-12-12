const { z } = require('zod');

const registerSchema = z.object({

    name: z.string()
        .trim()
        .min(2)
        .max(50),

    email: z.string()
        .trim()
        .email()
        .toLowerCase(),

    password: z.string()
        .min(15)
        .refine(
            (password) => Buffer.byteLength(password, 'utf8') <= 72,
            { message: 'Password must not exceed 72 bytes' }
        )

});

const loginSchema = z.object({

    email: z.string()
        .trim()
        .email()
        .toLowerCase(),

    password: z.string()
        .min(1)
        .refine(
            (password) => Buffer.byteLength(password, 'utf8') <= 72,
            { message: 'Password must not exceed 72 bytes' }
        )

});

module.exports = {
    registerSchema,
    loginSchema
};

