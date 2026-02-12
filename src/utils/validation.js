export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePassword = (password) => {
  // At least 6 characters
  return password.length >= 6
}

export const validateName = (name) => {
  return name.trim().length >= 2
}

export const validateForm = (fields) => {
  const errors = {}

  if (fields.name !== undefined && !validateName(fields.name)) {
    errors.name = 'Name must be at least 2 characters'
  }

  if (fields.email !== undefined && !validateEmail(fields.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (fields.password !== undefined && !validatePassword(fields.password)) {
    errors.password = 'Password must be at least 6 characters'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
