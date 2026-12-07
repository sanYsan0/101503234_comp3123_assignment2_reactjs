const {rateLimit} = require('express-rate-limit'
)
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: 'Too many requests. Try again later.'
    }
})

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: 'Too many authentication requests. Try again later.'
    }
})

module.exports = {apiLimiter, authLimiter}