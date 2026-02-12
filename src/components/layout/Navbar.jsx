import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Shield, User, LogOut, Settings } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { isAuthenticated, user, logout } = useAuth()
  const { accessibilityMode, toggleAccessibility } = useTheme()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
    setIsOpen(false)
  }

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ]

  const authItems = isAuthenticated
    ? [{ name: 'Profile', path: '/profile' }]
    : [
        { name: 'Login', path: '/login' },
        { name: 'Sign Up', path: '/signup' },
      ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-matte-black/95 backdrop-blur-md border-b border-tactical-800' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              className="w-10 h-10 bg-army-green-600 rounded flex items-center justify-center"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Shield className="w-6 h-6 text-white" />
            </motion.div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-heading font-bold tracking-wider text-white group-hover:text-army-green-400 transition-colors">
                SENTINEL
              </h1>
              <p className="text-xs text-tactical-500 tracking-widest">COMMAND</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'nav-link-active' : ''}`
                }
              >
                {item.name}
              </NavLink>
            ))}
            
            {authItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'nav-link-active' : ''}`
                }
              >
                {item.name}
              </NavLink>
            ))}

            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="nav-link flex items-center gap-2 text-red-400 hover:text-red-300"
              >
                <LogOut size={16} />
                Logout
              </button>
            )}

            {/* Accessibility Toggle */}
            <button
              onClick={toggleAccessibility}
              className={`p-2 rounded border transition-all ${
                accessibilityMode 
                  ? 'border-army-green-500 bg-army-green-600/20 text-army-green-400' 
                  : 'border-tactical-700 text-tactical-500 hover:text-tactical-300'
              }`}
              title="Toggle Accessibility Mode"
            >
              <Settings size={18} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-tactical-400 hover:text-white transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-matte-black-light border-b border-tactical-800"
          >
            <div className="px-4 py-6 space-y-4">
              {isAuthenticated && user && (
                <div className="flex items-center gap-3 pb-4 border-b border-tactical-800">
                  <div className="w-10 h-10 bg-army-green-600 rounded-full flex items-center justify-center">
                    <User size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-heading text-white">{user.name}</p>
                    <p className="text-xs text-tactical-500">{user.role}</p>
                  </div>
                </div>
              )}
              
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block py-2 font-heading uppercase tracking-wider transition-colors ${
                      isActive ? 'text-army-green-400' : 'text-tactical-400 hover:text-white'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              {authItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block py-2 font-heading uppercase tracking-wider transition-colors ${
                      isActive ? 'text-army-green-400' : 'text-tactical-400 hover:text-white'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              {isAuthenticated && (
                <button
                  onClick={handleLogout}
                  className="block w-full text-left py-2 font-heading uppercase tracking-wider text-red-400 hover:text-red-300 transition-colors"
                >
                  Logout
                </button>
              )}

              <button
                onClick={toggleAccessibility}
                className="flex items-center gap-2 py-2 font-heading uppercase tracking-wider text-tactical-400 hover:text-white transition-colors"
              >
                <Settings size={16} />
                {accessibilityMode ? 'Disable' : 'Enable'} Accessibility
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
