import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2';
import { PiCertificateBold } from 'react-icons/pi';
import { certifications } from '../utils/data';
import '../styles/Certifications.css';

export default function Certifications() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (dir) => {
    setDirection(dir);
    setIndex((i) => (i + dir + certifications.length) % certifications.length);
  };

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
  };

  const cert = certifications[index];

  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Credentials</span>
          <h2 className="section-title">
            <span>Certifications</span>
          </h2>
        </motion.div>

        <div className="cert-carousel">
          <button className="cert-carousel__arrow" onClick={() => go(-1)} aria-label="Previous certificate">
            <HiChevronLeft size={22} />
          </button>

          <div className="cert-carousel__viewport">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={cert.id}
                className="cert-card glass-panel"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <PiCertificateBold className="cert-card__icon" />
                <h3>{cert.title}</h3>
                <p>{cert.issuer}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <button className="cert-carousel__arrow" onClick={() => go(1)} aria-label="Next certificate">
            <HiChevronRight size={22} />
          </button>
        </div>

        <div className="cert-carousel__dots">
          {certifications.map((c, i) => (
            <button
              key={c.id}
              className={`cert-carousel__dot ${i === index ? 'is-active' : ''}`}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              aria-label={`Go to certificate ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
