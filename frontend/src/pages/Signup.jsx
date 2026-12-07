import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api, { getError } from '../api'

export default function Signup() {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    async function handleSignup(e) {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            await api.post('/user/signup', {
                username,
                email,
                password
            })

            navigate('/login')
        } catch (error) {
            setError(getError(error))
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-card">
            <h1>Sign Up</h1>

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSignup}>
                <label>Username</label>
                <input
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    minLength={8}
                    required
                />

                <button disabled={loading}>
                    {loading ? 'Creating account...' : 'Sign Up'}
                </button>
            </form>

            <p>
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </div>
    )
}