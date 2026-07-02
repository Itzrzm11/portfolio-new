import { motion } from 'framer-motion';
import { HiOutlineAcademicCap } from 'react-icons/hi2';
import { education } from '../utils/data';
import '../styles/Education.css';

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Academic Path</span>
          <h2 className="section-title">
            My <span>Education</span>
          </h2>
        </motion.div>

        <div className="timeline">
          <motion.div
            className="timeline__line"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          />

          {education.map((item, i) => (
            <motion.div
              className="timeline__item"
              key={item.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="timeline__node">
                <HiOutlineAcademicCap />
              </div>
              <div className="timeline__card glass-panel">
                <span className="timeline__year">{item.year}</span>
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__place">{item.place}</p>
                <p className="timeline__note">{item.note}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
