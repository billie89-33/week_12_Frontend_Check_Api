import { useMemo, useState } from 'react'
import { AdminProvider, useAdmin } from '../../components/features/admin/AdminContext'

function AdminUsersContent() {
  const { users, loading, error, createUser, updateUser, deleteUser } = useAdmin()
  const [form, setForm] = useState({ name: '', email: '', role: 'customer' })
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({ name: '', email: '', role: '' })
  const [message, setMessage] = useState('')

  const handleChange = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleEditChange = (field) => (event) => {
    setEditData((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const response = await createUser(form)
    if (response.success) {
      setForm({ name: '', email: '', role: 'customer' })
      setMessage('User added successfully.')
    } else {
      setMessage(response.error || 'Unable to add user.')
    }
    setTimeout(() => setMessage(''), 2500)
  }

  const handleEdit = (user) => {
    setEditingId(user.id)
    setEditData({ name: user.name, email: user.email, role: user.role })
    setMessage('')
  }

  const handleSave = async (id) => {
    const response = await updateUser(id, editData)
    if (response.success) {
      setEditingId(null)
      setMessage('User updated successfully.')
    } else {
      setMessage(response.error || 'Unable to update user.')
    }
    setTimeout(() => setMessage(''), 2500)
  }

  const handleDelete = async (id) => {
    const response = await deleteUser(id)
    if (response.success) {
      setMessage('User removed successfully.')
    } else {
      setMessage(response.error || 'Unable to delete user.')
    }
    setTimeout(() => setMessage(''), 2500)
  }

  const sortedUsers = useMemo(
    () => [...users].sort((a, b) => a.name.localeCompare(b.name)),
    [users]
  )

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-xl shadow-slate-950/20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Admin Users</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Manage all users</h2>
            <p className="mt-2 text-slate-400">เพิ่ม ลบ หรือปรับข้อมูลบัญชีผู้ใช้ได้ทันที</p>
          </div>
          <div className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">Total users: {users.length}</div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-xl shadow-slate-950/20">
          <h3 className="text-xl font-semibold text-white">Create a new user</h3>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block text-sm text-slate-300">
                Name
                <input
                  value={form.name}
                  onChange={handleChange('name')}
                  className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400"
                  required
                />
              </label>
              <label className="block text-sm text-slate-300">
                Email
                <input
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400"
                  required
                />
              </label>
              <label className="block text-sm text-slate-300">
                Role
                <select
                  value={form.role}
                  onChange={handleChange('role')}
                  className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400"
                >
                  <option value="customer">customer</option>
                  <option value="admin">admin</option>
                </select>
              </label>
            </div>
            <button type="submit" className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
              Add user
            </button>
          </form>
          {message && <p className="mt-4 text-sm text-cyan-300">{message}</p>}
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-xl shadow-slate-950/20">
          <h3 className="text-xl font-semibold text-white">Quick actions</h3>
          <p className="mt-3 text-slate-400">ใช้ฟอร์มนี้เพื่อสร้างบัญชีผู้ใช้ใหม่และจัดการบทบาทได้ง่าย</p>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-4 shadow-xl shadow-slate-950/20">
        <table className="min-w-full text-left text-sm text-slate-300">
          <thead className="border-b border-slate-800 text-slate-400">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {loading ? (
              <tr>
                <td colSpan="4" className="px-4 py-8 text-center text-slate-500">Loading users...</td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="4" className="px-4 py-8 text-center text-rose-300">{error}</td>
              </tr>
            ) : sortedUsers.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-4 py-8 text-center text-slate-500">No users found.</td>
              </tr>
            ) : (
              sortedUsers.map((user) => (
                <tr key={user.id} className="transition hover:bg-slate-950/60">
                  <td className="px-4 py-4 align-top text-white">
                    {editingId === user.id ? (
                      <input
                        value={editData.name}
                        onChange={handleEditChange('name')}
                        className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                      />
                    ) : (
                      user.name
                    )}
                  </td>
                  <td className="px-4 py-4 align-top">
                    {editingId === user.id ? (
                      <input
                        type="email"
                        value={editData.email}
                        onChange={handleEditChange('email')}
                        className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                      />
                    ) : (
                      user.email
                    )}
                  </td>
                  <td className="px-4 py-4 align-top">
                    {editingId === user.id ? (
                      <select
                        value={editData.role}
                        onChange={handleEditChange('role')}
                        className="w-full rounded-3xl border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none focus:border-cyan-400"
                      >
                        <option value="customer">customer</option>
                        <option value="admin">admin</option>
                      </select>
                    ) : (
                      user.role
                    )}
                  </td>
                  <td className="px-4 py-4 align-top">
                    {editingId === user.id ? (
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleSave(user.id)}
                          className="rounded-3xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="rounded-3xl border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-600"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(user)}
                          className="rounded-3xl bg-slate-800 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-700"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(user.id)}
                          className="rounded-3xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-400"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function UsersPage() {
  return (
    <AdminProvider>
      <AdminUsersContent />
    </AdminProvider>
  )
}
