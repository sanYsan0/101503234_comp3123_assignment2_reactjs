const multer = require('multer')
const path = require('path')
const fs = require('fs')
const crypto = require('crypto')

const uploadDir = path.join(__dirname, '../uploads')

fs.mkdirSync(uploadDir, { recursive: true })

const types = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp'
}

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 2 * 1024 * 1024,
        files: 1
    },
    fileFilter: (req, file, cb) => {
        if (!types[file.mimetype]) {
            return cb(new Error('Only JPG, PNG and WebP images are allowed'))
        }

        cb(null, true)
    }
})

function uploadPicture(req, res, next) {
    upload.single('profile_picture')(req, res, error => {
        if (error) {
            return res.status(400).json({
                message: error.code === 'LIMIT_FILE_SIZE'
                    ? 'Image must be less than 2 MB'
                    : error.message
            })
        }

        if (req.file) {
            const b = req.file.buffer
            const mime = req.file.mimetype

            const valid =
                (mime === 'image/jpeg' &&
                    b.subarray(0, 3).toString('hex') === 'ffd8ff') ||
                (mime === 'image/png' &&
                    b.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') ||
                (mime === 'image/webp' &&
                    b.toString('ascii', 0, 4) === 'RIFF' &&
                    b.toString('ascii', 8, 12) === 'WEBP')

            if (!valid) {
                return res.status(400).json({
                    message: 'Invalid image file'
                })
            }
        }

        next()
    })
}

async function savePicture(file) {
    if (!file) return ''

    const filename = crypto.randomUUID() + types[file.mimetype]

    await fs.promises.writeFile(
        path.join(uploadDir, filename),
        file.buffer
    )

    return '/uploads/' + filename
}

async function removePicture(picture) {
    if (!picture) return

    try {
        await fs.promises.unlink(
            path.join(uploadDir, path.basename(picture))
        )
    } catch (error) {
        if (error.code !== 'ENOENT') {
            console.error('Unable to remove image')
        }
    }
}

module.exports = {
    uploadPicture,
    savePicture,
    removePicture
}