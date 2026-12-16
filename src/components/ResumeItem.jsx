/* eslint-disable react/prop-types */
import { motion } from 'motion/react'
import parse from 'html-react-parser'
import { FiExternalLink, FiFileText } from 'react-icons/fi'

const ResumeItem = ({ icon, year, title, desc, delay = 0, file }) => {
  return (
    <motion.div
      className="resume_item"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ scale: 1.03 }}
    >
        <div className="resume_icon" aria-hidden="true">{icon}</div>
        <span className="resume_date">{year}</span>
        <h4 className="resume_subtitle">{parse(title)}</h4>
        <p className="resume_description">{desc}</p>

        {file && (
          <a
            className="resume_file"
            href={file.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiFileText aria-hidden="true" />
            <span>
              {file.label}
              <span className="sr-only"> (abre em nova aba)</span>
            </span>
            <FiExternalLink aria-hidden="true" />
          </a>
        )}
    
    </motion.div>
  )
}

export default ResumeItem