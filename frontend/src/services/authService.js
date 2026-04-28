import api from './api'

// Register user
export const registerUser = async (email, password, name) => {
  const response = await api.post('/auth/register', {
    email,
    password,
    name,
  })
  return response.data
}

// Login user
export const loginUser = async (email, password) => {
  const response = await api.post('/auth/login', {
    email,
    password,
  })
  return response.data
}

// Google OAuth callback
export const googleOAuthCallback = async (googleToken) => {
  const response = await api.post('/auth/google', {
     credential: googleToken,
  })
  return response.data
}

// Get user profile
export const getUserProfile = async () => {
  const response = await api.get('/auth/profile')
  return response.data
}

// Update user profile
export const updateUserProfile = async (data) => {
  const response = await api.put('/auth/profile', data)
  return response.data
}

// Logout
export const logoutUser = async () => {
  await api.post('/auth/logout')
}
