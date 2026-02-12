import { motion } from 'framer-motion'
import ProgressBar from '../ui/ProgressBar'

const SkillsSection = ({ skills }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-matte-black-light border border-tactical-800 rounded-xl p-6"
    >
      <h3 className="text-lg font-heading font-bold uppercase tracking-wider text-white mb-6 flex items-center gap-2">
        <span className="w-2 h-2 bg-army-green-500 rounded-full" />
        Combat Skills
      </h3>

      <div className="space-y-5">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <ProgressBar
              label={skill.name}
              value={skill.level}
              color="army-green"
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default SkillsSection
