import { motion } from 'framer-motion'

const Card = ({ 
  children, 
  className = '', 
  glow = false,
  hover = true,
  ...props 
}) => {
  return (
    <motion.div
      className={`
        ${glow ? 'card-glow' : 'card'}
        ${className}
      `}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={hover ? { 
        y: -5,
        transition: { duration: 0.2 }
      } : undefined}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Card
