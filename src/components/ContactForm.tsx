import { useState, type FormEvent, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import emailjs from '@emailjs/browser';
import {
  Send, CheckCircle2, AlertCircle, Phone, Mail, Github, Linkedin, MapPin, Clock, Copy, Check,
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

// Floating label: the label lives inside the field and lifts when focused or
// filled. It is a real <label> — the input has no visible placeholder.
function Field({ id, label, filled, children }: { id: string; label: string; filled: boolean; children: ReactNode }) {
  const up = filled;
  return (
    <div className="group relative">
      {children}
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-4 transition-all duration-200 ${
          up
            ? 'top-1.5 text-[11px] uppercase tracking-wide text-accent'
            : 'top-3 text-sm text-dim group-focus-within:top-1.5 group-focus-within:text-[11px] group-focus-within:uppercase group-focus-within:tracking-wide group-focus-within:text-accent'
        }`}
      >
        {label}
      </label>
    </div>
  );
}

function EmailCopy() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = PROFILE.contact.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="mb-16 flex flex-wrap items-center gap-5">
      <a
        href={gmailComposeUrl(PROFILE.contact.email)}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all font-display text-[clamp(1.5rem,5vw,3.5rem)] font-bold leading-tight text-text bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-[0_100%] bg-no-repeat pb-1 transition-[background-size] duration-500 hover:bg-[length:100%_2px]"
      >
        {PROFILE.contact.email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-dim transition-colors hover:border-accent hover:text-accent"
      >
        {copied ? <Check aria-hidden size={16} className="text-ok" /> : <Copy aria-hidden size={16} />}
        {copied ? t.contact.copied : t.contact.copy}
      </button>
    </div>
  );
}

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
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  const inputBase =
    'w-full rounded-lg border border-line bg-surface px-4 pb-2 pt-5 text-sm text-text outline-none transition-colors focus:border-accent';

  return (
    <section id="contact" className="scroll-mt-24 py-24 md:py-40">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="type-h2 text-text">{t.sections.contact}</h2>
        <span className="type-label hidden text-dim sm:block">{t.contactAside.location}</span>
      </div>

      <p className="mb-10 flex items-center gap-2 text-dim">
        <span aria-hidden className={`h-2 w-2 rounded-full ${PROFILE.available ? 'bg-ok' : 'bg-dim'}`} />
        {PROFILE.available ? t.contactForm.available : t.contactForm.unavailable}
      </p>

      {/* Email immense + copier */}
      <EmailCopy />

      <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-5"
        >
          <div aria-hidden className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
            <label htmlFor="contact-website">Ne pas remplir</label>
            <input id="contact-website" type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="contact-name" label={t.contactForm.nameLabel} filled={name !== ''}>
              <input
                id="contact-name" name="name" type="text" required autoComplete="name"
                value={name} onChange={(e) => setName(e.target.value)}
                className={inputBase}
              />
            </Field>
            <Field id="contact-email" label={t.contactForm.emailLabel} filled={email !== ''}>
              <input
                id="contact-email" name="email" type="email" required autoComplete="email" inputMode="email"
                value={email} onChange={(e) => setEmail(e.target.value)}
                className={inputBase}
              />
            </Field>
          </div>

          <Field id="contact-message" label={t.contactForm.messageLabel} filled={message !== ''}>
            <textarea
              id="contact-message" name="message" required rows={4}
              value={message} onChange={(e) => setMessage(e.target.value)}
              className={`${inputBase} resize-none`}
            />
          </Field>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileTap={{ scale: 0.97 }}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition-colors disabled:opacity-60"
            >
              <Send aria-hidden size={16} />
              {status === 'sending' ? t.contactForm.sending : t.contactForm.send}
            </motion.button>

            <div role="status" aria-live="polite" className="min-w-0 flex-1">
              <AnimatePresence mode="wait">
                {status === 'sent' && (
                  <motion.p key="sent" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5 text-ok text-sm">
                    <CheckCircle2 aria-hidden size={16} /> {t.contactForm.sent}
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p key="error" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5 text-accent text-sm">
                    <AlertCircle aria-hidden size={16} /> {t.contactForm.error(PROFILE.contact.email)}
                  </motion.p>
                )}
                {status === 'mailto' && (
                  <motion.p key="mailto" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-1.5 text-dim text-sm">
                    <Mail aria-hidden size={16} /> {t.contactForm.mailtoNotice}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.form>

        {/* Contact direct */}
        <aside className="space-y-6">
          <h3 className="type-label text-dim">{t.contactAside.title}</h3>
          <ul className="space-y-4 text-sm">
            <li>
              <a href={`tel:${PROFILE.contact.phone}`} className="group flex items-center gap-3 text-dim transition-colors hover:text-accent">
                <Phone aria-hidden size={16} className="text-accent" />
                <span className="font-mono">{PROFILE.contact.phone}</span>
              </a>
            </li>
            <li>
              <a href={`https://github.com/${PROFILE.contact.github}`} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-dim transition-colors hover:text-accent">
                <Github aria-hidden size={16} className="text-accent" />
                <span className="font-mono">github/{PROFILE.contact.github}</span>
              </a>
            </li>
            <li>
              <a href={`https://linkedin.com/in/${PROFILE.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-dim transition-colors hover:text-accent">
                <Linkedin aria-hidden size={16} className="text-accent" />
                <span className="font-mono">linkedin/{PROFILE.contact.linkedin}</span>
              </a>
            </li>
          </ul>
          <div className="space-y-2 border-t border-line pt-5 text-xs text-dim">
            <p className="flex items-center gap-2">
              <MapPin aria-hidden size={14} className="text-accent" /> {t.contactAside.location}
            </p>
            <p className="flex items-center gap-2">
              <Clock aria-hidden size={14} className="text-accent" /> {t.contactAside.response}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
