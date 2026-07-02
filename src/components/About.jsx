import { motion } from 'framer-motion';
import { FiCode, FiShield, FiTrendingUp } from 'react-icons/fi';
import '../styles/About.css';

const stats = [
  { icon: FiCode, value: '4+', label: 'Projects' },
  { icon: FiShield, value: '12+', label: 'Skills' },
  { icon: FiTrendingUp, value: '85%', label: 'Learning Progress' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span className="section-eyebrow" variants={fadeUp} custom={0}>
            Get To Know Me
          </motion.span>
          <motion.h2 className="section-title" variants={fadeUp} custom={1}>
            About <span>Me</span>
          </motion.h2>
        </motion.div>

        <div className="about__grid">
          <motion.div
            className="about__visual"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="about__blob" />
            <div className="about__frame glass-panel">
              <div className="about__avatar">
                <span>MP</span>
              </div>
              <div className="about__frame-ring" />
            </div>
          </motion.div>

          <motion.div
            className="about__body"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="about__card glass-panel">
              <p>
                I am a Cyber Security Engineering student passionate about Network
                Security, Ethical Hacking, Vulnerability Assessment, and Web
                Development. I enjoy building secure applications and continuously
                learning modern security technologies.
              </p>
            </div>

            <div className="about__stats">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  className="about__stat glass-panel"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -6 }}
                >
                  <s.icon className="about__stat-icon" />
                  <span className="about__stat-value">{s.value}</span>
                  <span className="about__stat-label">{s.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
