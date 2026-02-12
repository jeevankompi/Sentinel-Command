import { motion } from 'framer-motion'
import { Shield, Calendar, Edit2 } from 'lucide-react'

// Soldier Avatar SVG Component
const SoldierAvatar = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    {/* Helmet */}
    <ellipse cx="50" cy="35" rx="32" ry="28" fill="#3d5a3f" />
    <ellipse cx="50" cy="32" rx="28" ry="24" fill="#4a6b4c" />
    <rect x="22" y="30" width="56" height="8" rx="2" fill="#334a35" />
    {/* Helmet Details */}
    <ellipse cx="50" cy="28" rx="20" ry="16" fill="#3d5a3f" opacity="0.5" />
    <path d="M30 35 Q50 25 70 35" stroke="#2b3d2d" strokeWidth="2" fill="none" />
    
    {/* Face */}
    <ellipse cx="50" cy="55" rx="22" ry="20" fill="#c4a77d" />
    <ellipse cx="50" cy="58" rx="18" ry="16" fill="#d4b896" />
    
    {/* Eyes */}
    <ellipse cx="42" cy="52" rx="4" ry="3" fill="#1a1a1a" />
    <ellipse cx="58" cy="52" rx="4" ry="3" fill="#1a1a1a" />
    <circle cx="43" cy="51" r="1" fill="white" />
    <circle cx="59" cy="51" r="1" fill="white" />
    
    {/* Eyebrows */}
    <path d="M38 48 L46 47" stroke="#4a3728" strokeWidth="2" strokeLinecap="round" />
    <path d="M54 47 L62 48" stroke="#4a3728" strokeWidth="2" strokeLinecap="round" />
    
    {/* Nose */}
    <path d="M50 54 L48 60 L52 60" stroke="#b8956d" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    
    {/* Mouth */}
    <path d="M44 66 Q50 69 56 66" stroke="#8b6b4a" strokeWidth="2" fill="none" strokeLinecap="round" />
    
    {/* Tactical Gear / Collar */}
    <path d="M28 75 Q50 85 72 75 L75 100 L25 100 Z" fill="#2b3d2d" />
    <path d="M32 78 Q50 86 68 78 L70 95 L30 95 Z" fill="#3d5a3f" />
    
    {/* Collar Details */}
    <rect x="46" y="80" width="8" height="15" fill="#4a6b4c" />
    <circle cx="50" cy="85" r="2" fill="#f97316" />
    
    {/* Shoulder Patches */}
    <rect x="30" y="85" width="8" height="10" rx="1" fill="#4a6b4c" />
    <rect x="62" y="85" width="8" height="10" rx="1" fill="#4a6b4c" />
  </svg>
)

const ProfileCard = ({ user, onEdit }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative bg-matte-black-light border border-tactical-800 rounded-xl overflow-hidden"
    >
      {/* Header Banner */}
      <div className="h-32 bg-gradient-to-r from-army-green-800 via-army-green-700 to-army-green-800 relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-matte-black-light to-transparent" />
        
        {/* Edit Button */}
        <button
          onClick={onEdit}
          className="absolute top-4 right-4 p-2 bg-matte-black/50 backdrop-blur-sm rounded-lg border border-tactical-800 text-tactical-400 hover:text-white hover:border-army-green-600 transition-all"
        >
          <Edit2 size={16} />
        </button>
      </div>

      {/* Profile Content */}
      <div className="px-6 pb-6 -mt-16 relative z-10">
        {/* Avatar */}
        <div className="w-28 h-28 bg-matte-black border-4 border-army-green-700 rounded-xl overflow-hidden mb-4 shadow-xl">
          <div className="w-full h-full bg-gradient-to-b from-army-green-900 to-matte-black">
            <SoldierAvatar />
          </div>
        </div>

        {/* Name & Role */}
        <div className="mb-6">
          <h2 className="text-2xl font-heading font-bold uppercase tracking-wider text-white mb-1">
            {user.name}
          </h2>
          <div className="flex items-center gap-2 text-army-green-400">
            <Shield size={16} />
            <span className="font-heading uppercase tracking-wider text-sm">
              {user.role}
            </span>
          </div>
        </div>

        {/* Bio */}
        <p className="text-tactical-400 mb-6 leading-relaxed">
          {user.bio}
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-tactical-800">
          <div>
            <span className="text-xs font-heading uppercase tracking-wider text-tactical-600 block mb-1">
              Member Since
            </span>
            <div className="flex items-center gap-2 text-tactical-300">
              <Calendar size={14} />
              <span className="text-sm">{formatDate(user.createdAt)}</span>
            </div>
          </div>
          <div>
            <span className="text-xs font-heading uppercase tracking-wider text-tactical-600 block mb-1">
              Status
            </span>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-army-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-army-green-400">Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-army-green-600/30" />
      <div className="absolute top-0 right-0 w-12 h-12 border-r-2 border-t-2 border-army-green-600/30" />
    </motion.div>
  )
}

export default ProfileCard
