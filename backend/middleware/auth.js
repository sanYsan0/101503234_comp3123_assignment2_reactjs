const jwt = require('jsonwebtoken')
const mongoose = require('mongoose')
const User = require('../models/User')

async function auth(req,res,next) {
    const header = req.get('Authorization')
    const match = header?.match(/^Bearer ([^\s]+)$/i)

    if (!match) {
        return res.status(401).json({
            message: 'Bearer token is required'
        })
    }

    try {
        const payload = jwt.verify(
            match[1],
            process.env.JWT_SECRET,
            {algorithms: ['HS256']}
        )

        if (
            typeof payload !== 'object' ||
            typeof payload.sub !== 'string' ||
            !mongoose.isObjectIdOrHexString(payload.sub)
        ) {
            return res.status(401).json({
                message: 'Invalid token'
            })
        }

        const user = await User.findById(payload.sub)

        if(!user){
            return res.status(401).json({
                message: 'Invalid token'
            })
        }

        req.user = user
        next()
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                message: 'Token expired'
            })
        }

        if (
            error.name === 'JsonWebTokenError' ||
            error.name === 'NotBeforeError'
        ) {
            return res.status(401).json({
                    message: 'Invalid token'
            })
        }

        next(error)
    }
}

module.exports = auth