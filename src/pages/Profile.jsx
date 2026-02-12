import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Settings, Bell, Lock, Crown } from 'lucide-react'
import ProfileCard from '../components/profile/ProfileCard'
import OwnerCard from '../components/profile/OwnerCard'
import SkillsSection from '../components/profile/SkillsSection'
import SocialLinks from '../components/profile/SocialLinks'
import ThemeSelector from '../components/profile/ThemeSelector'
import ProfileEditModal from '../components/profile/ProfileEditModal'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const Profile = () => {
  const { user, updateProfile } = useAuth()
  const { accessibilityMode, toggleAccessibility } = useTheme()
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  const handleSaveProfile = (updates) => {
    updateProfile(updates)
  }

  if (!user) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <p className="text-tactical-500">Loading profile...</p>
      </div>
    )
  }

  return (
    <div className="pt-20 pb-12">
      {/* Hero Section */}
      <section className="relative py-12 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-army-green-950/50 to-matte-black" />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mb-2"
          >
            <Shield className="w-8 h-8 text-army-green-400" />
            <span className="text-sm font-heading uppercase tracking-widest text-army-green-500">
              Command Profile
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-heading font-bold uppercase tracking-wider text-white"
          >
            Welcome, {user.name}
          </motion.h1>
        </div>
      </section>

      {/* Owner Section - Always Visible */}
      <section className="px-4 mb-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-4"
          >
            <Crown className="w-5 h-5 text-accent-orange-400" />
            <h2 className="text-lg font-heading uppercase tracking-wider text-tactical-400">
              Website Owner
            </h2>
          </motion.div>
          <div className="max-w-sm">
            <OwnerCard />
          </div>
        </div>
      </section>

      {/* User Profile Section Header */}
      <section className="px-4 mb-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3"
          >
            <Shield className="w-5 h-5 text-army-green-400" />
            <h2 className="text-lg font-heading uppercase tracking-wider text-tactical-400">
              Your Profile
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Profile Content */}
      <section className="px-4 -mt-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Profile Card */}
            <div className="lg:col-span-1 space-y-6">
              <ProfileCard user={user} onEdit={() => setIsEditModalOpen(true)} />
              <SocialLinks links={user.socialLinks || {}} />
            </div>

            {/* Right Column - Skills & Settings */}
            <div className="lg:col-span-2 space-y-6">
              <SkillsSection skills={user.skills || []} />
              
              <div className="grid md:grid-cols-2 gap-6">
                <ThemeSelector />
                
                {/* Quick Settings */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-matte-black-light border border-tactical-800 rounded-xl p-6"
                >
                  <h3 className="text-lg font-heading font-bold uppercase tracking-wider text-white mb-6 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-army-green-400" />
                    Quick Settings
                  </h3>

                  <div className="space-y-4">
                    {/* Accessibility Toggle */}
                    <div className="flex items-center justify-between p-4 bg-matte-black border border-tactical-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-army-green-600/20 rounded-lg flex items-center justify-center">
                          <span className="text-lg font-bold text-army-green-400">A</span>
                        </div>
                        <div>
                          <span className="block text-sm font-heading text-white">
                            Accessibility Mode
                          </span>
                          <span className="block text-xs text-tactical-600">
                            Larger text & improved contrast
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={toggleAccessibility}
                        className={`w-12 h-6 rounded-full transition-colors relative ${
                          accessibilityMode ? 'bg-army-green-600' : 'bg-tactical-700'
                        }`}
                      >
                        <motion.div
                          className="w-5 h-5 bg-white rounded-full absolute top-0.5"
                          animate={{ left: accessibilityMode ? '26px' : '2px' }}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                      </button>
                    </div>

                    {/* Notifications (Placeholder) */}
                    <div className="flex items-center justify-between p-4 bg-matte-black border border-tactical-800 rounded-lg opacity-60">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-tactical-800 rounded-lg flex items-center justify-center">
                          <Bell className="w-5 h-5 text-tactical-500" />
                        </div>
                        <div>
                          <span className="block text-sm font-heading text-tactical-400">
                            Notifications
                          </span>
                          <span className="block text-xs text-tactical-600">
                            Coming soon
                          </span>
                        </div>
                      </div>
                      <div className="w-12 h-6 rounded-full bg-tactical-800" />
                    </div>

                    {/* Security (Placeholder) */}
                    <div className="flex items-center justify-between p-4 bg-matte-black border border-tactical-800 rounded-lg opacity-60">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-tactical-800 rounded-lg flex items-center justify-center">
                          <Lock className="w-5 h-5 text-tactical-500" />
                        </div>
                        <div>
                          <span className="block text-sm font-heading text-tactical-400">
                            Two-Factor Auth
                          </span>
                          <span className="block text-xs text-tactical-600">
                            Coming soon
                          </span>
                        </div>
                      </div>
                      <div className="w-12 h-6 rounded-full bg-tactical-800" />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Activity Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-matte-black-light border border-tactical-800 rounded-xl p-6"
              >
                <h3 className="text-lg font-heading font-bold uppercase tracking-wider text-white mb-6 flex items-center gap-2">
                  <span className="w-2 h-2 bg-army-green-500 rounded-full" />
                  Recent Activity
                </h3>

                <div className="space-y-4">
                  {[
                    { action: 'Profile Created', time: 'Account creation', icon: '🎖️' },
                    { action: 'Training Initiated', time: 'Skills assessment', icon: '🎯' },
                    { action: 'Command Access', time: 'System login', icon: '🔐' },
                  ].map((activity, index) => (
                    <motion.div
                      key={activity.action}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="flex items-center gap-4 p-4 bg-matte-black border border-tactical-800 rounded-lg"
                    >
                      <span className="text-2xl">{activity.icon}</span>
                      <div className="flex-1">
                        <span className="block text-sm font-heading text-white">
                          {activity.action}
                        </span>
                        <span className="block text-xs text-tactical-600">
                          {activity.time}
                        </span>
                      </div>
                      <span className="text-xs text-army-green-500">Completed</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Edit Modal */}
      <ProfileEditModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        user={user}
        onSave={handleSaveProfile}
      />
    </div>
  )
}

export default Profile
