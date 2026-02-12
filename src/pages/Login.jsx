import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Lock, Shield, ArrowRight, CheckCircle } from 'lucide-react'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'
import { validateForm } from '../utils/validation'

const Login = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [showWelcome, setShowWelcome] = useState(false)
  const [userName, setUserName] = useState('')
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')

  const from = location.state?.from?.pathname || '/profile'

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    setServerError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')

    // Validate
    const validation = validateForm(formData)
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    setIsLoading(true)

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const result = login(formData.email, formData.password)

    if (result.success) {
      // Get user name for welcome message
      const session = JSON.parse(localStorage.getItem('sentinel_session'))
      setUserName(session?.name || 'Commander')
      setShowWelcome(true)
      
      // Navigate after showing welcome
      setTimeout(() => {
        navigate(from, { replace: true })
      }, 2000)
    } else {
      setServerError(result.error)
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4 py-12">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-br from-matte-black via-army-green-950/30 to-matte-black" />

      {/* Welcome Overlay */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-matte-black/90 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-20 h-20 bg-army-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle className="w-10 h-10 text-white" />
              </motion.div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold uppercase tracking-wider text-white mb-4">
                Welcome Back
              </h2>
              <p className="text-xl font-heading text-army-green-400">
                Commander <span className="text-white">{userName}</span>
              </p>
              <div className="mt-8 flex items-center justify-center gap-2 text-tactical-500">
                <div className="w-2 h-2 bg-army-green-500 rounded-full animate-pulse" />
                <span className="text-sm">Accessing Command Center...</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Card */}
        <div className="bg-matte-black-light/80 backdrop-blur-xl border border-tactical-800 rounded-2xl p-8 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="w-16 h-16 bg-army-green-600 rounded-xl flex items-center justify-center mx-auto mb-4"
            >
              <Shield className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-2xl font-heading font-bold uppercase tracking-wider text-white mb-2">
              Access Command
            </h1>
            <p className="text-tactical-500 text-sm">
              Enter your credentials to continue
            </p>
          </div>

          {/* Server Error */}
          <AnimatePresence>
            {serverError && (
              <motion.div
                initial={{ opacity: 0, y: -10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -10, height: 0 }}
                className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg overflow-hidden"
              >
                <p className="text-red-400 text-sm text-center">{serverError}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Email Address"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              icon={Mail}
            />

            <Input
              label="Password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              icon={Lock}
            />

            <Button
              type="submit"
              variant="primary"
              loading={isLoading}
              className="w-full flex items-center justify-center gap-2"
            >
              {!isLoading && (
                <>
                  Access Command
                  <ArrowRight size={18} />
                </>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-tactical-800" />
            <span className="text-tactical-600 text-sm">OR</span>
            <div className="flex-1 h-px bg-tactical-800" />
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-tactical-500">
            New to Sentinel Command?{' '}
            <Link
              to="/signup"
              className="text-army-green-400 hover:text-army-green-300 transition-colors font-medium"
            >
              Join the Force
            </Link>
          </p>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -top-4 -left-4 w-8 h-8 border-l-2 border-t-2 border-army-green-600/50" />
        <div className="absolute -top-4 -right-4 w-8 h-8 border-r-2 border-t-2 border-army-green-600/50" />
        <div className="absolute -bottom-4 -left-4 w-8 h-8 border-l-2 border-b-2 border-army-green-600/50" />
        <div className="absolute -bottom-4 -right-4 w-8 h-8 border-r-2 border-b-2 border-army-green-600/50" />
      </motion.div>
    </div>
  )
}

export default Login
