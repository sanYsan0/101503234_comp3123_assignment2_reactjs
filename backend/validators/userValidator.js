const {body} = require('express-validator')

const signupValidator = [
    body('username')
        .isString()
        .withMessage('Username must be text')
        .bail()
        .trim()
        .isLength({min:3,max:30})
        .withMessage('Username must be 3-30 characters')
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('Username may contain only letters, numbers, and underscores'),

    body('email')
        .isString()
        .withMessage('Email must be text')
        .bail()
        .trim()
        .isLength({max:254})
        .withMessage('Email is too long')
        .isEmail()
        .withMessage('Enter a valid email address'),

    body('password')
        .isString()
        .withMessage('Password must be text')
        .bail()
        .isLength({min : 8, max : 72})
        .withMessage('Password must be 8-72 characters')
        .matches(/[a-z]/)
        .withMessage('Password must contain a lowercase letter')
        .matches(/[A-Z]/)
        .withMessage('Password must contain an uppercase letter')
        .matches(/[0-9]/)
        .withMessage('Password must contain a number')
        .custom((value) => Buffer.byteLength(value, 'utf8') <= 72)
        .withMessage('Password must not exceed 72 bytes')

]

const loginValidator = [
    body('username')
        .optional()
        .isString()
        .bail()
        .trim()
        .isLength({min:3, max:30}),

    body('email')
        .optional()
        .isString()
        .bail()
        .trim()
        .isLength({max: 254})
        .isEmail(),

    body('password')
        .isString()
        .withMessage('Password is required')
        .bail()
        .isLength({min: 1, max:72})
        .withMessage('Password must be 1-72 characters')
        .custom((value) => Buffer.byteLength(value, 'utf8') <= 72)
        .withMessage('Password must not exceed 72 bytes'),

    body().custom((value) => {
        if(!value || (!value.username && !value.email)) {
            throw new Error('Username or email is required')
        }

        return true
    })
]

module.exports = {signupValidator, loginValidator}