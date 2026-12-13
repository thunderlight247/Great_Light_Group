'use client';

import { useEffect, useState } from 'react';
import { Send, CheckCircle, Mail, Phone, Code2 } from 'lucide-react';
import { BRAND_DATA } from '@/data/portfolioData';
import { ENQUIRY_OPTIONS, DEFAULT_ENQUIRY_OPTION, SELECT_OFFER_EVENT } from '@/data/offers';

export default function SoftwareEnquiry() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [offerId, setOfferId] = useState(DEFAULT_ENQUIRY_OPTION);
  const [business, setBusiness] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Preselect an offer when a visitor presses an offer button, or arrives with ?offer=<id>.
  useEffect(() => {
    const isKnown = (id: string | null) => !!id && ENQUIRY_OPTIONS.some((o) => o.id === id);
    const fromUrl = new URLSearchParams(window.location.search).get('offer');
    if (isKnown(fromUrl)) setOfferId(fromUrl as string);

    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (isKnown(id)) {
        setOfferId(id);
        setSubmitted(false);
      }
    };
    window.addEventListener(SELECT_OFFER_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_OFFER_EVENT, onSelect);
  }, []);

  const offerLabel = ENQUIRY_OPTIONS.find((o) => o.id === offerId)?.label ?? '';

  // Only lines the visitor actually filled in go into the message (no "[Your Name]" placeholders).
  const buildMessage = () => {
    const lines = ['Hello Great Light Group,', ''];
    if (name.trim()) lines.push(`My name is ${name.trim()}.`);
    if (business.trim()) lines.push(`My business: ${business.trim()}.`);
    lines.push(`I'm interested in: ${offerLabel}.`);
    if (details.trim()) lines.push('', details.trim());
    const contact = [email.trim() && `Email: ${email.trim()}`, phone.trim() && `Phone: ${phone.trim()}`].filter(
      Boolean
    ) as string[];
    if (contact.length) lines.push('', ...contact);
    return lines.join('\n');
  };

  const whatsappUrl = () =>
    `https://wa.me/${BRAND_DATA.softwareWhatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(buildMessage())}`;

  const emailUrl = () =>
    `mailto:${BRAND_DATA.email}?subject=${encodeURIComponent(`Website enquiry: ${offerLabel}`)}&body=${encodeURIComponent(buildMessage())}`;

  // The site has no server to receive the form, so sending opens WhatsApp with the message ready.
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    window.open(whatsappUrl(), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 md:py-36 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="text-xs uppercase font-mono tracking-eyebrow text-glg-emerald font-semibold mb-3 flex items-center justify-center gap-2">
            <Code2 className="w-4 h-4" />
            <span>Start a Project</span>
          </div>
          <h2 className="clamp-h2 font-serif font-bold text-glg-text-primary tracking-tight mb-4">
            Tell us about your business, <br />
            <span className="font-semibold text-glg-gold">
              we&apos;ll do the rest.
            </span>
          </h2>
          <p className="text-sm text-glg-text-secondary leading-relaxed">
            Pick an offer, add a few details and send it to us on WhatsApp. You get a reply and a written quote in cedis within 24 hours.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Engineering Form Card */}
          <div className="md:col-span-8 glass-panel rounded-3xl p-7 sm:p-10 shadow-editorial border border-glg-emerald/30">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-glg-emerald/20 text-glg-emerald mx-auto flex items-center justify-center border border-glg-emerald/40 shadow-emerald-glow">
                  <CheckCircle className="w-9 h-9" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-glg-text-primary">
                  Your message is ready in WhatsApp
                </h3>
                <p className="text-xs text-glg-text-secondary max-w-sm mx-auto leading-relaxed">
                  Press send in WhatsApp and we&apos;ll reply within 24 hours. If WhatsApp didn&apos;t open,{' '}
                  <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="text-glg-emerald underline">
                    open it here
                  </a>{' '}
                  or{' '}
                  <a href={emailUrl()} className="text-glg-emerald underline">
                    send it by email
                  </a>
                  .
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-mono font-bold text-glg-gold underline hover:text-glg-gold-bright"
                  >
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                {/* Service Dropdown */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-glg-emerald mb-2 font-semibold">
                    What are you interested in? *
                  </label>
                  <select
                    value={offerId}
                    onChange={(e) => setOfferId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-glg-bg/60 border border-glg-line/15 text-xs text-glg-text-primary focus:outline-none focus:border-glg-emerald focus:ring-1 focus:ring-glg-emerald"
                  >
                    {ENQUIRY_OPTIONS.map((o) => (
                      <option key={o.id} value={o.id} className="bg-glg-bg-subtle text-glg-text-primary">
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-glg-text-muted mb-1 font-semibold">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Samuel Boateng"
                      className="w-full px-4 py-3 rounded-xl bg-glg-bg/50 border border-glg-line/15 text-xs text-glg-text-primary placeholder:text-glg-text-muted focus:outline-none focus:border-glg-emerald focus:ring-1 focus:ring-glg-emerald"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-glg-text-muted mb-1 font-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. samuel@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-glg-bg/50 border border-glg-line/15 text-xs text-glg-text-primary placeholder:text-glg-text-muted focus:outline-none focus:border-glg-emerald focus:ring-1 focus:ring-glg-emerald"
                    />
                  </div>
                </div>

                {/* Phone & Tech Stack Preference */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-glg-text-muted mb-1 font-semibold">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +233 59 427 3358"
                      className="w-full px-4 py-3 rounded-xl bg-glg-bg/50 border border-glg-line/15 text-xs text-glg-text-primary placeholder:text-glg-text-muted focus:outline-none focus:border-glg-emerald focus:ring-1 focus:ring-glg-emerald"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-glg-text-muted mb-1 font-semibold">
                      Your Business (Optional)
                    </label>
                    <input
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="e.g. Guesthouse in Tamale"
                      className="w-full px-4 py-3 rounded-xl bg-glg-bg/50 border border-glg-line/15 text-xs text-glg-text-primary placeholder:text-glg-text-muted focus:outline-none focus:border-glg-emerald focus:ring-1 focus:ring-glg-emerald"
                    />
                  </div>
                </div>

                {/* Project Brief */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-glg-text-muted mb-1 font-semibold">
                    What do you need?
                  </label>
                  <textarea
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Tell us what your business does, what you want the website or app to do, and any date you need it by."
                    className="w-full px-4 py-3 rounded-xl bg-glg-bg/50 border border-glg-line/15 text-xs text-glg-text-primary placeholder:text-glg-text-muted focus:outline-none focus:border-glg-emerald focus:ring-1 focus:ring-glg-emerald resize-none"
                  />
                </div>

                {/* Submit Actions */}
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-glg-emerald text-glg-onaccent hover:bg-glg-emerald-accent transition-all shadow-emerald-glow hover:scale-105"
                  >
                    <span>Send on WhatsApp</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={emailUrl()}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-emerald-600 text-glg-text-primary hover:bg-emerald-500 transition-all shadow-md"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send by Email Instead</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Technical Guarantee & Contact */}
          <div className="md:col-span-4 space-y-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-7 border border-glg-emerald/30 space-y-4">
              <div className="text-xs uppercase font-mono tracking-wider text-glg-emerald font-bold">
                Talk to Us Directly
              </div>
              <div className="space-y-3">
                <a
                  href="https://wa.me/233594273358"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-xs text-glg-text-secondary hover:text-glg-text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 text-glg-emerald shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-glg-text-primary font-mono">+233 59 427 3358</div>
                    <div className="text-xs text-glg-text-muted">WhatsApp &amp; Calls</div>
                  </div>
                </a>

                <a
                  href={`mailto:${BRAND_DATA.email}`}
                  className="flex items-start gap-3 text-xs text-glg-text-secondary hover:text-glg-text-primary transition-colors"
                >
                  <Mail className="w-4 h-4 text-glg-gold shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-glg-text-primary font-mono break-all">{BRAND_DATA.email}</div>
                    <div className="text-xs text-glg-text-muted">Email Enquiries</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 sm:p-7 border border-glg-line/10 space-y-3">
              <div className="text-xs uppercase font-mono tracking-wider text-glg-text-primary font-bold">
                What Every Project Includes
              </div>
              <p className="text-xs text-glg-text-muted leading-relaxed">
                A written quote before any payment, a private preview link to try on your phone, two rounds of changes, and 30 days of free fixes after launch.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
