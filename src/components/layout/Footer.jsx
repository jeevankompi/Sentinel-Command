import { Link } from 'react-router-dom'
import { Shield, Github, Linkedin } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-matte-black-dark border-t border-tactical-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-army-green-600 rounded flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-heading font-bold tracking-wider text-white">
                  SENTINEL COMMAND
                </h2>
                <p className="text-xs text-tactical-500 tracking-widest">
                  Discipline. Strength. Unity.
                </p>
              </div>
            </Link>
            <p className="text-tactical-500 text-sm max-w-md">
              An elite platform for those who seek discipline, strength, and unity. 
              Join the command and become part of something greater.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading uppercase tracking-wider text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2">
              {['Home', 'About', 'Contact', 'Profile'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-tactical-500 hover:text-army-green-400 transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-heading uppercase tracking-wider text-white mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                <li key={item}>
                  <span className="text-tactical-500 text-sm cursor-pointer hover:text-army-green-400 transition-colors">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-tactical-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <p className="text-tactical-600 text-sm">
              © {currentYear} Sentinel Command. All rights reserved.
            </p>
            <p className="text-tactical-700 text-xs mt-1">
              Created by <span className="text-accent-orange-500 font-heading">Jeevan Kompi</span>
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/jeevankompi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-tactical-500 hover:text-army-green-400 transition-colors"
              aria-label="Github"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/kompi-jeevan-158b78330"
              target="_blank"
              rel="noopener noreferrer"
              className="text-tactical-500 hover:text-army-green-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
