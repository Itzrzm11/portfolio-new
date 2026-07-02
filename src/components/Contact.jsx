import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import { contactInfo } from '../utils/data';
import '../styles/Contact.css';

const infoItems = [
  { icon: FiMail, label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { icon: FiPhone, label: 'Phone', value: contactInfo.phone, href: `tel:+91${contactInfo.phone}` },
  { icon: FiMapPin, label: 'Location', value: contactInfo.location, href: null },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulated send — wire this up to a form backend (Formspree, EmailJS, etc.)
    // when deploying, since GitHub Pages cannot host a server-side handler.
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 3500);
    }, 900);
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">
            Let's <span>Connect</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto var(--space-xl)' }}>
            Have an opportunity, a security question, or just want to talk tech?
            My inbox is open.
          </p>
        </motion.div>

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            {infoItems.map((item) => (
              <a
                key={item.label}
                href={item.href || undefined}
                className="contact__info-card glass-panel"
                style={{ cursor: item.href ? 'pointer' : 'default' }}
              >
                <span className="contact__info-icon">
                  <item.icon />
                </span>
                <div>
                  <span className="contact__info-label">{item.label}</span>
                  <span className="contact__info-value">{item.value}</span>
                </div>
              </a>
            ))}
          </motion.div>

          <motion.form
            className="contact__form glass-panel"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact__form-row">
              <div className="contact__field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
              <div className="contact__field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                placeholder="What's this about?"
                value={form.subject}
                onChange={handleChange}
              />
            </div>

            <div className="contact__field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Tell me a bit more..."
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <button className="btn btn-primary contact__submit" type="submit" disabled={status !== 'idle'}>
              {status === 'idle' && (
                <>
                  <FiSend size={16} /> Send Message
                </>
              )}
              {status === 'sending' && 'Sending...'}
              {status === 'sent' && 'Message Sent ✓'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
