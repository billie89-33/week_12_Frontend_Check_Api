export async function loginApi({ email, password }) {
  return new Promise((resolve) => {
    window.localStorage.setItem('mock_session', 'active')
    window.localStorage.setItem('userEmail', email)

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
    window.localStorage.removeItem('userEmail')
    setTimeout(() => resolve({ success: true }), 200)
  })
}

export async function getMeApi() {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (window.localStorage.getItem('mock_session')) {
        const email = window.localStorage.getItem('userEmail') || 'admin@bank.com'
        resolve({
          success: true,
          data: {
            id: 'pg_99',
            username: 'Bank Admin',
            email,
            role: 'admin',
          },
        })
      } else {
        resolve({ success: false, error: 'No active session' })
      }
    }, 250)
  })
}
