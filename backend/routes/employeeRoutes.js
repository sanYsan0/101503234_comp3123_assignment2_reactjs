const express = require('express')
const auth = require('../middleware/auth')
const validate = require('../middleware/validate')
const { query } = require('express-validator')
const { uploadPicture } = require('../middleware/upload')

const {
    employeeValidator,
    employeeIdValidator,
    deleteEmployeeValidator
} = require('../validators/employeeValidator')

const {
    getEmployees,
    createEmployee,
    getEmployee,
    updateEmployee,
    deleteEmployee,
    searchEmployees
} = require('../controllers/employeeController')

const router = express.Router()

router.use(auth)

router.get('/employees', getEmployees)

router.get(
    '/employees/search',
    [
        query('department').optional()
            .isString().bail().trim()
            .isLength({ min: 1, max: 100 }),
        query('position').optional()
            .isString().bail().trim()
            .isLength({ min: 1, max: 100 })
    ],
    validate,
    searchEmployees
)

router.post(
    '/employees',
    uploadPicture,
    employeeValidator,
    validate,
    createEmployee
)

router.get(
    '/employees/:eid',
    employeeIdValidator,
    validate,
    getEmployee
)

router.put(
    '/employees/:eid',
    employeeIdValidator,
    validate,
    uploadPicture,
    employeeValidator,
    validate,
    updateEmployee
)

router.delete(
    '/employees',
    deleteEmployeeValidator,
    validate,
    deleteEmployee
)

module.exports = router