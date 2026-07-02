import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import '../styles/SkillCard.css';

export default function SkillCard({ skill, index }) {
  const ref = useRef(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [10, -10]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-10, 10]), { stiffness: 200, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const resetTilt = () => {
    x.set(0.5);
    y.set(0.5);
  };

  const circumference = 2 * Math.PI * 26;
  const offset = circumference - (skill.level / 100) * circumference;
  const Icon = skill.icon;

  return (
    <motion.div
      ref={ref}
      className="skill-card glass-panel"
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="skill-card__glow" />

      <div className="skill-card__icon-wrap">
        <Icon className="skill-card__icon" />
      </div>

      <h4 className="skill-card__name">{skill.name}</h4>

      <div className="skill-card__ring">
        <svg viewBox="0 0 60 60">
          <circle className="skill-card__ring-track" cx="30" cy="30" r="26" />
          <motion.circle
            className="skill-card__ring-fill"
            cx="30"
            cy="30"
            r="26"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: 'easeOut', delay: index * 0.06 }}
          />
        </svg>
        <span className="skill-card__ring-value">{skill.level}%</span>
      </div>
    </motion.div>
  );
}
