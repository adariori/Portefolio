import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import emailjs from '@emailjs/browser';
import {
  Send,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Phone,
  Mail,
  Github,
  Linkedin,
  MapPin,
  Clock,
} from 'lucide-react';
import { PROFILE } from '../data';
import { useLanguage } from '../i18n';

// EmailJS identifiers are public by design (shipped to the browser in every
// build). VITE_EMAILJS_* env vars, when set (e.g. in Vercel), take priority;
// the fallbacks below keep the form working in production without them.
const EMAILJS_SERVICE_ID = (import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined) ?? '"service_crkm82q"';
const EMAILJS_TEMPLATE_ID = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined) ?? '"template_2a4p7ya"';
const EMAILJS_PUBLIC_KEY = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined) ?? '"CufltxoDf_pU-mWOH"';

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error' | 'mailto';

const gmailComposeUrl = (email: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

export default function ContactForm() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      const subject = encodeURIComponent(`Contact depuis le portfolio — ${name || 'visiteur'}`);
      const body = encodeURIComponent(`${message}\n\n—\n${name}\n${email}`);
      window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { name, email, message, to_email: PROFILE.contact.email },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  const inputClass =
    'w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-accent-light/50 focus:bg-white/[0.07] transition-colors';
  const labelClass = 'block text-xs font-mono uppercase tracking-widest text-white/60 mb-2';

  return (
    <section id="contact" className="mt-16 sm:mt-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-4 mb-6 sm:mb-10"
      >
        <div aria-hidden className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
          <MessageSquare size={20} />
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tighter text-accent-light/20 font-outline">{t.sections.contact}</h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl mb-6 sm:mb-8"
      >
        <p className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-accent mb-3">
          <span className={`h-2 w-2 rounded-full ${PROFILE.available ? 'bg-emerald-400 animate-pulse' : 'bg-white/30'}`} />
          {PROFILE.available ? t.contactForm.available : t.contactForm.unavailable}
        </p>
        <h3 className="text-3xl sm:text-5xl font-bold text-white mb-4 leading-tight">{t.contactForm.heading}</h3>
        <p className="text-white/60 text-sm sm:text-base leading-relaxed">
          {t.contactForm.intro}
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-card-dark rounded-xl border border-white/5 p-5 sm:p-8 space-y-5 shadow-2xl"
        >
          <div aria-hidden className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
            <label htmlFor="contact-website">Ne pas remplir</label>
            <input
              id="contact-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact-name" className={labelClass}>{t.contactForm.nameLabel}</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.contactForm.namePlaceholder}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="contact-email" className={labelClass}>{t.contactForm.emailLabel}</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.contactForm.emailPlaceholder}
                className={inputClass}
              />
            </div>
          </div>
          <div>
            <label htmlFor="contact-message" className={labelClass}>{t.contactForm.messageLabel}</label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.contactForm.messagePlaceholder}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="flex items-center gap-2 bg-accent hover:bg-accent-light disabled:opacity-60 disabled:pointer-events-none text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3 rounded-lg transition-colors"
            >
              <Send aria-hidden size={16} />
              {status === 'sending' ? t.contactForm.sending : t.contactForm.send}
            </motion.button>

            <div role="status" aria-live="polite" className="flex-1 min-w-0">
              <AnimatePresence mode="wait">
                {status === 'sent' && (
                  <motion.p
                    key="sent"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 text-emerald-400 text-xs sm:text-sm"
                  >
                    <CheckCircle2 aria-hidden size={16} />
                    {t.contactForm.sent}
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p
                    key="error"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 text-red-400 text-xs sm:text-sm"
                  >
                    <AlertCircle aria-hidden size={16} />
                    {t.contactForm.error(PROFILE.contact.email)}
                  </motion.p>
                )}
                {status === 'mailto' && (
                  <motion.p
                    key="mailto"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 text-accent-light text-xs sm:text-sm"
                  >
                    <Mail aria-hidden size={16} />
                    {t.contactForm.mailtoNotice}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.form>

        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="bg-card-dark rounded-xl border border-white/5 p-5 sm:p-8 shadow-2xl h-fit"
        >
          <h3 className="text-xs font-mono uppercase tracking-widest text-white/60 mb-4">{t.contactAside.title}</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`tel:${PROFILE.contact.phone}`} className="flex items-center gap-3 text-white/60 hover:text-accent-light transition-colors">
                <Phone aria-hidden size={16} className="text-accent shrink-0" />
                <span className="font-mono tracking-tight break-all">{PROFILE.contact.phone}</span>
              </a>
            </li>
            <li>
              <a href={gmailComposeUrl(PROFILE.contact.email)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/60 hover:text-accent-light transition-colors">
                <Mail aria-hidden size={16} className="text-accent shrink-0" />
                <span className="font-mono tracking-tight break-all">{PROFILE.contact.email}</span>
              </a>
            </li>
            <li>
              <a href={`https://github.com/${PROFILE.contact.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/60 hover:text-accent-light transition-colors">
                <Github aria-hidden size={16} className="text-accent shrink-0" />
                <span className="font-mono tracking-tight">github/{PROFILE.contact.github}</span>
              </a>
            </li>
            <li>
              <a href={`https://linkedin.com/in/${PROFILE.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/60 hover:text-accent-light transition-colors">
                <Linkedin aria-hidden size={16} className="text-accent shrink-0" />
                <span className="font-mono tracking-tight">linkedin/{PROFILE.contact.linkedin}</span>
              </a>
            </li>
          </ul>
          <div className="mt-6 space-y-2 border-t border-white/5 pt-5 text-xs text-white/55">
            <p className="flex items-center gap-2">
              <MapPin aria-hidden size={14} className="text-accent shrink-0" />
              {t.contactAside.location}
            </p>
            <p className="flex items-center gap-2">
              <Clock aria-hidden size={14} className="text-accent shrink-0" />
              {t.contactAside.response}
            </p>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
