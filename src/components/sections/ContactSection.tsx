import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileCheck,
  Mail,
  MessageCircle,
  RotateCcw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { RollingText } from '../motion/RollingText';
import { SocialIcon } from '../ui/SocialIcon';

interface ContactSectionProps {
  preselectedType: string;
  preselectedNote: string;
}

const INQUIRY_OPTIONS = [
  'Freelance Project',
  'Startup Role / Team',
  'Project Collaboration',
  'UI/UX or WordPress Build',
];

const BUDGET_OPTIONS = [
  'Flexible / Discuss Scope',
  'Full-Time / Startup Equity',
  'Quick MVP / Landing Page',
  'Custom Full-Stack Build',
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedType,
  preselectedNote,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState(INQUIRY_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [receipt, setReceipt] = useState<{
    name: string;
    email: string;
    phone: string;
    inquiryType: string;
    budget: string;
    message: string;
    time: string;
  } | null>(null);
  const receiptRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (status === 'success' && receiptRef.current) {
      gsap.fromTo(
        receiptRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }
      );
    }
  }, [status]);

  useEffect(() => {
    if (preselectedType) setInquiryType(preselectedType);
  }, [preselectedType]);

  useEffect(() => {
    if (preselectedNote) setMessage(preselectedNote);
  }, [preselectedNote]);

  const buildWhatsAppUrl = (override?: {
    name: string;
    email: string;
    phone: string;
    inquiryType: string;
    budget: string;
    message: string;
  }) => {
    const src = override ?? { name, email, phone, inquiryType, budget, message };
    const lines = [
      `Hi Jatin! Reaching out via your portfolio.`,
      ``,
      `• Inquiry: ${src.inquiryType}`,
      src.name.trim() ? `• Name: ${src.name.trim()}` : null,
      src.email.trim() ? `• Email: ${src.email.trim()}` : null,
      src.phone.trim() ? `• Phone: ${src.phone.trim()}` : null,
      `• Scope: ${src.budget}`,
      src.message.trim() ? `\nProject Details:\n${src.message.trim()}` : null,
    ].filter(Boolean);

    return `https://wa.me/${PROFILE.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmitEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setStatus('error');
      setFeedback('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setStatus('error');
      setFeedback('Please share a brief note about your project (10+ characters).');
      return;
    }

    setStatus('sending');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          inquiryType,
          budget,
          message: message.trim(),
          website,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus('error');
        setFeedback(
          data.error ||
            'Email delivery unavailable right now—use "Send on WhatsApp" beside it for instant delivery.'
        );
        return;
      }

      const snapshot = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        inquiryType,
        budget,
        message: message.trim(),
        time: new Intl.DateTimeFormat('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date()),
      };
      setReceipt(snapshot);
      setStatus('success');
      setFeedback(
        data.message || 'Your inquiry has been delivered directly to Jatin.'
      );
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(
        'Python mail server is offline locally—click "Send on WhatsApp" or "Direct Email" to send right now.'
      );
    }
  };

  const handleDirectWhatsApp = () => {
    if (message.trim().length < 4 && !name.trim()) {
      window.open(`https://wa.me/${PROFILE.whatsappDigits}`, '_blank', 'noopener,noreferrer');
      return;
    }
    window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="relative border-t border-[var(--line)]">
      {/* Aerukart 05 / Credentials & Original Resume Strip */}
      <div className="border-b border-[var(--line)] py-16">
        <div className="aeruk-container grid items-center gap-8 lg:grid-cols-12">
          <h2 className="aeruk-eyebrow lg:col-span-4">05 / Credentials & CV</h2>

          <div className="flex flex-wrap gap-6 lg:col-span-8">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="group flex items-center gap-4 transition-colors hover:text-[var(--cyan)]"
            >
              <span className="flex h-[52px] w-[52px] items-center justify-center border border-[var(--line-strong)] bg-white/[0.03] transition-colors group-hover:border-[var(--cyan)]">
                <Download className="h-5 w-5 text-[var(--cyan)]" />
              </span>
              <span className="flex flex-col">
                <em className="text-lg text-[var(--text-muted)]">Original PDF</em>
                <span className="text-lg font-medium text-[var(--text)]">
                  <RollingText text="Download Resume" />
                </span>
              </span>
            </a>

            <div className="flex items-center gap-4">
              <span className="flex h-[52px] w-[52px] items-center justify-center border border-[var(--line)] bg-white/[0.03]">
                <Award className="h-5 w-5 text-[var(--cyan)]" />
              </span>
              <span className="flex flex-col">
                <em className="text-lg text-[var(--text-muted)]">MCA (2024–2026)</em>
                <span className="text-lg font-medium text-[var(--text)]">8.20 CGPA · JVIMS</span>
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="flex h-[52px] w-[52px] items-center justify-center border border-[var(--line)] bg-white/[0.03]">
                <FileCheck className="h-5 w-5 text-[var(--cyan)]" />
              </span>
              <span className="flex flex-col">
                <em className="text-lg text-[var(--text-muted)]">Prism Technical Services</em>
                <span className="text-lg font-medium text-[var(--text)]">Frontend Developer</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Inquiry Section */}
      <div className="aeruk-container py-[clamp(72px,8vw,120px)]">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="min-w-0 space-y-8 lg:col-span-5">
            <div>
              <p className="aeruk-eyebrow">06 / Direct Inquiry</p>
              <h2 className="mt-4 text-[clamp(36px,4.2vw,56px)] font-bold leading-[1.08] tracking-[-0.04em] text-[var(--text)]">
                Tell me about
                <br />
                <em className="text-[1.3em] leading-[0.86] text-[var(--cyan)]">your project.</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Fill out the brief to send straight to my email inbox (`jatin.jg99@gmail.com`) or
                send directly via official encrypted WhatsApp chat.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="space-y-3">
              <div className="aeruk-panel flex items-center justify-between gap-3 p-4">
                <a href={`mailto:${PROFILE.email}`} className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--line-strong)] text-[var(--cyan)]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="aeruk-eyebrow !text-[10px]">Email Inbox</div>
                    <div className="truncate text-sm font-medium text-[var(--text)]">
                      {PROFILE.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="aeruk-btn !h-8 !min-h-8 !px-3 !text-xs"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={`https://wa.me/${PROFILE.whatsappDigits}?text=${encodeURIComponent(
                  'Hi Jatin! I visited your portfolio and would like to connect.'
                )}`}
                target="_blank"
                rel="noreferrer"
                data-cursor="CHAT"
                className="aeruk-panel group flex items-center justify-between gap-3 p-4 hover:border-emerald-400/60"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-emerald-400/40 text-emerald-400">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="aeruk-eyebrow !text-[10px]">Direct WhatsApp</div>
                    <div className="text-sm font-medium text-[var(--text)]">
                      {PROFILE.phoneDisplay}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400" />
              </a>
            </div>

            {/* Privacy Banner */}
            <div className="border border-[var(--line)] bg-[var(--bg-elevated)] p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  <strong className="text-[var(--text)]">Privacy-Maintained Delivery:</strong>{' '}
                  Email goes over TLS SMTP straight to <span className="text-[var(--text)]">{PROFILE.email}</span>.
                  WhatsApp opens directly via official end-to-end encrypted{' '}
                  <span className="font-mono-tech text-[var(--text)]">wa.me</span>—no third-party
                  scraping bots or middlemen.
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              {PROFILE.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="aeruk-btn !h-9 !min-h-9 !px-3.5 !text-xs"
                >
                  <SocialIcon platform={soc.platform} className="h-3.5 w-3.5 text-[var(--cyan)]" />
                  <RollingText text={soc.label} />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Sharp-Edged Editorial Form or Post-Submit Receipt */}
          <div className="min-w-0 lg:col-span-7">
            {status === 'success' && receipt ? (
              <div
                ref={receiptRef}
                role="status"
                className="aeruk-panel space-y-6 border-emerald-500/40 p-6 sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-5">
                  <div className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.16em] text-emerald-400 uppercase">
                    <CheckCircle2 className="h-4 w-4" />
                    Inquiry Submitted
                  </div>
                  <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                    Sent at {receipt.time}
                  </span>
                </div>

                <div>
                  <h3 className="text-3xl font-bold tracking-[-0.03em] text-[var(--text)] sm:text-4xl">
                    Thank you, {receipt.name.split(' ')[0]}.
                    <br />
                    <em className="text-[1.22em] text-[var(--cyan)]">Brief received.</em>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    {feedback} I usually respond within <strong className="text-[var(--text)]">24 hours</strong> at{' '}
                    <span className="text-[var(--text)]">{receipt.email}</span>.
                  </p>
                </div>

                {/* Submission Summary Receipt */}
                <div className="grid gap-3 border border-[var(--line)] bg-[var(--bg)]/70 p-4 sm:grid-cols-3">
                  <div>
                    <div className="aeruk-eyebrow !text-[10px]">Inquiry Type</div>
                    <div className="mt-1 text-xs font-semibold text-[var(--text)]">
                      {receipt.inquiryType}
                    </div>
                  </div>
                  <div>
                    <div className="aeruk-eyebrow !text-[10px]">Scope</div>
                    <div className="mt-1 text-xs font-semibold text-[var(--text)]">
                      {receipt.budget}
                    </div>
                  </div>
                  <div>
                    <div className="aeruk-eyebrow !text-[10px]">Reply-To</div>
                    <div className="mt-1 truncate text-xs font-semibold text-[var(--cyan)]">
                      {receipt.email}
                    </div>
                  </div>
                </div>

                {/* Next Steps After Submitting */}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                  <a
                    href={buildWhatsAppUrl(receipt)}
                    target="_blank"
                    rel="noreferrer"
                    className="aeruk-btn-blue flex-1"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <RollingText text="Continue on WhatsApp" />
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="aeruk-btn"
                  >
                    <Download className="h-4 w-4 text-[var(--cyan)]" />
                    <RollingText text="Download Resume" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setFeedback('');
                      setReceipt(null);
                    }}
                    className="aeruk-btn !text-xs text-[var(--text-muted)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitEmail}
                className="aeruk-panel space-y-6 p-6 sm:p-8"
                noValidate
              >
              {/* Honeypot anti-spam */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website-field">Website</label>
                <input
                  id="website-field"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div>
                <label className="aeruk-eyebrow mb-3 block">Engagement Type</label>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_OPTIONS.map((opt) => {
                    const active = inquiryType === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setInquiryType(opt)}
                        className={
                          active
                            ? 'aeruk-btn-blue !h-9 !min-h-9 !px-3.5 !text-xs'
                            : 'aeruk-btn !h-9 !min-h-9 !px-3.5 !text-xs'
                        }
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="aeruk-eyebrow mb-2 block">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--text-muted)]/45 focus:border-[var(--cyan)]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="aeruk-eyebrow mb-2 block">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--text-muted)]/45 focus:border-[var(--cyan)]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-phone" className="aeruk-eyebrow mb-2 block">
                    WhatsApp / Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="w-full border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--text-muted)]/45 focus:border-[var(--cyan)]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-budget" className="aeruk-eyebrow mb-2 block">
                    Project Scope
                  </label>
                  <select
                    id="contact-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-colors focus:border-[var(--cyan)]"
                  >
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="aeruk-eyebrow mb-2 block">
                  Project / Role Details *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me what we are building, timeline, or role details..."
                  className="w-full resize-y border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--text-muted)]/45 focus:border-[var(--cyan)]"
                />
              </div>

              {feedback && status === 'error' && (
                <div
                  role="status"
                  className="border border-amber-500/50 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200"
                >
                  <p>{feedback}</p>
                </div>
              )}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="aeruk-btn-blue flex-1 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <RollingText
                    text={status === 'sending' ? 'Submitting...' : 'Submit Inquiry'}
                  />
                </button>

                <button
                  type="button"
                  onClick={handleDirectWhatsApp}
                  className="aeruk-btn !border-emerald-500/45 !text-emerald-400 hover:!border-emerald-400 hover:!bg-emerald-500/15"
                >
                  <MessageCircle className="h-4 w-4" />
                  <RollingText text="Send via WhatsApp" />
                </button>
              </div>
            </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
