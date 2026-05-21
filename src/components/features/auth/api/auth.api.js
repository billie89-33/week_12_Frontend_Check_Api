export async function loginApi({ email, password }) {
  return new Promise((resolve) => {
    window.localStorage.setItem('mock_session', 'active')

    setTimeout(() => {
      resolve({
        success: true,
        data: {
          id: 'pg_99',
          username: 'Bank Admin',
          email,
          role: 'admin',
        },
      })
    }, 300)
  })
}

export async function logoutApi() {
  return new Promise((resolve) => {
    window.localStorage.removeItem('mock_session')
    setTimeout(() => resolve({ success: true }), 200)
  })
}

export async function getMeApi() {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (window.localStorage.getItem('mock_session')) {
        resolve({
          success: true,
          data: {
            id: 'pg_99',
            username: 'Bank Admin',
            email: 'admin@bank.com',
            role: 'admin',
          },
        })
      } else {
        resolve({ success: false, error: 'No active session' })
      }
    }, 250)
  })
}
