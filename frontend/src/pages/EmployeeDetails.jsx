import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import api, { getError, imageURL } from '../api'

export default function EmployeeDetails() {
    const { id } = useParams()

    const [employee, setEmployee] = useState(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(true)
        setError('')
        setEmployee(null)

        api.get(`/emp/employees/${id}`)
            .then(response => {
                setEmployee(response.data.employee)
            })
            .catch(error => setError(getError(error)))
            .finally(() => setLoading(false))
    }, [id])

    if (loading) return <p>Loading...</p>

    if (error || !employee) {
        return (
            <div className="container">
                <p className="error">
                    {error || 'Employee not found'}
                </p>
                <Link to="/employees">Back to Employees</Link>
            </div>
        )
    }

    return (
        <div className="form-card">
            <h1>Employee Details</h1>

            {employee.profile_picture ? (
                <img
                    className="image-preview"
                    src={imageURL + employee.profile_picture}
                    alt="Employee"
                />
            ) : (
                <div className="photo-placeholder">
                    {employee.first_name.charAt(0)}
                </div>
            )}

            <p><strong>First Name:</strong> {employee.first_name}</p>
            <p><strong>Last Name:</strong> {employee.last_name}</p>
            <p><strong>Email:</strong> {employee.email}</p>
            <p><strong>Position:</strong> {employee.position}</p>
            <p>
                <strong>Salary:</strong> {
                    Number(employee.salary).toLocaleString('en-CA', {
                        style: 'currency',
                        currency: 'CAD'
                    })
                }
            </p>
            <p>
                <strong>Date of Joining:</strong> {
                    employee.date_of_joining.slice(0, 10)
                }
            </p>
            <p><strong>Department:</strong> {employee.department}</p>

            <div className="actions">
                <Link className="button" to={`/employees/${id}/edit`}>
                    Edit Employee
                </Link>

                <Link to="/employees">Back to Employees</Link>
            </div>
        </div>
    )
}