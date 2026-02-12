import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Zap, Lock } from 'lucide-react'
import Hero from '../components/home/Hero'
import Features from '../components/home/Features'
import Button from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'

const Home = () => {
  const { isAuthenticated, user } = useAuth()

  return (
    <div>
      {/* Dynamic Welcome Message */}
      {isAuthenticated && user && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-24 right-4 z-40 bg-army-green-600/20 border border-army-green-600/50 rounded-lg px-4 py-3 backdrop-blur-sm"
        >
          <p className="text-sm font-heading text-army-green-400">
            Welcome back, Commander{' '}
            <span className="text-white font-bold">{user.name}</span>
          </p>
        </motion.div>
      )}

      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <Features />

      {/* CTA Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-matte-black-dark via-army-green-950/50 to-matte-black-dark" />
        
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-heading uppercase tracking-widest text-army-green-500 mb-4 block">
              Ready to Begin?
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase tracking-wider text-white mb-6">
              Your Mission Awaits
            </h2>
            <p className="text-tactical-400 text-lg mb-10 max-w-2xl mx-auto">
              Step into the command center and unlock your potential. 
              Every great operative started with a single decision.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {!isAuthenticated ? (
                <>
                  <Link to="/signup">
                    <Button variant="accent" className="flex items-center gap-2">
                      Begin Your Journey
                      <ArrowRight size={18} />
                    </Button>
                  </Link>
                  <Link to="/about">
                    <Button variant="secondary">Learn More</Button>
                  </Link>
                </>
              ) : (
                <Link to="/profile">
                  <Button variant="primary" className="flex items-center gap-2">
                    View Your Profile
                    <ArrowRight size={18} />
                  </Button>
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-4 bg-matte-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-6">Why Join Sentinel Command?</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Elite Training',
                description: 'Access world-class training programs designed by veteran operatives.',
              },
              {
                icon: Zap,
                title: 'Rapid Advancement',
                description: 'Progress through ranks based on merit and dedication to the mission.',
              },
              {
                icon: Lock,
                title: 'Secure Network',
                description: 'Join a trusted network with encrypted communications and protocols.',
              },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-6 rounded-lg border border-tactical-800 hover:border-army-green-700 transition-colors"
              >
                <div className="w-12 h-12 flex-shrink-0 bg-army-green-600/20 rounded-lg flex items-center justify-center">
                  <benefit.icon className="w-6 h-6 text-army-green-400" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-bold uppercase tracking-wider text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-tactical-500 text-sm">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
