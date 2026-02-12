import { motion } from 'framer-motion'
import { Shield, Target, Users, Award, Zap, Flag } from 'lucide-react'

const timelineData = [
  {
    year: '2020',
    title: 'Foundation',
    description: 'Sentinel Command was established with a vision to create an elite network of disciplined operatives.',
    icon: Shield,
  },
  {
    year: '2021',
    title: 'First Operations',
    description: 'Successfully completed our first 100 missions with a 95% success rate, establishing our reputation.',
    icon: Target,
  },
  {
    year: '2022',
    title: 'Global Expansion',
    description: 'Expanded operations to 30+ countries, building a truly international network of elite operatives.',
    icon: Flag,
  },
  {
    year: '2023',
    title: 'Elite Training Program',
    description: 'Launched our comprehensive training academy, producing some of the finest operatives in the field.',
    icon: Award,
  },
  {
    year: '2024',
    title: 'Technology Integration',
    description: 'Implemented cutting-edge systems for mission coordination and real-time communication.',
    icon: Zap,
  },
  {
    year: '2025',
    title: 'Community Growth',
    description: 'Reached 10,000 active members, establishing Sentinel Command as the premier operative network.',
    icon: Users,
  },
]

const Timeline = () => {
  return (
    <div className="relative">
      {/* Vertical Line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-army-green-600 via-army-green-500 to-army-green-600" />

      {/* Timeline Items */}
      <div className="space-y-12 md:space-y-24">
        {timelineData.map((item, index) => {
          const isEven = index % 2 === 0
          const Icon = item.icon

          return (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: isEven ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`relative flex items-center ${
                isEven ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Content */}
              <div className={`ml-12 md:ml-0 md:w-5/12 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-matte-black-light border border-tactical-800 rounded-lg p-6 hover:border-army-green-700 transition-colors"
                >
                  <span className="inline-block px-3 py-1 bg-army-green-600/20 border border-army-green-600/50 rounded text-sm font-heading text-army-green-400 mb-4">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-heading font-bold uppercase tracking-wider text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-tactical-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </div>

              {/* Center Icon */}
              <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-8 h-8 bg-army-green-600 rounded-full flex items-center justify-center border-4 border-matte-black"
                >
                  <Icon className="w-4 h-4 text-white" />
                </motion.div>
              </div>

              {/* Spacer for desktop */}
              <div className="hidden md:block md:w-5/12" />
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default Timeline
