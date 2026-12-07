import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import api, { getError, imageURL } from '../api'

const initialForm = {
    first_name: '',
    last_name: '',
    email: '',
    position: '',
    salary: '',
    date_of_joining: '',
    department: ''
}

export default function EmployeeForm() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [form, setForm] = useState(initialForm)
    const [file, setFile] = useState(null)
    const [preview, setPreview] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(Boolean(id))
    const [loadFailed, setLoadFailed] = useState(false)

    useEffect(() => {
        if (!id) {
            setForm(initialForm)
            setPreview('')
            setFile(null)
            setFetching(false)
            setLoadFailed(false)
            setError('')
            return
        }

        setFetching(true)
        setLoadFailed(false)
        setError('')
        setFile(null)
        setPreview('')

        api.get(`/emp/employees/${id}`)
            .then(response => {
                const employee = response.data.employee

                setForm({
                    first_name: employee.first_name,
                    last_name: employee.last_name,
                    email: employee.email,
                    position: employee.position,
                    salary: employee.salary,
                    date_of_joining: employee.date_of_joining.slice(0, 10),
                    department: employee.department
                })

                if (employee.profile_picture) {
                    setPreview(imageURL + employee.profile_picture)
                }
            })
            .catch(error => {
                setError(getError(error))
                setLoadFailed(true)
            })
            .finally(() => setFetching(false))
    }, [id])

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    function handleFile(e) {
        const selected = e.target.files[0]

        if (!selected) return

        const types = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ]

        if (!types.includes(selected.type)) {
            setError('Only JPG, PNG and WebP are allowed.')
            e.target.value = ''
            setFile(null)
            setPreview('')
            return
        }

        if (selected.size > 2 * 1024 * 1024) {
            setError('Image must be less than 2 MB.')
            e.target.value = ''
            setFile(null)
            setPreview('')
            return
        }

        setError('')
        setFile(selected)

        const reader = new FileReader()

        reader.onload = () => setPreview(reader.result)
        reader.readAsDataURL(selected)
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const data = new FormData()

            Object.entries(form).forEach(([key, value]) => {
                data.append(key, String(value).trim())
            })

            if (file) {
                data.append('profile_picture', file)
            }

            if (id) {
                await api.put(`/emp/employees/${id}`, data)
            } else {
                await api.post('/emp/employees', data)
            }

            navigate('/employees')
        } catch (error) {
            setError(getError(error))
        } finally {
            setLoading(false)
        }
    }

    if (fetching) return <p>Loading...</p>

    return (
        <div className="form-card">
            <h1>{id ? 'Edit Employee' : 'Add Employee'}</h1>

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSubmit}>
                <label>First Name</label>
                <input
                    name="first_name"
                    value={form.first_name}
                    onChange={handleChange}
                    maxLength={50}
                    required
                />

                <label>Last Name</label>
                <input
                    name="last_name"
                    value={form.last_name}
                    onChange={handleChange}
                    maxLength={50}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    maxLength={254}
                    required
                />

                <label>Position</label>
                <input
                    name="position"
                    value={form.position}
                    onChange={handleChange}
                    maxLength={100}
                    required
                />

                <label>Salary</label>
                <input
                    type="number"
                    name="salary"
                    value={form.salary}
                    onChange={handleChange}
                    min="0.01"
                    step="0.01"
                    required
                />

                <label>Date of Joining</label>
                <input
                    type="date"
                    name="date_of_joining"
                    value={form.date_of_joining}
                    onChange={handleChange}
                    required
                />

                <label>Department</label>
                <input
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                    maxLength={100}
                    required
                />

                <label>Profile Picture</label>
                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFile}
                />

                {preview && (
                    <img
                        className="image-preview"
                        src={preview}
                        alt="Preview"
                    />
                )}

                <button disabled={loading || loadFailed}>
                    {loading ? 'Saving...' : 'Save Employee'}
                </button>

                <Link to="/employees">Cancel</Link>
            </form>
        </div>
    )
}