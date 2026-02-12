import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const session = localStorage.getItem('sentinel_session')
    if (session) {
      const userData = JSON.parse(session)
      setUser(userData)
    }
    setIsLoading(false)
  }, [])

  const signUp = (name, email, password) => {
    // Get existing users or create empty array
    const existingUsers = JSON.parse(localStorage.getItem('sentinel_users') || '[]')
    
    // Check if user already exists
    const userExists = existingUsers.find(u => u.email === email)
    if (userExists) {
      return { success: false, error: 'User with this email already exists' }
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // In a real app, this would be hashed
      role: 'Commander',
      program: '2nd Year BTech',
      semester: '4th',
      department: 'CSE',
      enrollmentNo: '2403031050124',
      bio: 'Elite operative ready for duty.',
      skills: [
        { name: 'Combat', level: 75 },
        { name: 'Strategy', level: 60 },
        { name: 'Leadership', level: 80 },
        { name: 'Tactics', level: 70 },
      ],
      socialLinks: {
        linkedin: '',
        instagram: '',
        facebook: '',
        twitter: '',
      },
      createdAt: new Date().toISOString(),
    }

    // Save user
    existingUsers.push(newUser)
    localStorage.setItem('sentinel_users', JSON.stringify(existingUsers))

    // Create session (without password)
    const sessionData = { ...newUser }
    delete sessionData.password
    localStorage.setItem('sentinel_session', JSON.stringify(sessionData))
    setUser(sessionData)

    return { success: true }
  }

  const login = (email, password) => {
    const existingUsers = JSON.parse(localStorage.getItem('sentinel_users') || '[]')
    const foundUser = existingUsers.find(u => u.email === email && u.password === password)

    if (!foundUser) {
      return { success: false, error: 'Invalid credentials' }
    }

    // Create session (without password)
    const sessionData = { ...foundUser }
    delete sessionData.password
    localStorage.setItem('sentinel_session', JSON.stringify(sessionData))
    setUser(sessionData)

    return { success: true }
  }

  const logout = () => {
    localStorage.removeItem('sentinel_session')
    // Reset theme to default
    localStorage.setItem('sentinel_theme', 'dark')
    localStorage.setItem('sentinel_accessibility', 'false')
    // Remove accessibility class from body
    document.body.classList.remove('accessibility-mode')
    setUser(null)
  }

  const updateProfile = (updates) => {
    // Update user in session
    const updatedUser = { ...user, ...updates }
    localStorage.setItem('sentinel_session', JSON.stringify(updatedUser))
    setUser(updatedUser)

    // Update user in users list
    const existingUsers = JSON.parse(localStorage.getItem('sentinel_users') || '[]')
    const userIndex = existingUsers.findIndex(u => u.id === user.id)
    if (userIndex !== -1) {
      existingUsers[userIndex] = { ...existingUsers[userIndex], ...updates }
      localStorage.setItem('sentinel_users', JSON.stringify(existingUsers))
    }

    return { success: true }
  }

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    signUp,
    login,
    logout,
    updateProfile,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
