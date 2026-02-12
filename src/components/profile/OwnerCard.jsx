import { motion } from 'framer-motion'
import { Crown, Shield, Github, Linkedin, Instagram, Mail, ExternalLink } from 'lucide-react'

// Owner Soldier Avatar SVG Component
const OwnerAvatar = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    {/* Crown/Beret */}
    <ellipse cx="50" cy="30" rx="30" ry="22" fill="#7c2d12" />
    <ellipse cx="50" cy="28" rx="26" ry="18" fill="#9a3412" />
    <path d="M25 30 Q50 20 75 30" stroke="#7c2d12" strokeWidth="3" fill="none" />
    {/* Star Badge on Beret */}
    <polygon points="50,18 52,24 58,24 53,28 55,34 50,30 45,34 47,28 42,24 48,24" fill="#f97316" />
    
    {/* Face */}
    <ellipse cx="50" cy="52" rx="22" ry="20" fill="#c4a77d" />
    <ellipse cx="50" cy="55" rx="18" ry="16" fill="#d4b896" />
    
    {/* Eyes */}
    <ellipse cx="42" cy="49" rx="4" ry="3" fill="#1a1a1a" />
    <ellipse cx="58" cy="49" rx="4" ry="3" fill="#1a1a1a" />
    <circle cx="43" cy="48" r="1" fill="white" />
    <circle cx="59" cy="48" r="1" fill="white" />
    
    {/* Eyebrows */}
    <path d="M38 45 L46 44" stroke="#4a3728" strokeWidth="2" strokeLinecap="round" />
    <path d="M54 44 L62 45" stroke="#4a3728" strokeWidth="2" strokeLinecap="round" />
    
    {/* Nose */}
    <path d="M50 51 L48 57 L52 57" stroke="#b8956d" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    
    {/* Smile */}
    <path d="M44 63 Q50 68 56 63" stroke="#8b6b4a" strokeWidth="2" fill="none" strokeLinecap="round" />
    
    {/* Officer Uniform */}
    <path d="M28 72 Q50 82 72 72 L78 100 L22 100 Z" fill="#1a1a1a" />
    <path d="M32 75 Q50 83 68 75 L72 95 L28 95 Z" fill="#2b3d2d" />
    
    {/* Collar */}
    <rect x="44" y="77" width="12" height="18" fill="#3d5a3f" />
    
    {/* Medals */}
    <circle cx="38" cy="88" r="4" fill="#f97316" />
    <circle cx="62" cy="88" r="4" fill="#4a6b4c" />
    <rect x="36" y="82" width="4" height="3" fill="#9a3412" />
    <rect x="60" y="82" width="4" height="3" fill="#334a35" />
    
    {/* Shoulder Epaulettes */}
    <rect x="25" y="78" width="10" height="12" rx="2" fill="#f97316" />
    <rect x="65" y="78" width="10" height="12" rx="2" fill="#f97316" />
    <line x1="27" y1="82" x2="33" y2="82" stroke="#7c2d12" strokeWidth="1" />
    <line x1="27" y1="85" x2="33" y2="85" stroke="#7c2d12" strokeWidth="1" />
    <line x1="67" y1="82" x2="73" y2="82" stroke="#7c2d12" strokeWidth="1" />
    <line x1="67" y1="85" x2="73" y2="85" stroke="#7c2d12" strokeWidth="1" />
  </svg>
)

const ownerData = {
  name: 'Jeevan Kompi',
  title: 'Founder & Developer',
  role: 'Supreme Commander',
  program: '2nd Year BTech',
  semester: '4th',
  department: 'CSE',
  enrollmentNo: '2403031050124',
  bio: 'Creator of Sentinel Command. Passionate about building immersive web experiences and leading with discipline, strength, and unity.',
  socialLinks: {
    github: 'https://github.com/jeevankompi',
    linkedin: 'https://www.linkedin.com/in/kompi-jeevan-158b78330',
    instagram: 'https://instagram.com/jeevan_kompi',
    email: 'jeevankompi@gmail.com',
  },
}

const OwnerCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative bg-gradient-to-br from-army-green-950 via-matte-black-light to-matte-black border border-army-green-700 rounded-xl overflow-hidden"
    >
      {/* Premium Badge */}
      <div className="absolute top-4 right-4 z-20">
        <div className="flex items-center gap-1 px-3 py-1 bg-accent-orange-600 rounded-full">
          <Crown size={12} className="text-white" />
          <span className="text-xs font-heading uppercase tracking-wider text-white">Owner</span>
        </div>
      </div>

      {/* Header Banner */}
      <div className="h-24 bg-gradient-to-r from-accent-orange-700 via-accent-orange-600 to-accent-orange-700 relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-matte-black-light to-transparent" />
      </div>

      {/* Profile Content */}
      <div className="px-6 pb-6 -mt-14 relative z-10">
        {/* Avatar */}
        <div className="w-24 h-24 bg-matte-black border-4 border-accent-orange-600 rounded-xl overflow-hidden mb-4 shadow-xl shadow-accent-orange-600/20">
          <div className="w-full h-full bg-gradient-to-b from-army-green-900 to-matte-black">
            <OwnerAvatar />
          </div>
        </div>

        {/* Name & Title */}
        <div className="mb-4">
          <h2 className="text-xl font-heading font-bold uppercase tracking-wider text-white mb-1">
            {ownerData.name}
          </h2>
          <div className="flex items-center gap-2 text-accent-orange-400">
            <Shield size={14} />
            <span className="font-heading uppercase tracking-wider text-xs">
              {ownerData.title}
            </span>
          </div>
        </div>

        {/* Academic Info */}
        <div className="mb-4 p-3 bg-matte-black/50 border border-tactical-800 rounded-lg">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-tactical-600 block uppercase tracking-wider">Department</span>
              <span className="text-accent-orange-400 font-heading">{ownerData.department}</span>
            </div>
            <div>
              <span className="text-tactical-600 block uppercase tracking-wider">Semester</span>
              <span className="text-white font-heading">{ownerData.semester}</span>
            </div>
            <div>
              <span className="text-tactical-600 block uppercase tracking-wider">Program</span>
              <span className="text-white font-heading">{ownerData.program}</span>
            </div>
            <div>
              <span className="text-tactical-600 block uppercase tracking-wider">Enrollment No</span>
              <span className="text-army-green-400 font-mono">{ownerData.enrollmentNo}</span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <p className="text-tactical-400 text-sm mb-4 leading-relaxed">
          {ownerData.bio}
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-3">
          {ownerData.socialLinks.github && (
            <a
              href={ownerData.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-matte-black border border-tactical-800 rounded-lg flex items-center justify-center text-tactical-500 hover:text-accent-orange-400 hover:border-accent-orange-600 transition-all"
            >
              <Github size={14} />
            </a>
          )}
          {ownerData.socialLinks.linkedin && (
            <a
              href={ownerData.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-matte-black border border-tactical-800 rounded-lg flex items-center justify-center text-tactical-500 hover:text-accent-orange-400 hover:border-accent-orange-600 transition-all"
            >
              <Linkedin size={14} />
            </a>
          )}
          {ownerData.socialLinks.instagram && (
            <a
              href={ownerData.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 bg-matte-black border border-tactical-800 rounded-lg flex items-center justify-center text-tactical-500 hover:text-accent-orange-400 hover:border-accent-orange-600 transition-all"
            >
              <Instagram size={14} />
            </a>
          )}
          {ownerData.socialLinks.email && (
            <a
              href={`mailto:${ownerData.socialLinks.email}`}
              className="w-8 h-8 bg-matte-black border border-tactical-800 rounded-lg flex items-center justify-center text-tactical-500 hover:text-accent-orange-400 hover:border-accent-orange-600 transition-all"
            >
              <Mail size={14} />
            </a>
          )}
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-0 left-0 w-10 h-10 border-l-2 border-t-2 border-accent-orange-600/50" />
      <div className="absolute bottom-0 right-0 w-10 h-10 border-r-2 border-b-2 border-accent-orange-600/50" />
    </motion.div>
  )
}

export default OwnerCard
