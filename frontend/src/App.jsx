import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Signup from './pages/Signup'
import EmployeeList from './pages/EmployeeList'
import EmployeeForm from './pages/EmployeeForm'
import EmployeeDetails from './pages/EmployeeDetails'
import './App.css'

function PrivatePage({ children }) {
    return (
        <ProtectedRoute>
            <Navbar />
            {children}
        </ProtectedRoute>
    )
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/employees" replace />} />

                <Route path="/login" element={<Login />} />

                <Route path="/signup" element={<Signup />} />

                <Route path="/employees" element={
                    <PrivatePage>
                        <EmployeeList />
                    </PrivatePage>
                } />

                <Route path="/employees/add" element={
                    <PrivatePage>
                        <EmployeeForm />
                    </PrivatePage>
                } />

                <Route path="/employees/:id" element={
                    <PrivatePage>
                        <EmployeeDetails />
                    </PrivatePage>
                } />

                <Route path="/employees/:id/edit" element={
                    <PrivatePage>
                        <EmployeeForm />
                    </PrivatePage>
                } />

                <Route path="*" element={
                    <Navigate to="/" replace />
                } />
            </Routes>
        </BrowserRouter>
    )
}