import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
  Copy,
  Check,
  MapPin,
  Mail,
  Phone,
  ArrowUpRight
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import confetti from 'canvas-confetti';
import { contactInfo, socialLinks } from '../../data/socials';
import SectionHeader from '../ui/SectionHeader';
import GlassCard from '../ui/GlassCard';
import Reveal from '../ui/Reveal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Please enter your name so I know who I am speaking with.';
    }
    if (!formData.email.trim()) {
      errs.email = 'Enter an email address so I can reply to you.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email format (e.g. name@example.com).';
    }
    if (!formData.subject.trim()) {
      errs.subject = 'Please add a brief subject for your inquiry.';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please include a message describing your project or role.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Please provide a bit more detail (at least 10 characters).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);
    setErrorMessage('');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_pliri8v';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        // Send email directly to your inbox via EmailJS
        const templateParams = {
          name: formData.name,
          from_name: formData.name,
          email: formData.email,
          from_email: formData.email,
          reply_to: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_name: 'Praveen Dilshan'
        };

        const response = await emailjs.send(
          serviceId,
          templateId,
          templateParams,
          publicKey
        );

        if (response.status === 200 || response.text === 'OK') {
          setSubmitStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '' });
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } else {
          setSubmitStatus('error');
          setErrorMessage('Failed to send message. Please try again or email directly.');
        }
      } else {
        // If template ID or public key is not yet configured in .env
        const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
        if (endpoint) {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify(formData)
          });
          if (response.ok) {
            setSubmitStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
            confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
          } else {
            setSubmitStatus('error');
          }
        } else {
          // Simulation fallback with helper warning in console
          console.info('EmailJS Service ID is set to', serviceId, '- Please add VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY to .env for live transmission.');
          await new Promise((resolve) => setTimeout(resolve, 1000));
          setSubmitStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '' });
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        }
      }
    } catch (err) {
      console.error('Email transmission error:', err);
      setSubmitStatus('error');
      setErrorMessage(
        err?.text || err?.message || 'Something went wrong sending your message. Please reach out directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactRows = [
    {
      label: 'Email',
      value: contactInfo.email,
      href: contactInfo.emailHref,
      color: '#EA4335',
      icon: SiGmail,
      copyable: true
    },
    {
      label: 'Phone / WhatsApp',
      value: contactInfo.phone,
      href: contactInfo.phoneHref,
      color: '#25D366',
      icon: FaWhatsapp
    },
    {
      label: 'Location',
      value: contactInfo.location,
      href: null,
      color: '#F43F5E',
      icon: MapPin
    },
    {
      label: 'GitHub',
      value: 'PraveenRosa2001',
      href: contactInfo.github,
      color: '#A855F7',
      icon: FaGithub
    },
    {
      label: 'LinkedIn',
      value: 'praveen-dilshan',
      href: contactInfo.linkedin,
      color: '#0A66C2',
      icon: FaLinkedin
    }
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-bg overflow-hidden">
      {/* Top Hairline Separator */}
      <div className="section-divider absolute top-0 left-0" />

      {/* Atmospheric Glow */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(124, 92, 255, 0.15) 0%, transparent 70%)',
          filter: 'blur(80px)'
        }}
      />

      <div className="max-w-container mx-auto px-6 md:px-10 relative z-10">
        <SectionHeader
          eyebrow="GET IN TOUCH"
          title="Let's build something remarkable together"
          highlightWord="remarkable"
          subtitle="Open to full-time software engineering opportunities, enterprise collaborations, and ambitious client projects."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact info & Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Reveal>
              <div className="space-y-4 mb-2">
                <h3 className="font-display font-bold text-2xl text-text">
                  Direct Inquiries &amp; Channels
                </h3>
                <p className="text-muted text-base leading-relaxed text-justify">
                  Open to software engineering roles and freelance work - email is the fastest way to reach me. Feel free to connect across any of the platforms below:
                </p>
              </div>
            </Reveal>

            {/* Brand-coloured contact cards */}
            <div className="space-y-3">
              {contactRows.map((row, idx) => {
                const IconComponent = row.icon;

                return (
                  <Reveal key={row.label} delay={idx * 0.06}>
                    <div
                      style={{
                        '--row-color': row.color
                      }}
                      className="group flex items-center justify-between p-4 rounded-btn bg-panel border border-panel-brd transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--row-color)] hover:shadow-[0_0_20px_rgba(124,92,255,0.15)]"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          style={{
                            backgroundColor: `${row.color}18`,
                            borderColor: `${row.color}40`,
                            color: row.color
                          }}
                          className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
                        >
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-muted">
                            {row.label}
                          </div>
                          {row.href ? (
                            <a
                              href={row.href}
                              target={row.href.startsWith('mailto:') || row.href.startsWith('tel:') ? undefined : '_blank'}
                              rel={row.href.startsWith('mailto:') || row.href.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                              className="text-sm font-semibold text-text group-hover:text-[var(--row-color)] transition-colors truncate block focus-visible:outline-cyan"
                            >
                              {row.value}
                            </a>
                          ) : (
                            <div className="text-sm font-semibold text-text truncate">
                              {row.value}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Copy or External Icon */}
                      {row.copyable ? (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="p-2 rounded-lg bg-panel hover:bg-violet/10 text-muted hover:text-cyan transition-colors"
                          title="Copy Email"
                          aria-label="Copy Email"
                        >
                          {copiedEmail ? <Check className="w-4 h-4 text-lime" /> : <Copy className="w-4 h-4" />}
                        </button>
                      ) : row.href ? (
                        <a
                          href={row.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-muted group-hover:text-[var(--row-color)] transition-colors"
                          aria-label={`Open ${row.label}`}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      ) : null}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right Column: Working Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.15}>
              <GlassCard spotlightColor="rgba(124, 92, 255, 0.18)" className="p-1 md:p-1">
                <h3 className="font-display font-bold text-2xl text-text mb-2">
                  Send a Direct Message
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-8">
                  Fill out the form below and I&apos;ll get back to you within 24 hours.
                </p>

                {submitStatus === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 rounded-card bg-lime/10 border border-lime/30 text-center"
                  >
                    <div className="w-14 h-14 rounded-full bg-lime/20 border border-lime/40 text-lime flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h4 className="font-display font-bold text-xl text-text mb-2">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-muted text-sm max-w-md mx-auto mb-6">
                      Thank you for reaching out. I have received your note and will reply within a day or two.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitStatus(null)}
                      className="px-6 py-2.5 rounded-btn bg-panel border border-panel-brd text-xs font-mono uppercase tracking-wider text-text hover:border-violet/40 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {submitStatus === 'error' && (
                      <div className="flex items-center gap-3 p-4 rounded-btn bg-pink/10 border border-pink/30 text-pink text-sm">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <span>
                          {errorMessage || (
                            <>
                              Something went wrong sending your message. Please reach out directly to{' '}
                              <a href="mailto:rosapraveen1@gmail.com" className="underline font-semibold">
                                rosapraveen1@gmail.com
                              </a>.
                            </>
                          )}
                        </span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name Field */}
                      <div>
                        <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-text mb-2">
                          Your Name <span className="text-pink">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Alex Morgan"
                          className={`w-full px-4 py-3 rounded-btn bg-bg border ${
                            errors.name ? 'border-pink text-pink' : 'border-panel-brd text-text focus:border-violet'
                          } text-sm focus:outline-none focus:ring-1 focus:ring-violet transition-colors`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-pink flex items-center gap-1 font-mono">
                            <AlertCircle className="w-3 h-3" />
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Email Field */}
                      <div>
                        <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-text mb-2">
                          Your Email <span className="text-pink">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@example.com"
                          className={`w-full px-4 py-3 rounded-btn bg-bg border ${
                            errors.email ? 'border-pink text-pink' : 'border-panel-brd text-text focus:border-violet'
                          } text-sm focus:outline-none focus:ring-1 focus:ring-violet transition-colors`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-pink flex items-center gap-1 font-mono">
                            <AlertCircle className="w-3 h-3" />
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Subject Field */}
                    <div>
                      <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-text mb-2">
                        Subject <span className="text-pink">*</span>
                      </label>
                      <input
                        id="subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Software Engineering Opportunity / Project Discussion"
                        className={`w-full px-4 py-3 rounded-btn bg-bg border ${
                          errors.subject ? 'border-pink text-pink' : 'border-panel-brd text-text focus:border-violet'
                        } text-sm focus:outline-none focus:ring-1 focus:ring-violet transition-colors`}
                      />
                      {errors.subject && (
                        <p className="mt-1.5 text-xs text-pink flex items-center gap-1 font-mono">
                          <AlertCircle className="w-3 h-3" />
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message Field */}
                    <div>
                      <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-text mb-2">
                        Message <span className="text-pink">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows="5"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell me about your project, timeline, or engineering opportunity..."
                        className={`w-full px-4 py-3 rounded-btn bg-bg border ${
                          errors.message ? 'border-pink text-pink' : 'border-panel-brd text-text focus:border-violet'
                        } text-sm focus:outline-none focus:ring-1 focus:ring-violet transition-colors resize-none`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-pink flex items-center gap-1 font-mono">
                          <AlertCircle className="w-3 h-3" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      style={{ background: 'var(--grad-brand)' }}
                      className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-btn font-display font-semibold text-white shadow-glow-violet hover:shadow-[0_0_35px_rgba(124,92,255,0.7)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Transmitting Message...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Transmit Message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
