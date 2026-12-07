const express = require('express')
const{signup, login} = require('../controllers/userController')
const {
    signupValidator,
    loginValidator
} = require('../validators/userValidator')
const validate = require('../middleware/validate')

const router = express.Router()

router.post('/signup', signupValidator, validate, signup)
router.post('/login', loginValidator, validate, login)

module.exports = router