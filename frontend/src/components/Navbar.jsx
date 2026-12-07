import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
    const navigate = useNavigate()

    function logout() {
        localStorage.removeItem('token')
        navigate('/login')
    }

    return (
        <nav className="navbar">
            <h2>Employee Management</h2>

            <div>
                <Link to="/employees">Employees</Link>
                <Link to="/employees/add">Add Employee</Link>
                <button onClick={logout}>Logout</button>
            </div>
        </nav>
    )
}