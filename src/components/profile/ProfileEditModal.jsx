import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Save, User, Briefcase, GraduationCap, Hash, Building, BookOpen, Linkedin, Instagram, Facebook, Twitter } from 'lucide-react'
import Input from '../ui/Input'
import Button from '../ui/Button'

const ProfileEditModal = ({ isOpen, onClose, user, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    bio: '',
    program: '',
    semester: '',
    department: '',
    enrollmentNo: '',
    socialLinks: {
      linkedin: '',
      instagram: '',
      facebook: '',
      twitter: '',
    },
  })
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        role: user.role || '',
        bio: user.bio || '',
        program: user.program || '2nd Year BTech',
        semester: user.semester || '4th',
        department: user.department || 'CSE',
        enrollmentNo: user.enrollmentNo || '2403031050124',
        socialLinks: {
          linkedin: user.socialLinks?.linkedin || '',
          instagram: user.socialLinks?.instagram || '',
          facebook: user.socialLinks?.facebook || '',
          twitter: user.socialLinks?.twitter || '',
        },
      })
    }
  }, [user])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSocialChange = (platform, value) => {
    setFormData((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [platform]: value,
      },
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSaving(true)

    // Simulate save delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    onSave(formData)
    setIsSaving(false)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-matte-black/90 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-lg bg-matte-black-light border border-tactical-800 rounded-xl shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-tactical-800">
              <h2 className="text-xl font-heading font-bold uppercase tracking-wider text-white">
                Edit Profile
              </h2>
              <button
                onClick={onClose}
                className="p-2 text-tactical-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Basic Info */}
              <div className="space-y-4">
                <h3 className="text-sm font-heading uppercase tracking-wider text-tactical-500">
                  Basic Information
                </h3>
                <Input
                  label="Name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  icon={User}
                />
                <Input
                  label="Role"
                  name="role"
                  type="text"
                  placeholder="Your role"
                  value={formData.role}
                  onChange={handleChange}
                  icon={Briefcase}
                />
                <div>
                  <label className="block text-sm font-heading uppercase tracking-wider text-tactical-400 mb-2">
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    placeholder="Write a short bio..."
                    rows={3}
                    className="input-field resize-none"
                  />
                </div>
              </div>

              {/* Academic Info */}
              <div className="space-y-4">
                <h3 className="text-sm font-heading uppercase tracking-wider text-tactical-500">
                  Academic Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Program"
                    name="program"
                    type="text"
                    placeholder="e.g., 2nd Year BTech"
                    value={formData.program}
                    onChange={handleChange}
                    icon={GraduationCap}
                  />
                  <Input
                    label="Semester"
                    name="semester"
                    type="text"
                    placeholder="e.g., 4th"
                    value={formData.semester}
                    onChange={handleChange}
                    icon={BookOpen}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Department"
                    name="department"
                    type="text"
                    placeholder="e.g., CSE"
                    value={formData.department}
                    onChange={handleChange}
                    icon={Building}
                  />
                  <Input
                    label="Enrollment No"
                    name="enrollmentNo"
                    type="text"
                    placeholder="Your enrollment number"
                    value={formData.enrollmentNo}
                    onChange={handleChange}
                    icon={Hash}
                  />
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <h3 className="text-sm font-heading uppercase tracking-wider text-tactical-500">
                  Social Links
                </h3>
                <Input
                  label="LinkedIn"
                  type="url"
                  placeholder="https://linkedin.com/in/..."
                  value={formData.socialLinks.linkedin}
                  onChange={(e) => handleSocialChange('linkedin', e.target.value)}
                  icon={Linkedin}
                />
                <Input
                  label="Instagram"
                  type="url"
                  placeholder="https://instagram.com/..."
                  value={formData.socialLinks.instagram}
                  onChange={(e) => handleSocialChange('instagram', e.target.value)}
                  icon={Instagram}
                />
                <Input
                  label="Facebook"
                  type="url"
                  placeholder="https://facebook.com/..."
                  value={formData.socialLinks.facebook}
                  onChange={(e) => handleSocialChange('facebook', e.target.value)}
                  icon={Facebook}
                />
                <Input
                  label="X (Twitter)"
                  type="url"
                  placeholder="https://x.com/..."
                  value={formData.socialLinks.twitter}
                  onChange={(e) => handleSocialChange('twitter', e.target.value)}
                  icon={Twitter}
                />
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4 pt-4 border-t border-tactical-800">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={onClose}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  loading={isSaving}
                  className="flex-1 flex items-center justify-center gap-2"
                >
                  {!isSaving && (
                    <>
                      <Save size={18} />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ProfileEditModal
