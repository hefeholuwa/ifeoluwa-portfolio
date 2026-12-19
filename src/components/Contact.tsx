import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, MessageCircle, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon } from './Icons';
import { Reveal } from './Reveal';

export function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState<'email' | 'whatsapp'>('email');
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedMessage = message.trim();
    const trimmedName = name.trim();

    if (!trimmedMessage) {
      setNotice('Write a brief note about your project or role first.');
      return;
    }
    setNotice('');

    const fullText = trimmedName
      ? `Hi Ifeoluwa, I'm ${trimmedName}.\n\n${trimmedMessage}`
      : trimmedMessage;

    if (channel === 'whatsapp') {
      window.open(
        `${PROFILE.whatsappUrl}?text=${encodeURIComponent(fullText)}`,
        '_blank',
        'noopener,noreferrer'
      );
      setNotice('Opening WhatsApp...');
      return;
    }

    const subject = encodeURIComponent(
      trimmedName ? `Portfolio Inquiry from ${trimmedName}` : 'Portfolio Inquiry'
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(fullText)}`;
    setNotice('Opening email client...');
  };

  return (
    <section id="contact" className="border-t border-[var(--border-hairline)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Call To Action */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                05 / Contact
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[var(--text-heading)] sm:text-4xl">
                Let’s build something{' '}
                <span className="font-editorial text-[1.08em] font-normal italic text-[var(--accent-primary)]">
                  worth shipping.
                </span>
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--text-muted)]">
                Open to full-stack product roles, commerce platforms, and MCP / AI tooling builds.
                Based in {PROFILE.location}.
              </p>

              <div className="mt-8 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex w-full items-center justify-between py-3.5 text-left text-sm transition-colors hover:text-[var(--accent-primary)]"
                >
                  <span className="font-mono text-xs uppercase text-[var(--text-muted)]">Email</span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--text-heading)]">
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span className="text-emerald-500">Copied {PROFILE.email}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                        <span>{PROFILE.email}</span>
                      </>
                    )}
                  </span>
                </button>

                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-3.5 text-sm transition-colors hover:text-[var(--accent-primary)]"
                >
                  <span className="font-mono text-xs uppercase text-[var(--text-muted)]">
                    WhatsApp
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--text-heading)]">
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-500" />
                    <span>{PROFILE.phone}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  </span>
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-3.5 text-sm transition-colors hover:text-[var(--accent-primary)]"
                >
                  <span className="font-mono text-xs uppercase text-[var(--text-muted)]">
                    GitHub
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--text-heading)]">
                    <GitHubIcon className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    <span>github.com/{PROFILE.handle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  </span>
                </a>

                <a
                  href={PROFILE.cvUrl}
                  download="Ifeoluwa-Ajogbeje-CV.pdf"
                  className="flex items-center justify-between py-3.5 text-sm transition-colors hover:text-[var(--accent-primary)]"
                >
                  <span className="font-mono text-xs uppercase text-[var(--text-muted)]">
                    Resume
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--text-heading)]">
                    <FileDown className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    <span>Ifeoluwa-Ajogbeje-CV.pdf</span>
                  </span>
                </a>
              </div>
            </div>

            {/* Right Minimal Composer */}
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 lg:col-span-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
                <span className="font-display text-base font-semibold text-[var(--text-heading)]">
                  Send a Note
                </span>
                <div className="flex gap-1 text-[11px] font-medium">
                  <button
                    type="button"
                    onClick={() => setChannel('email')}
                    className={`rounded-md px-2.5 py-1 transition-colors ${
                      channel === 'email'
                        ? 'bg-[var(--text-heading)] text-[var(--bg-page)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    Email
                  </button>
                  <button
                    type="button"
                    onClick={() => setChannel('whatsapp')}
                    className={`rounded-md px-2.5 py-1 transition-colors ${
                      channel === 'whatsapp'
                        ? 'bg-emerald-600 text-white'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    WhatsApp
                  </button>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name or company"
                    className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-heading)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (notice) setNotice('');
                    }}
                    placeholder="What are we building?"
                    className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-heading)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                {notice && (
                  <p role="status" className="font-mono text-xs text-[var(--accent-primary)]">
                    {notice}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--text-heading)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-page)] transition-opacity hover:opacity-90"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {channel === 'whatsapp' ? 'Continue on WhatsApp' : 'Send via Email'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
