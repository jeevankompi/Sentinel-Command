import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, MapPin, Mail, Phone, CheckCircle } from 'lucide-react'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Reset form after delay
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Headquarters',
      value: 'Classified Location',
      subtitle: 'Secure Facility Alpha',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'command@sentinel.com',
      subtitle: 'Encrypted Communications',
    },
    {
      icon: Phone,
      title: 'Command Line',
      value: '+91 98765 XXXXX',
      subtitle: '24/7 Support',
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
              Get in Touch
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold uppercase tracking-wider text-white mb-6">
              Contact Command
            </h1>
            <p className="text-tactical-400 text-lg max-w-2xl mx-auto">
              Have questions about joining Sentinel Command? 
              Our recruitment officers are standing by to assist you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-4 bg-matte-black-dark">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-matte-black-light border border-tactical-800 rounded-xl p-8 relative">
                <AnimatePresence>
                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-matte-black-light rounded-xl flex items-center justify-center z-10"
                    >
                      <div className="text-center">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring' }}
                          className="w-16 h-16 bg-army-green-600 rounded-full flex items-center justify-center mx-auto mb-4"
                        >
                          <CheckCircle className="w-8 h-8 text-white" />
                        </motion.div>
                        <h3 className="text-xl font-heading font-bold text-white mb-2">
                          Message Transmitted
                        </h3>
                        <p className="text-tactical-500">
                          We'll respond to your inquiry shortly.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <h2 className="text-2xl font-heading font-bold uppercase tracking-wider text-white mb-6">
                  Send a Transmission
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <Input
                      label="Name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                    <Input
                      label="Email"
                      name="email"
                      type="email"
                      placeholder="Your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <Input
                    label="Subject"
                    name="subject"
                    type="text"
                    placeholder="What is this regarding?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />

                  <div>
                    <label className="block text-sm font-heading uppercase tracking-wider text-tactical-400 mb-2">
                      Message
                    </label>
                    <motion.textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Enter your message..."
                      rows={5}
                      required
                      className="input-field resize-none"
                      whileFocus={{ boxShadow: '0 0 20px rgba(74, 107, 76, 0.2)' }}
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    loading={isSubmitting}
                    className="w-full flex items-center justify-center gap-2"
                  >
                    {!isSubmitting && (
                      <>
                        Send Transmission
                        <Send size={18} />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-heading font-bold uppercase tracking-wider text-white mb-4">
                  Command Channels
                </h2>
                <p className="text-tactical-400">
                  Multiple secure channels available for communication. 
                  All transmissions are encrypted and monitored by our security team.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4 p-6 bg-matte-black-light border border-tactical-800 rounded-lg hover:border-army-green-700 transition-colors"
                  >
                    <div className="w-12 h-12 bg-army-green-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-army-green-400" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold uppercase tracking-wider text-white mb-1">
                        {info.title}
                      </h3>
                      <p className="text-army-green-400 mb-1">{info.value}</p>
                      <p className="text-tactical-600 text-sm">{info.subtitle}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Operating Hours */}
              <div className="p-6 bg-matte-black border border-tactical-800 rounded-lg">
                <h3 className="font-heading font-bold uppercase tracking-wider text-white mb-4">
                  Operating Hours
                </h3>
                <div className="space-y-2 text-sm">
                  {[
                    { day: 'Monday - Friday', hours: '06:00 - 22:00 HRS' },
                    { day: 'Saturday', hours: '08:00 - 18:00 HRS' },
                    { day: 'Sunday', hours: 'Emergency Only' },
                  ].map((schedule) => (
                    <div key={schedule.day} className="flex justify-between">
                      <span className="text-tactical-500">{schedule.day}</span>
                      <span className="text-army-green-400 font-heading">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-24 px-4 bg-matte-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-heading font-bold uppercase tracking-wider text-white mb-4">
              Strategic Locations
            </h2>
            <p className="text-tactical-400">
              Operating bases across multiple secure locations worldwide.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-[16/9] bg-matte-black-light border border-tactical-800 rounded-xl overflow-hidden"
          >
            {/* Tactical Map Placeholder */}
            <div className="absolute inset-0 bg-grid-pattern opacity-30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-army-green-600/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <MapPin className="w-12 h-12 text-army-green-400" />
                </div>
                <p className="text-tactical-500 font-heading uppercase tracking-wider">
                  [Classified Map Data]
                </p>
                <p className="text-tactical-700 text-sm mt-2">
                  Location information available to authorized personnel only
                </p>
              </div>
            </div>

            {/* Corner Decorations */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-army-green-600/50" />
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-army-green-600/50" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-army-green-600/50" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-army-green-600/50" />
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Contact
