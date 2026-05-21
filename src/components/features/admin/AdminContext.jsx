import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { createUserApi, deleteUserApi, fetchUsersApi, updateUserApi } from './api/admin.api'

const AdminContext = createContext(null)

export function AdminProvider({ children }) {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadUsers() {
      setLoading(true)
      try {
        const response = await fetchUsersApi()
        if (response.success) {
          setUsers(response.data)
          setError(null)
        } else {
          setError('Unable to load users')
        }
      } catch (err) {
        setError('Unable to load users')
      } finally {
        setLoading(false)
      }
    }

    loadUsers()
  }, [])

  const createUser = async (user) => {
    setLoading(true)
    try {
      const response = await createUserApi(user)
      if (response.success) {
        setUsers((current) => [response.data, ...current])
        setError(null)
      }
      return response
    } catch (err) {
      return { success: false, error: 'Unable to create user' }
    } finally {
      setLoading(false)
    }
  }

  const updateUser = async (id, changes) => {
    setLoading(true)
    try {
      const response = await updateUserApi(id, changes)
      if (response.success) {
        setUsers((current) => current.map((item) => (item.id === id ? response.data : item)))
        setError(null)
      }
      return response
    } catch (err) {
      return { success: false, error: 'Unable to update user' }
    } finally {
      setLoading(false)
    }
  }

  const deleteUser = async (id) => {
    setLoading(true)
    try {
      const response = await deleteUserApi(id)
      if (response.success) {
        setUsers((current) => current.filter((item) => item.id !== id))
        setError(null)
      }
      return response
    } catch (err) {
      return { success: false, error: 'Unable to delete user' }
    } finally {
      setLoading(false)
    }
  }

  const value = useMemo(
    () => ({ users, loading, error, createUser, updateUser, deleteUser }),
    [users, loading, error]
  )

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
}

export function useAdmin() {
  return useContext(AdminContext)
}
