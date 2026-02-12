import { motion } from 'framer-motion'

const ProgressBar = ({ 
  label, 
  value, 
  maxValue = 100,
  color = 'army-green',
  showPercentage = true,
  className = '',
}) => {
  const percentage = Math.min((value / maxValue) * 100, 100)

  const colorClasses = {
    'army-green': 'bg-army-green-500',
    'accent-orange': 'bg-accent-orange-500',
    'tactical': 'bg-tactical-400',
  }

  return (
    <div className={`${className}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-heading uppercase tracking-wider text-tactical-300">
          {label}
        </span>
        {showPercentage && (
          <span className="text-sm font-heading text-army-green-400">
            {Math.round(percentage)}%
          </span>
        )}
      </div>
      
      <div className="h-2 bg-matte-black-dark rounded-full overflow-hidden border border-tactical-800">
        <motion.div
          className={`h-full ${colorClasses[color]} rounded-full`}
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ 
            duration: 1, 
            ease: 'easeOut',
            delay: 0.2 
          }}
        />
      </div>
    </div>
  )
}

export default ProgressBar
