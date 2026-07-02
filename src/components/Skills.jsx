import { motion } from 'framer-motion';
import { skillCategories } from '../utils/data';
import SkillCard from './SkillCard';
import '../styles/Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">What I Work With</span>
          <h2 className="section-title">
            Technical <span>Skills</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto var(--space-xl)' }}>
            A blend of programming, networking and security tooling I use to build
            and break things — responsibly.
          </p>
        </motion.div>

        {skillCategories.map((category) => (
          <div className="skills__category" key={category.title}>
            <h3 className="skills__category-title">{category.title}</h3>
            <div className="skills__grid">
              {category.skills.map((skill, i) => (
                <SkillCard skill={skill} key={skill.name} index={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
