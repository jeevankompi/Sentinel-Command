import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Button from '../ui/Button'
import AnimatedBackground from './AnimatedBackground'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-matte-black/50 via-transparent to-matte-black z-10" />
      
      {/* Scan Line Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-army-green-500/5 to-transparent h-[200%] animate-scan" />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-30 text-center px-4 max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-2 bg-army-green-600/20 border border-army-green-600/50 rounded-full mb-8"
        >
          <span className="w-2 h-2 bg-army-green-500 rounded-full animate-pulse" />
          <span className="text-sm font-heading uppercase tracking-wider text-army-green-400">
            Command Center Active
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-bold uppercase tracking-wider mb-6"
        >
          <span className="text-white text-shadow-glow">SENTINEL</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-army-green-400 via-army-green-500 to-army-green-600">
            COMMAND
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-3xl font-heading uppercase tracking-[0.3em] text-tactical-400 mb-12"
        >
          Discipline. Strength. Unity.
        </motion.p>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-tactical-400 text-lg max-w-2xl mx-auto mb-12"
        >
          Join an elite network of operatives dedicated to excellence. 
          Master your skills, forge unbreakable bonds, and rise through the ranks.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/signup">
            <Button variant="primary" className="min-w-[200px]">
              Join the Force
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary" className="min-w-[200px]">
              Access Command
            </Button>
          </Link>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-army-green-500 opacity-50" />
        </motion.div>
      </motion.div>

      {/* Corner Decorations */}
      <div className="absolute top-20 left-0 w-32 h-32 border-l-2 border-t-2 border-army-green-600/30 z-20" />
      <div className="absolute top-20 right-0 w-32 h-32 border-r-2 border-t-2 border-army-green-600/30 z-20" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-army-green-600/30 z-20" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-army-green-600/30 z-20" />
    </section>
  )
}

export default Hero
