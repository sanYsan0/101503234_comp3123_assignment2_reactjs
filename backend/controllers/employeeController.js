const Employee = require('../models/Employee')
const { savePicture, removePicture } = require('../middleware/upload')

const fields = [
    'first_name',
    'last_name',
    'email',
    'position',
    'salary',
    'date_of_joining',
    'department'
]

function getEmployeeData(body) {
    return Object.fromEntries(
        fields.map(field => [field, body[field]])
    )
}

async function getEmployees(req, res, next) {
    try {
        const employees = await Employee.find({
            user: req.user._id
        }).sort({ created_at: -1 })

        res.status(200).json({ employees })
    } catch (error) {
        next(error)
    }
}

async function createEmployee(req, res, next) {
    let picture = ''

    try {
        picture = await savePicture(req.file)

        const employee = await Employee.create({
            ...getEmployeeData(req.body),
            profile_picture: picture,
            user: req.user._id
        })

        res.status(201).json({ employee })
    } catch (error) {
        await removePicture(picture)
        next(error)
    }
}

async function findOwnedEmployee(req, res, eid) {
    const employee = await Employee.findById(eid)

    if (!employee) {
        res.status(404).json({
            message: 'Employee not found'
        })
        return null
    }

    if (!employee.user.equals(req.user._id)) {
        res.status(403).json({
            message: 'Access denied'
        })
        return null
    }

    return employee
}

async function getEmployee(req, res, next) {
    try {
        const employee = await findOwnedEmployee(
            req, res, req.params.eid
        )

        if (!employee) return

        res.status(200).json({ employee })
    } catch (error) {
        next(error)
    }
}

async function updateEmployee(req, res, next) {
    let newPicture = ''

    try {
        const employee = await findOwnedEmployee(
            req, res, req.params.eid
        )

        if (!employee) return

        const oldPicture = employee.profile_picture

        Object.assign(employee, getEmployeeData(req.body))

        if (req.file) {
            newPicture = await savePicture(req.file)
            employee.profile_picture = newPicture
        }

        await employee.save()

        if (newPicture) {
            await removePicture(oldPicture)
        }

        res.status(200).json({ employee })
    } catch (error) {
        await removePicture(newPicture)
        next(error)
    }
}

async function deleteEmployee(req, res, next) {
    try {
        const employee = await findOwnedEmployee(
            req, res, req.query.eid
        )

        if (!employee) return

        await Employee.deleteOne({
            _id: employee._id,
            user: req.user._id
        })

        await removePicture(employee.profile_picture)

        res.status(204).send()
    } catch (error) {
        next(error)
    }
}

function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

async function searchEmployees(req, res, next) {
    try {
        const { department, position } = req.query

        if (!department && !position) {
            return res.status(400).json({
                message: 'Enter department or position'
            })
        }

        const filter = {
            user: req.user._id
        }

        if (department) {
            filter.department = {
                $regex: escapeRegex(department),
                $options: 'i'
            }
        }

        if (position) {
            filter.position = {
                $regex: escapeRegex(position),
                $options: 'i'
            }
        }

        const employees = await Employee.find(filter)
            .sort({ created_at: -1 })

        res.status(200).json({ employees })
    } catch (error) {
        next(error)
    }
}

module.exports = {
    getEmployees,
    createEmployee,
    getEmployee,
    updateEmployee,
    deleteEmployee,
    searchEmployees
}