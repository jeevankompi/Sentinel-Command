import { motion } from 'framer-motion'
import { Palette, Check } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

const ThemeSelector = () => {
  const { currentTheme, themes, changeTheme } = useTheme()

  const themeOptions = [
    { 
      key: 'dark', 
      name: 'Dark', 
      colors: ['#121212', '#1e1e1e', '#4a6b4c'],
      description: 'Classic dark mode'
    },
    { 
      key: 'tactical', 
      name: 'Tactical Green', 
      colors: ['#111a12', '#1a261b', '#729475'],
      description: 'Military green theme'
    },
    { 
      key: 'highContrast', 
      name: 'High Contrast', 
      colors: ['#000000', '#0a0a0a', '#f97316'],
      description: 'Maximum visibility'
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-matte-black-light border border-tactical-800 rounded-xl p-6"
    >
      <h3 className="text-lg font-heading font-bold uppercase tracking-wider text-white mb-6 flex items-center gap-2">
        <Palette className="w-5 h-5 text-army-green-400" />
        Theme Settings
      </h3>

      <div className="space-y-3">
        {themeOptions.map((theme) => (
          <button
            key={theme.key}
            onClick={() => changeTheme(theme.key)}
            className={`w-full flex items-center gap-4 p-4 rounded-lg border transition-all ${
              currentTheme === theme.key
                ? 'border-army-green-500 bg-army-green-600/10'
                : 'border-tactical-800 hover:border-tactical-700'
            }`}
          >
            {/* Color Preview */}
            <div className="flex -space-x-1">
              {theme.colors.map((color, index) => (
                <div
                  key={index}
                  className="w-6 h-6 rounded-full border-2 border-matte-black"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>

            {/* Theme Info */}
            <div className="flex-1 text-left">
              <span className="block text-sm font-heading text-white">
                {theme.name}
              </span>
              <span className="block text-xs text-tactical-600">
                {theme.description}
              </span>
            </div>

            {/* Selected Indicator */}
            {currentTheme === theme.key && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-6 h-6 bg-army-green-600 rounded-full flex items-center justify-center"
              >
                <Check className="w-4 h-4 text-white" />
              </motion.div>
            )}
          </button>
        ))}
      </div>
    </motion.div>
  )
}

export default ThemeSelector
