const STORAGE_KEY = 'admin_users'

const initialUsers = [
  { id: 'u1', name: 'Natasha', email: 'natasha@example.com', role: 'customer' },
  { id: 'u2', name: 'Preecha', email: 'preecha@example.com', role: 'customer' },
  { id: 'u3', name: 'Bank Admin', email: 'admin@bank.com', role: 'admin' },
]

function getStoredUsers() {
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialUsers))
    return [...initialUsers]
  }

  try {
    return JSON.parse(raw)
  } catch (error) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialUsers))
    return [...initialUsers]
  }
}

function saveStoredUsers(users) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
}

export async function fetchUsersApi() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, data: getStoredUsers() })
    }, 250)
  })
}

export async function createUserApi(user) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const users = getStoredUsers()
      const newUser = {
        id: `u${Date.now()}`,
        name: user.name,
        email: user.email,
        role: user.role,
      }
      const updated = [newUser, ...users]
      saveStoredUsers(updated)
      resolve({ success: true, data: newUser })
    }, 250)
  })
}

export async function updateUserApi(id, changes) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const users = getStoredUsers()
      const updated = users.map((item) => (item.id === id ? { ...item, ...changes } : item))
      saveStoredUsers(updated)
      const user = updated.find((item) => item.id === id)
      resolve({ success: true, data: user })
    }, 250)
  })
}

export async function deleteUserApi(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const users = getStoredUsers()
      const updated = users.filter((item) => item.id !== id)
      saveStoredUsers(updated)
      resolve({ success: true, data: { id } })
    }, 250)
  })
}
