import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api, { getError, imageURL } from '../api'

export default function EmployeeList() {
    const [employees, setEmployees] = useState([])
    const [department, setDepartment] = useState('')
    const [position, setPosition] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    async function loadEmployees() {
        setLoading(true)
        setError('')

        try {
            const response = await api.get('/emp/employees')
            setEmployees(response.data.employees)
        } catch (error) {
            setError(getError(error))
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadEmployees()
    }, [])

    async function searchEmployees(e) {
        e.preventDefault()

        if (!department.trim() && !position.trim()) {
            loadEmployees()
            return
        }

        setLoading(true)
        setError('')

        try {
            const params = {}

            if (department.trim()) {
                params.department = department.trim()
            }

            if (position.trim()) {
                params.position = position.trim()
            }

            const response = await api.get(
                '/emp/employees/search', { params }
            )

            setEmployees(response.data.employees)
        } catch (error) {
            setError(getError(error))
        } finally {
            setLoading(false)
        }
    }

    function clearSearch() {
        setDepartment('')
        setPosition('')
        loadEmployees()
    }

    async function deleteEmployee(id) {
        if (!window.confirm('Delete this employee?')) return

        try {
            await api.delete('/emp/employees', {
                params: { eid: id }
            })

            setEmployees(previous =>
                previous.filter(employee => employee._id !== id)
            )
        } catch (error) {
            setError(getError(error))
        }
    }

    return (
        <div className="container">
            <h1>Employee List</h1>

            <form className="search-form" onSubmit={searchEmployees}>
                <input
                    placeholder="Department"
                    value={department}
                    onChange={e => setDepartment(e.target.value)}
                />

                <input
                    placeholder="Position"
                    value={position}
                    onChange={e => setPosition(e.target.value)}
                />

                <button disabled={loading}>Search</button>

                <button type="button" onClick={clearSearch}>
                    Clear
                </button>
            </form>

            <Link className="button" to="/employees/add">
                + Add Employee
            </Link>

            {error && <p className="error">{error}</p>}

            {loading ? (
                <p>Loading...</p>
            ) : employees.length === 0 ? (
                <p>No employees found.</p>
            ) : (
                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Photo</th>
                                <th>Name</th>
                                <th>Position</th>
                                <th>Department</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {employees.map(employee => (
                                <tr key={employee._id}>
                                    <td>
                                        {employee.profile_picture ? (
                                            <img
                                                className="profile-photo"
                                                src={imageURL + employee.profile_picture}
                                                alt="Employee"
                                            />
                                        ) : (
                                            <div className="photo-placeholder">
                                                {employee.first_name.charAt(0)}
                                            </div>
                                        )}
                                    </td>

                                    <td>
                                        {employee.first_name} {employee.last_name}
                                    </td>

                                    <td>{employee.position}</td>
                                    <td>{employee.department}</td>

                                    <td className="actions">
                                        <Link to={`/employees/${employee._id}`}>
                                            View
                                        </Link>

                                        <Link to={`/employees/${employee._id}/edit`}>
                                            Edit
                                        </Link>

                                        <button
                                            className="danger"
                                            onClick={() => deleteEmployee(employee._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}