import { ExternalLink, Send } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { SERVICE_LABELS } from '../data/studioData';
import { BLUEPRINT_LIMITS, type ServiceCode } from '../types/studio';

interface ContactSectionProps {
  prefillService: ServiceCode;
  prefillTimeline: string;
  prefillMaintenance: boolean;
  prefillBrief: string;
}

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mzeggnnp';

export function ContactSection({
  prefillService,
  prefillTimeline,
  prefillMaintenance,
  prefillBrief,
}: ContactSectionProps) {
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [serviceCategory, setServiceCategory] = useState<ServiceCode>(prefillService);
  const [timelineEstimate, setTimelineEstimate] = useState(prefillTimeline);
  const [maintenanceRequested, setMaintenanceRequested] = useState(prefillMaintenance);
  const [message, setMessage] = useState('');
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    setServiceCategory(prefillService);
  }, [prefillService]);

  useEffect(() => {
    if (prefillTimeline) setTimelineEstimate(prefillTimeline);
  }, [prefillTimeline]);

  useEffect(() => {
    setMaintenanceRequested(prefillMaintenance);
  }, [prefillMaintenance]);

  useEffect(() => {
    if (!prefillBrief) return;
    setMessage((prev) => {
      if (!prev.trim()) return `${prefillBrief}\n\nProject goals: `;
      if (prev.includes('Scope:') || prev.includes('Service:')) {
        return prev.replace(/^(Scope|Service):[^\n]*/m, prefillBrief);
      }
      return `${prefillBrief}\n\n${prev}`;
    });
  }, [prefillBrief]);

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);

    const trimmedName = clientName.trim();
    const trimmedEmail = clientEmail.trim();
    const trimmedMessage = message.trim();
    const trimmedTimeline = (timelineEstimate || '2–3 weeks')
      .trim()
      .slice(0, BLUEPRINT_LIMITS.TIMELINE_MAX);

    if (
      trimmedName.length < BLUEPRINT_LIMITS.NAME_MIN ||
      trimmedName.length > BLUEPRINT_LIMITS.NAME_MAX
    ) {
      setFormFeedback({
        type: 'error',
        text: `Please enter your name (${BLUEPRINT_LIMITS.NAME_MIN}–${BLUEPRINT_LIMITS.NAME_MAX} characters).`,
      });
      return;
    }

    if (
      trimmedEmail.length < BLUEPRINT_LIMITS.EMAIL_MIN ||
      trimmedEmail.length > BLUEPRINT_LIMITS.EMAIL_MAX ||
      !BLUEPRINT_LIMITS.EMAIL_REGEX.test(trimmedEmail)
    ) {
      setFormFeedback({
        type: 'error',
        text: 'Please provide a valid email address.',
      });
      return;
    }

    if (
      trimmedMessage.length < BLUEPRINT_LIMITS.MESSAGE_MIN ||
      trimmedMessage.length > BLUEPRINT_LIMITS.MESSAGE_MAX
    ) {
      setFormFeedback({
        type: 'error',
        text: `Please share a brief project description (${BLUEPRINT_LIMITS.MESSAGE_MIN}–${BLUEPRINT_LIMITS.MESSAGE_MAX} characters).`,
      });
      return;
    }

    setFormSubmitting(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          service: SERVICE_LABELS[serviceCategory],
          timelineEstimate: trimmedTimeline,
          maintenanceRequested: maintenanceRequested ? 'Yes' : 'No',
          message: trimmedMessage,
        }),
      });
      if (!res.ok) {
        throw new Error(
          'Could not send enquiry right now. Please try WhatsApp or email directly.'
        );
      }
      setMessage('');
      setFormFeedback({
        type: 'success',
        text: 'Quote request sent. Musa replies within 24 hours.',
      });
    } catch (error) {
      setFormFeedback({
        type: 'error',
        text:
          error instanceof Error
            ? error.message
            : 'Submission failed. Please email musamdpu@gmail.com directly.',
      });
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="gsap-reveal py-24 lg:py-28 border-b border-[#111215]/10 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C62828] mb-3">
            Get in Touch
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.12] text-[#111215] text-balance">
            Start your project
          </h2>
        </div>

        <div className="rounded-xl border border-[#111215]/12 bg-[#F8F9FA] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Contact Info */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60646C] mb-1">
                  Email
                </h3>
                <a
                  href="mailto:musamdpu@gmail.com"
                  className="font-display font-semibold text-lg text-[#111215] hover:text-[#C62828] transition-colors"
                >
                  musamdpu@gmail.com
                </a>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60646C] mb-1">
                  Call / WhatsApp
                </h3>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="tel:0637139876"
                    className="font-display font-semibold text-lg text-[#111215] hover:text-[#C62828] transition-colors tabular-nums"
                  >
                    063 713 9876
                  </a>
                  <a
                    href="https://wa.me/27637139876"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] hover:underline"
                  >
                    <span>Open WhatsApp Chat</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60646C] mb-1">
                  Location
                </h3>
                <p className="font-display font-semibold text-lg text-[#111215]">
                  Mpumalanga, South Africa
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60646C] mb-1">
                  Studio Hours
                </h3>
                <p className="text-sm text-[#4B5058] tabular-nums">
                  Mon – Fri: 08:00 – 17:00 SAST
                  <br />
                  Sat: 09:00 – 13:00 SAST
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-[#111215]/10">
              <p className="text-xs text-[#60646C] leading-relaxed">
                POPIA Notice: Your details are used strictly to scope and reply
                to your enquiry and are never sold or shared with third
                parties.
              </p>
            </div>
          </div>

          {/* Right Quote Form */}
          <form
            onSubmit={handleQuoteSubmit}
            className="lg:col-span-7 bg-white rounded-xl border border-[#111215]/10 p-6 sm:p-8 space-y-5"
          >
            <div className="pb-4 border-b border-[#111215]/10">
              <h3 className="font-display font-bold text-lg text-[#111215]">
                Project Quote Brief
              </h3>
              <p className="text-xs text-[#60646C] mt-0.5">
                Share your requirements and receive an itemised quote within 24 hours.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="quote-name"
                  className="block text-xs font-semibold text-[#4B5058] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  maxLength={BLUEPRINT_LIMITS.NAME_MAX}
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Thabo Nkosi"
                  className="w-full rounded-lg border border-[#111215]/20 bg-white px-3.5 py-2.5 text-sm text-[#111215] focus:outline-none focus:border-[#C62828]"
                />
              </div>
              <div>
                <label
                  htmlFor="quote-email"
                  className="block text-xs font-semibold text-[#4B5058] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="quote-email"
                  type="email"
                  required
                  maxLength={BLUEPRINT_LIMITS.EMAIL_MAX}
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="you@company.co.za"
                  className="w-full rounded-lg border border-[#111215]/20 bg-white px-3.5 py-2.5 text-sm text-[#111215] focus:outline-none focus:border-[#C62828]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="quote-service"
                  className="block text-xs font-semibold text-[#4B5058] mb-1.5"
                >
                  Service Needed
                </label>
                <select
                  id="quote-service"
                  value={serviceCategory}
                  onChange={(e) => setServiceCategory(e.target.value as ServiceCode)}
                  className="w-full rounded-lg border border-[#111215]/20 bg-white px-3.5 py-2.5 text-sm text-[#111215] focus:outline-none focus:border-[#C62828]"
                >
                  {(Object.keys(SERVICE_LABELS) as ServiceCode[]).map((code) => (
                    <option key={code} value={code}>
                      {SERVICE_LABELS[code]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="quote-timeline"
                  className="block text-xs font-semibold text-[#4B5058] mb-1.5"
                >
                  Target Timeline
                </label>
                <input
                  id="quote-timeline"
                  type="text"
                  maxLength={BLUEPRINT_LIMITS.TIMELINE_MAX}
                  value={timelineEstimate}
                  onChange={(e) => setTimelineEstimate(e.target.value)}
                  placeholder="e.g. 2–3 weeks"
                  className="w-full rounded-lg border border-[#111215]/20 bg-white px-3.5 py-2.5 text-sm text-[#111215] focus:outline-none focus:border-[#C62828]"
                />
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-sm text-[#4B5058] cursor-pointer">
              <input
                type="checkbox"
                checked={maintenanceRequested}
                onChange={(e) => setMaintenanceRequested(e.target.checked)}
                className="w-4 h-4 accent-[#C62828]"
              />
              <span>Include monthly maintenance &amp; hosting option in quote</span>
            </label>

            <div>
              <label
                htmlFor="quote-message"
                className="block text-xs font-semibold text-[#4B5058] mb-1.5"
              >
                Project Details
              </label>
              <textarea
                id="quote-message"
                rows={4}
                required
                maxLength={BLUEPRINT_LIMITS.MESSAGE_MAX}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your goals, key pages/features, or IT support requirements..."
                className="w-full rounded-lg border border-[#111215]/20 bg-white px-3.5 py-2.5 text-sm text-[#111215] focus:outline-none focus:border-[#C62828]"
              />
            </div>

            {formFeedback && (
              <div
                role="status"
                className={`rounded-lg px-4 py-3 text-sm border ${
                  formFeedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-red-50 border-red-200 text-red-900'
                }`}
              >
                {formFeedback.text}
              </div>
            )}

            <button
              type="submit"
              disabled={formSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#C62828] text-white text-sm font-semibold hover:bg-[#A31C1C] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{formSubmitting ? 'Sending Request...' : 'Request a Free Quote'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
