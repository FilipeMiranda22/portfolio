import { motion } from "motion/react";
import { skills } from "../data";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const ease = [0.22, 1, 0.36, 1];

const groupVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease,
      staggerChildren: 0.07,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease },
  },
};

const Skills = () => {
  return (
    <div className="skills_groups">
      {skills.map(({ id, title, items }) => (
        <motion.article
          className={`skills_group${
            items.length === 4
              ? " skills_group--four"
              : items.length === 5
              ? " skills_group--five"
              : ""
          }`}
          key={id}
          variants={groupVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          <h4 className="skills_group-title">{title}</h4>

          <div className="skills_container">
            {items.map(({ title, percentage, icon }) => (
              <motion.div
                className="progress_box"
                key={title}
                variants={itemVariants}
                whileHover={{ scale: 1.04 }}
                role="img"
                aria-label={`${title}: ${percentage}%`}
              >
                <div className="progress_circle">
                  <CircularProgressbar
                    strokeWidth={7.5}
                    text={`${percentage}%`}
                    value={percentage}
                  />
                </div>
                <div className="title_group">
                  <span className="skills_title" title={title}>
                    {title}
                  </span>
                  <div className="skills_icon" aria-hidden="true">
                    {icon}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.article>
      ))}
    </div>
  );
};

export default Skills;
