import { motion } from 'framer-motion'
import { Linkedin, Instagram, Facebook, Twitter, ExternalLink } from 'lucide-react'

const socialIcons = {
  linkedin: Linkedin,
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
}

const socialLabels = {
  linkedin: 'LinkedIn',
  instagram: 'Instagram',
  facebook: 'Facebook',
  twitter: 'X (Twitter)',
}

const SocialLinks = ({ links }) => {
  const hasLinks = Object.values(links).some((link) => link)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-matte-black-light border border-tactical-800 rounded-xl p-6"
    >
      <h3 className="text-lg font-heading font-bold uppercase tracking-wider text-white mb-6 flex items-center gap-2">
        <span className="w-2 h-2 bg-army-green-500 rounded-full" />
        Network Links
      </h3>

      {hasLinks ? (
        <div className="space-y-3">
          {Object.entries(links).map(([platform, url]) => {
            if (!url) return null
            const Icon = socialIcons[platform]

            return (
              <motion.a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-matte-black border border-tactical-800 rounded-lg hover:border-army-green-700 transition-all group"
                whileHover={{ x: 4 }}
              >
                <div className="w-10 h-10 bg-army-green-600/20 rounded-lg flex items-center justify-center group-hover:bg-army-green-600/30 transition-colors">
                  <Icon className="w-5 h-5 text-army-green-400" />
                </div>
                <div className="flex-1">
                  <span className="text-sm font-heading text-white">
                    {socialLabels[platform]}
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-tactical-600 group-hover:text-army-green-400 transition-colors" />
              </motion.a>
            )
          })}
        </div>
      ) : (
        <p className="text-tactical-600 text-sm text-center py-4">
          No social links configured
        </p>
      )}
    </motion.div>
  )
}

export default SocialLinks
