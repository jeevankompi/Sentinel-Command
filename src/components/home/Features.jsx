import { motion } from 'framer-motion'
import { Sword, Target, Users } from 'lucide-react'
import Card from '../ui/Card'

const features = [
  {
    icon: Sword,
    title: 'Strength',
    description: 'Build unshakeable physical and mental fortitude through rigorous training and discipline.',
    color: 'army-green',
  },
  {
    icon: Target,
    title: 'Strategy',
    description: 'Master tactical thinking and precision planning to overcome any obstacle in your path.',
    color: 'accent-orange',
  },
  {
    icon: Users,
    title: 'Unity',
    description: 'Forge unbreakable bonds with fellow operatives and become part of an elite brotherhood.',
    color: 'army-green',
  },
]

const Features = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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
    <section className="py-24 px-4 bg-matte-black-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-heading uppercase tracking-widest text-army-green-500 mb-4 block">
            Our Core Values
          </span>
          <h2 className="section-title mb-6">The Foundation of Excellence</h2>
          <p className="text-tactical-400 max-w-2xl mx-auto">
            Three pillars that define every operative in Sentinel Command. 
            These principles guide our training, our missions, and our brotherhood.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {features.map((feature, index) => (
            <motion.div key={feature.title} variants={itemVariants}>
              <Card glow className="h-full text-center group">
                {/* Icon */}
                <div className={`
                  w-16 h-16 mx-auto mb-6 rounded-lg 
                  flex items-center justify-center
                  bg-${feature.color === 'army-green' ? 'army-green-600' : 'accent-orange-600'}/20
                  border border-${feature.color === 'army-green' ? 'army-green-600' : 'accent-orange-600'}/50
                  group-hover:bg-${feature.color === 'army-green' ? 'army-green-600' : 'accent-orange-600'}/30
                  transition-all duration-300
                `}>
                  <feature.icon 
                    className={`w-8 h-8 ${
                      feature.color === 'army-green' ? 'text-army-green-400' : 'text-accent-orange-400'
                    }`} 
                  />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-heading font-bold uppercase tracking-wider text-white mb-4">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-tactical-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative Line */}
                <div className={`
                  w-12 h-1 mx-auto mt-6 rounded-full
                  bg-gradient-to-r from-transparent 
                  via-${feature.color === 'army-green' ? 'army-green-500' : 'accent-orange-500'} 
                  to-transparent
                  opacity-0 group-hover:opacity-100 transition-opacity duration-300
                `} />
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: '10K+', label: 'Active Operatives' },
            { value: '500+', label: 'Missions Completed' },
            { value: '98%', label: 'Success Rate' },
            { value: '24/7', label: 'Command Support' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-heading font-bold text-army-green-400 mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-heading uppercase tracking-wider text-tactical-500">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Features
