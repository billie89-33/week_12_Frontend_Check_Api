import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../../../hooks/useAuth'

export function useLoginForm() {
  const [values, setValues] = useState({ email: 'admin@bank.com', password: 'password123' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const { user, login } = useAuth()

  useEffect(() => {
    const savedEmail = window.localStorage.getItem('userEmail')
    if (user || savedEmail) {
      navigate('/profile', { replace: true })
    }
  }, [user, navigate])

  const handleChange = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1600))
      const response = await login(values.email, values.password)
      if (response.success) {
        window.localStorage.setItem('userEmail', values.email)
        navigate('/profile')
      } else {
        setError(response.error || 'Login failed')
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    values,
    showPassword,
    setShowPassword,
    error,
    isSubmitting,
    handleChange,
    handleSubmit,
  }
}
