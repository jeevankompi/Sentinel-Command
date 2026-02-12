import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext(null)

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

const themes = {
  dark: {
    name: 'Dark',
    bgPrimary: 'bg-matte-black',
    bgSecondary: 'bg-matte-black-light',
    textPrimary: 'text-tactical-100',
    textSecondary: 'text-tactical-400',
    accent: 'army-green',
    borderColor: 'border-tactical-800',
  },
  tactical: {
    name: 'Tactical Green',
    bgPrimary: 'bg-army-green-950',
    bgSecondary: 'bg-army-green-900',
    textPrimary: 'text-army-green-100',
    textSecondary: 'text-army-green-300',
    accent: 'army-green',
    borderColor: 'border-army-green-800',
  },
  highContrast: {
    name: 'High Contrast',
    bgPrimary: 'bg-black',
    bgSecondary: 'bg-tactical-950',
    textPrimary: 'text-white',
    textSecondary: 'text-tactical-300',
    accent: 'accent-orange',
    borderColor: 'border-tactical-700',
  },
}

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('dark')
  const [accessibilityMode, setAccessibilityMode] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('sentinel_theme')
    
    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(savedTheme)
    }
    // Accessibility mode always starts off - not persisted
  }, [])

  const changeTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName)
      localStorage.setItem('sentinel_theme', themeName)
    }
  }

  const toggleAccessibility = () => {
    const newValue = !accessibilityMode
    setAccessibilityMode(newValue)
  }

  // Apply accessibility classes to body
  useEffect(() => {
    if (accessibilityMode) {
      document.body.classList.add('accessibility-mode')
    } else {
      document.body.classList.remove('accessibility-mode')
    }
  }, [accessibilityMode])

  const theme = themes[currentTheme]

  const value = {
    currentTheme,
    theme,
    themes,
    changeTheme,
    accessibilityMode,
    toggleAccessibility,
  }

  return (
    <ThemeContext.Provider value={value}>
      <div className={`${theme.bgPrimary} ${theme.textPrimary} min-h-screen transition-colors duration-300 ${accessibilityMode ? 'a11y-active' : ''}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}
