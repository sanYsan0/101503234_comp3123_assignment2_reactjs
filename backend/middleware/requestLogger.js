const logger = require('../utils/logger')

function requestLogger(req,res,next) {
    res.on('finish', () => {
        const path = req.originalUrl.split('?')[0]
        const status = res.statusCode
        
        let event = 'HTTP request completed'

        if(
            path === '/api/v1/user/login' ||
            path === '/api/v1/user/signup'
        ) {
            event = 'Authentication request completed'
        }

        if (status === 400) {
            event = 'Request validation failed'
        } else if (status === 401) {
            event = 'Authentication rejected'
        }else if (status ===403){
            event = 'Employee access denied'
        }else if(status ===429){
            event = 'Rate limit exceeded'
        }

        const details = {
            method: req.method,
            path,
            status
        }

        if (status >= 400) {
            logger.warn(event, details)
        } else {
            logger.info(event, details)
        }
    })

    next()
}

module.exports = requestLogger