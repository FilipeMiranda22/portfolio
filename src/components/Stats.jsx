import { motion } from 'motion/react'
import { stats } from '../data'
import parse from 'html-react-parser'

const Stats = () => {
  return (
    <>
      {stats.map(({ no, label, title }, index) => {
        return (
          <motion.div
            className="stats_box"
            key={index}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="stats_header">
              <h3 className="stats_no">{no}</h3>
              <h4 className="stats_label">{label}</h4>
            </div>
            <p className="stats_title">{parse(title)}</p>
          </motion.div>
        )
      })}
    </>
  )
}

export default Stats