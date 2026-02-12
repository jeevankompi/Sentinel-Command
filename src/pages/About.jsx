import { motion } from 'framer-motion'
import { Shield, Target, Award, Users } from 'lucide-react'
import Timeline from '../components/about/Timeline'

const About = () => {
  const values = [
    {
      icon: Shield,
      title: 'Honor',
      description: 'We uphold the highest standards of integrity in every mission and interaction.',
    },
    {
      icon: Target,
      title: 'Precision',
      description: 'Every action is calculated, every decision is deliberate, every outcome is intentional.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We never settle for good enough. Excellence is not a goal, it is a standard.',
    },
    {
      icon: Users,
      title: 'Brotherhood',
      description: 'We stand together as one unit, bound by trust, loyalty, and shared purpose.',
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-army-green-950/50 to-matte-black" />

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-heading uppercase tracking-widest text-army-green-500 mb-4 block">
              Our Mission
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold uppercase tracking-wider text-white mb-6">
              About Sentinel Command
            </h1>
            <p className="text-tactical-400 text-lg max-w-2xl mx-auto leading-relaxed">
              We are more than an organization. We are a brotherhood of elite operatives 
              united by a common purpose: to achieve excellence through discipline, 
              strength, and unwavering unity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-24 px-4 bg-matte-black-dark">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <span className="text-sm font-heading uppercase tracking-widest text-army-green-500 mb-4 block">
                Who We Are
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold uppercase tracking-wider text-white mb-6">
                Forged in Discipline
              </h2>
              <div className="space-y-4 text-tactical-400">
                <p>
                  Sentinel Command was founded on the belief that true strength comes 
                  not from individual prowess, but from the unbreakable bonds formed 
                  between dedicated operatives working toward a common goal.
                </p>
                <p>
                  Our members come from diverse backgrounds, but share a commitment 
                  to excellence that sets them apart. Through rigorous training, 
                  strategic thinking, and mutual support, we transform potential 
                  into unstoppable capability.
                </p>
                <p>
                  Today, Sentinel Command stands as a beacon for those who refuse 
                  to accept mediocrity. We are the elite, the dedicated, the 
                  uncompromising few who demand more from ourselves and from life.
                </p>
              </div>
            </div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-matte-black border border-tactical-800 rounded-xl p-8"
              >
                <div className="text-center">
                  <div className="w-20 h-20 bg-army-green-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                    <Shield className="w-10 h-10 text-white" />
                  </div>
                  <blockquote className="text-xl font-heading italic text-white mb-4">
                    "In unity, we find strength. In discipline, we find purpose. 
                    In excellence, we find victory."
                  </blockquote>
                  <cite className="text-army-green-400 font-heading uppercase tracking-wider text-sm">
                    — Sentinel Command Creed
                  </cite>
                </div>
              </motion.div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 border-t-2 border-r-2 border-army-green-600/50" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 border-b-2 border-l-2 border-army-green-600/50" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 px-4 bg-matte-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-heading uppercase tracking-widest text-army-green-500 mb-4 block">
              What We Stand For
            </span>
            <h2 className="section-title mb-6">Our Core Values</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-matte-black-light border border-tactical-800 rounded-lg p-6 text-center hover:border-army-green-700 transition-colors group"
              >
                <div className="w-14 h-14 bg-army-green-600/20 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-army-green-600/30 transition-colors">
                  <value.icon className="w-7 h-7 text-army-green-400" />
                </div>
                <h3 className="text-lg font-heading font-bold uppercase tracking-wider text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-tactical-500 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 px-4 bg-matte-black-dark">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-heading uppercase tracking-widest text-army-green-500 mb-4 block">
              Our Journey
            </span>
            <h2 className="section-title mb-6">Mission Timeline</h2>
            <p className="text-tactical-400 max-w-2xl mx-auto">
              From humble beginnings to a global network of elite operatives, 
              trace the milestones that shaped Sentinel Command.
            </p>
          </motion.div>

          <Timeline />
        </div>
      </section>
    </div>
  )
}

export default About
