import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { api } from '../../lib/api';

export default function ContactSection({ profile }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  const email = profile?.email || 'bharath622005@gmail.com';
  const github = profile?.github_url || 'https://github.com/Bharath80988';
  const linkedin = profile?.linkedin_url || 'https://www.linkedin.com/in/bharath-d-163784257/';

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setStatus('');
    try {
      const res = await api.submitContact(form);
      setStatus(res.message || 'Message received.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('Unable to send right now. Please email directly.');
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      id="contact"
      className="bg-dark-surface text-dark-on-surface py-section px-gutter-lg md:px-page-margin border-t border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5 flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-dark-secondary tracking-wider">
              GET IN TOUCH • ROSE MEADOW EDITION
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-surface">
              Let&apos;s Connect
            </h2>
          </div>

          <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">
            Open to backend engineering roles, REST &amp; real-time system architecture, and thoughtful collaborations.
          </p>

          <div className="flex flex-col gap-gutter-sm font-mono text-body-md">
            <a href={`mailto:${email}`} className="hover:text-dark-primary transition-colors">
              {email}
            </a>
            <a href="tel:+918098897295" className="hover:text-dark-primary transition-colors">
              +91 80988 97295
            </a>
          </div>

          <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs font-label text-label-md">
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full bg-dark-surface-container-high border border-dark-outline-variant hover:border-dark-primary hover:text-dark-primary transition-colors"
            >
              GitHub
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-full bg-dark-surface-container-high border border-dark-outline-variant hover:border-dark-primary hover:text-dark-primary transition-colors"
            >
              LinkedIn
            </a>
            <Link
              to="/studio"
              className="px-4 py-2 rounded-full border border-dark-secondary text-dark-secondary hover:bg-dark-secondary hover:text-dark-on-secondary transition-colors"
            >
              Train SLM
            </Link>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md shadow-lg"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Name"
              className="px-4 py-2.5 rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-outline text-body-md focus:border-dark-primary focus:outline-none"
            />
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Email"
              className="px-4 py-2.5 rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-outline text-body-md focus:border-dark-primary focus:outline-none"
            />
          </div>
          <input
            type="text"
            required
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="Subject"
            className="px-4 py-2.5 rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-outline text-body-md focus:border-dark-primary focus:outline-none"
          />
          <textarea
            rows={4}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Message"
            className="px-4 py-2.5 rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-outline text-body-md focus:border-dark-primary focus:outline-none"
          />
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <motion.button
              type="submit"
              disabled={sending}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-2.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container"
            >
              {sending ? 'Sending...' : 'Send Message'}
            </motion.button>
            {status && <span className="font-mono text-label-md text-dark-tertiary">{status}</span>}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
