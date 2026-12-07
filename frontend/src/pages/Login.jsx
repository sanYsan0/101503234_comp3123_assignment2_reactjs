import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api, { getError } from '../api'

export default function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    async function handleLogin(e) {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const data = username.includes('@')
                ? { email: username, password }
                : { username, password }

            const response = await api.post('/user/login', data)

            localStorage.setItem('token', response.data.token)
            navigate('/employees')
        } catch (error) {
            setError(getError(error))
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-card">
            <h1>Login</h1>

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleLogin}>
                <label>Username or Email</label>
                <input
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />

                <button disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>
            </form>

            <p>
                Don't have an account? <Link to="/signup">Sign Up</Link>
            </p>
        </div>
    )
}