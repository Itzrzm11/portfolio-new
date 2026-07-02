import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { HiOutlineCommandLine } from 'react-icons/hi2';
import '../styles/ProjectCard.css';

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card glass-panel"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -10 }}
    >
      <div className="project-card__media">
        <HiOutlineCommandLine className="project-card__media-icon" />
        <div className="project-card__media-grid" />
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>

        <ul className="project-card__stack">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="project-card__actions">
          <a href={project.demo} className="btn btn-primary project-card__btn" target="_blank" rel="noreferrer">
            <FiExternalLink size={15} /> Live Demo
          </a>
          <a href={project.github} className="btn btn-outline project-card__btn" target="_blank" rel="noreferrer">
            <FiGithub size={15} /> GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}
