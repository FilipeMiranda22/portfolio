/* eslint-disable react/prop-types */
import { motion } from "motion/react";

const Reveal = ({
  as = "div",
  children,
  className,
  delay = 0,
  y = 24,
  amount = 0.2,
  ...props
}) => {
  const MotionComponent = motion[as];

  return (
    <MotionComponent
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      {...props}
    >
      {children}
    </MotionComponent>
  );
};

export default Reveal;
