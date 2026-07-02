import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiDownload } from 'react-icons/fi';
import { HiOutlineFolderOpen } from 'react-icons/hi';
import CyberScene from './CyberScene';
import Loader from './Loader';
import '../styles/Hero.css';

const ROLES = [
  'Network Security',
  'Ethical Hacking',
  'Web Developer',
];

function useTypewriter(words, typingSpeed = 90, deletingSpeed = 45, pause = 1400) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = setTimeout(
        () => {
          setText((t) =>
            deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
          );
        },
        deleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, deleting, wordIndex]);

  return text;
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  const typed = useTypewriter(ROLES);
  const [sceneReady, setSceneReady] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="hero__canvas-wrap" aria-hidden="true">
        {!sceneReady && <Loader />}
        <CyberScene onReady={() => setSceneReady(true)} />
      </div>

      <div className="hero__content container">
        <motion.p
          className="hero__greeting"
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          <span className="hero__dot" /> Welcome to my portfolio
        </motion.p>

        <motion.h1
          className="hero__name"
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          MOHANARAM <span className="gradient-text">P</span>
        </motion.h1>

        <motion.h2
          className="hero__title"
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          Cyber Security Engineer
        </motion.h2>

        <motion.div
          className="hero__typewriter"
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          <span className="hero__typewriter-text">{typed}</span>
          <span className="hero__cursor" />
        </motion.div>

        <motion.div
          className="hero__cta"
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
            <HiOutlineFolderOpen size={18} />
            View Projects
          </button>
          <a
            className="btn btn-outline"
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download
          >
            <FiDownload size={16} />
            Download Resume
          </a>
        </motion.div>
      </div>

      <motion.button
        className="hero__scroll-indicator"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <span>Scroll</span>
        <motion.span
          className="hero__scroll-icon"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown />
        </motion.span>
      </motion.button>
    </section>
  );
}
