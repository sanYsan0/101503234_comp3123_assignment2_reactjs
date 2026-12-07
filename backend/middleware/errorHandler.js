const logger = require('../utils/logger')

function errorHandler(error,req,res,next){
    logger.error('Request processing failed', {
        method: req.method,
        path: req.originalUrl.split('?')[0],
        errorType: error.name
 ||'Error'    })
    if(error.type === 'entity.parse.failed') {
        return res.status(400).json({
            message: 'Invalid JSON format'
        })
    }

    if (error.type === 'entity.too.large') {
        return res.status(413).json({
            message: 'Request body is too large'
        })
    }

    return res.status(500).json({
        message: 'Internal server error'
    })
}

module.exports = errorHandler