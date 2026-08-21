import { useState } from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaPaperPlane, FaWhatsapp, FaCheckCircle } from 'react-icons/fa';
import { site } from '../../data/content';
import Reveal from '../Reveal/Reveal';

const contactInfo = [
  {
    icon: FaEnvelope,
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: `+${site.whatsapp}`,
    href: site.whatsappLink,
  },
  {
    icon: FaPhoneAlt,
    label: 'Phone',
    value: site.phone,
    href: `tel:${site.phone}`,
  },
  {
    icon: FaMapMarkerAlt,
    label: 'Location',
    value: site.location,
  },
];

const inputClass =
  'rounded-xl border border-black/10 bg-[#f8fafc] px-4 py-3 outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15 disabled:opacity-60';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  function onChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject || 'New message from portfolio',
          message: form.message,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || 'Failed to send message');
      }

      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'Something went wrong. Please try WhatsApp or email directly.');
    }
  }

  return (
    <section id="contact" className="container-site py-16 md:py-20">
      <Reveal className="text-center mb-10">
        <span className="section-label">Contact</span>
        <h2 className="display mt-2 text-3xl md:text-4xl font-bold text-[var(--ink)]">Let&apos;s Work Together</h2>
        <p className="mt-3 text-[var(--muted)] max-w-xl mx-auto">
          Open to full-time roles, freelance projects, and backend/full-stack collaborations.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="flex flex-col gap-4">
          {contactInfo.map(({ icon: Icon, label, value, href }, i) => (
            <Reveal key={label} delay={i * 0.08} direction="left">
              <a
                href={href || undefined}
                target={href?.startsWith('http') ? '_blank' : undefined}
                rel={href?.startsWith('http') ? 'noreferrer' : undefined}
                className={`card-motion surface-card rounded-2xl p-5 flex items-center gap-4 ${
                  href ? 'hover:border-[var(--accent)]/30' : 'pointer-events-none'
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-2)]
                  flex items-center justify-center">
                  <Icon size={15} />
                </div>
                <div>
                  <p className="text-xs text-[var(--muted)]">{label}</p>
                  <p className="font-semibold text-[var(--ink)] text-sm break-all">{value}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} direction="right" className="lg:col-span-2">
          <form
            className="surface-card rounded-2xl p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
            onSubmit={onSubmit}
          >
            <input
              required
              name="name"
              value={form.name}
              onChange={onChange}
              type="text"
              placeholder="Your Name"
              disabled={status === 'loading'}
              className={inputClass}
            />
            <input
              required
              name="email"
              value={form.email}
              onChange={onChange}
              type="email"
              placeholder="Your Email"
              disabled={status === 'loading'}
              className={inputClass}
            />
            <input
              name="subject"
              value={form.subject}
              onChange={onChange}
              type="text"
              placeholder="Subject"
              disabled={status === 'loading'}
              className={`sm:col-span-2 ${inputClass}`}
            />
            <textarea
              required
              name="message"
              value={form.message}
              onChange={onChange}
              rows={5}
              placeholder="Your Message"
              disabled={status === 'loading'}
              className={`sm:col-span-2 resize-none ${inputClass}`}
            />

            {status === 'success' && (
              <p className="sm:col-span-2 flex items-center gap-2 text-sm font-medium text-[var(--accent-2)]">
                <FaCheckCircle /> Message sent successfully. Check your inbox (and spam) for FormSubmit activation on first use.
              </p>
            )}

            {status === 'error' && (
              <p className="sm:col-span-2 text-sm font-medium text-red-600">{errorMsg}</p>
            )}

            <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary w-fit inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold disabled:opacity-60"
              >
                {status === 'loading' ? 'Sending...' : 'Send Message'} <FaPaperPlane size={13} />
              </button>

              <a
                href={site.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold
                  bg-[#25D366]/15 text-[#128C7E] border border-[#25D366]/30 hover:bg-[#25D366]/25"
              >
                <FaWhatsapp size={16} /> WhatsApp
              </a>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
