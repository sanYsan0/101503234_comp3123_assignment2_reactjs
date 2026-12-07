import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
})

api.interceptors.request.use(config => {
    const token = localStorage.getItem('token')

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

api.interceptors.response.use(
    response => response,
    error => {
        if (
            error.response?.status === 401 &&
            !error.config?.url?.includes('/user/login') &&
            !error.config?.url?.includes('/user/signup')
        ) {
            localStorage.removeItem('token')
            window.location.href = '/login'
        }

        return Promise.reject(error)
    }
)

export function getError(error) {
    if (error.response?.status === 429) {
        return 'Too many requests. Please try again later.'
    }

    return error.response?.data?.message ||
        'Unable to complete the request.'
}

export const imageURL = api.defaults.baseURL.replace(/\/api\/v1\/?$/, '')

export default api