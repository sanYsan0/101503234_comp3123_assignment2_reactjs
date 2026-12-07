const { body, param, query } = require('express-validator')

const employeeValidator = [
    body('first_name')
        .isString().bail().trim()
        .isLength({ min: 1, max: 50 })
        .withMessage('First name must be 1-50 characters'),

    body('last_name')
        .isString().bail().trim()
        .isLength({ min: 1, max: 50 })
        .withMessage('Last name must be 1-50 characters'),

    body('email')
        .isString().bail().trim()
        .isLength({ max: 254 })
        .isEmail()
        .withMessage('Enter a valid email address'),

    body('position')
        .isString().bail().trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Position must be 1-100 characters'),

    body('salary')
        .custom(value => {
            return (
                (typeof value === 'number' ||
                 typeof value === 'string') &&
                String(value).trim() !== '' &&
                Number.isFinite(Number(value)) &&
                Number(value) >= 0.01
            )
        })
        .withMessage('Salary must be a positive number')
        .bail()
        .toFloat(),

    body('date_of_joining')
        .isString().bail().trim()
        .isISO8601({ strict: true })
        .withMessage('Enter a valid ISO date'),

    body('department')
        .isString().bail().trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Department must be 1-100 characters'),

    body().custom(value => {
        const allowed = [
            'first_name',
            'last_name',
            'email',
            'position',
            'salary',
            'date_of_joining',
            'department'
        ]

        if (
            !value ||
            typeof value !== 'object' ||
            Array.isArray(value) ||
            Object.keys(value).some(key => !allowed.includes(key))
        ) {
            throw new Error('Request contains unexpected fields')
        }

        return true
    })
]

const employeeIdValidator = [
    param('eid')
        .isMongoId()
        .withMessage('Invalid employee ID')
]

const deleteEmployeeValidator = [
    query('eid')
        .isMongoId()
        .withMessage('Invalid employee ID')
]

module.exports = {
    employeeValidator,
    employeeIdValidator,
    deleteEmployeeValidator
}