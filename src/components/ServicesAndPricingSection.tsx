import { Check } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import type { ServiceCode } from '../types/studio';

interface ServicesAndPricingSectionProps {
  selectedService: ServiceCode;
  onSelectService: (service: ServiceCode, timeline: string, brief: string) => void;
  onSelectPricingPlan: (maintenance: boolean) => void;
}

export function ServicesAndPricingSection({
  selectedService,
  onSelectService,
  onSelectPricingPlan,
}: ServicesAndPricingSectionProps) {
  const handleSelectCapability = (
    code: ServiceCode,
    title: string,
    baseWeeks: string
  ) => {
    onSelectService(code, baseWeeks, `Service: ${title}`);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Services Grid */}
      <section
        id="services"
        className="gsap-reveal py-24 lg:py-28 border-b border-[#111215]/10 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C62828] mb-3">
              Capabilities
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.12] text-[#111215] text-balance">
              Focused engineering and IT solutions
            </h2>
            <p className="text-base text-[#4B5058] mt-3 leading-[1.7]">
              Select any discipline below to pre-load your project brief in the
              enquiry form.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {SERVICES.map((service) => {
              const isSelected = selectedService === service.code;
              return (
                <article
                  key={service.code}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${service.title} to pre-load enquiry`}
                  onClick={() =>
                    handleSelectCapability(
                      service.code,
                      service.title,
                      service.baseWeeks
                    )
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectCapability(
                        service.code,
                        service.title,
                        service.baseWeeks
                      );
                    }
                  }}
                  className={`rounded-none border px-6 py-6 lg:px-8 lg:py-7 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828] ${
                    isSelected
                      ? 'border-[#C62828] bg-white'
                      : 'border-[#111215]/12 bg-[#F8F9FA] hover:border-[#111215]/30 hover:bg-white'
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
                    <div className="lg:col-span-4">
                      <div className="flex items-center gap-2 text-xs text-[#60646C]">
                        <span className="font-mono font-semibold text-[#C62828] tabular-nums">
                          {service.index}.
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {service.baseWeeks}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-xl text-[#111215] mt-2">
                        {service.title}
                      </h3>
                    </div>

                    <p className="lg:col-span-4 text-sm text-[#4B5058] leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-[#4B5058] flex items-start gap-2.5"
                        >
                          <span
                            className="text-[#C62828] font-bold"
                            aria-hidden="true"
                          >
                            ·
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How Pricing Works */}
      <section
        id="pricing"
        className="py-20 lg:py-24 border-b border-[#111215]/10 bg-[#F8F9FA]"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C62828] mb-3">
              Investment &amp; Value
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#111215] text-balance">
              How pricing works
            </h2>
            <p className="text-base text-[#4B5058] mt-3 leading-relaxed">
              Every project is different, so Skyframe does not lock clients into
              rigid packages. After scoping your goals and technical requirements,
              you receive a clear, itemised quote split into two transparent parts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            <div className="rounded-xl border border-[#C62828] bg-white p-7 lg:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono font-semibold text-[#C62828] mb-2">
                  01 · Once-off build
                </p>
                <h3 className="font-display font-bold text-2xl text-[#111215] mb-2">
                  Project Fee
                </h3>
                <p className="text-sm text-[#4B5058] leading-relaxed mb-6">
                  Scoped and itemised per project so you see exactly what goes
                  into design, engineering, and launch.
                </p>
                <ul className="space-y-3 border-t border-[#111215]/10 pt-5 mb-6">
                  {[
                    'Discovery, requirements & scoping',
                    'UI/UX design & prototyping',
                    'Development, forms & database wiring',
                    'Performance, security & launch QA',
                    'Full handover & founder walkthrough',
                  ].map((item) => (
                    <li
                      key={item}
                      className="text-sm text-[#4B5058] flex items-start gap-2.5"
                    >
                      <Check
                        className="w-4 h-4 text-[#C62828] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={() => onSelectPricingPlan(false)}
                className="inline-flex items-center justify-center w-full px-5 py-3 rounded-lg bg-[#C62828] text-white text-sm font-semibold hover:bg-[#A31C1C] transition-colors whitespace-nowrap"
              >
                Request an Itemised Quote
              </a>
            </div>

            <div className="rounded-xl border border-[#111215]/12 bg-white p-7 lg:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono font-semibold text-[#60646C] mb-2">
                  02 · Optional ongoing care
                </p>
                <h3 className="font-display font-bold text-2xl text-[#111215] mb-2">
                  Monthly Maintenance
                </h3>
                <p className="text-sm text-[#4B5058] leading-relaxed mb-6">
                  An optional retainer agreed once your project is scoped,
                  keeping your site fast, updated, and supported after launch.
                </p>
                <ul className="space-y-3 border-t border-[#111215]/10 pt-5 mb-6">
                  {[
                    'Hosting & uptime monitoring',
                    'Security & dependency updates',
                    'Content and small layout edits',
                    'Direct WhatsApp & email support',
                  ].map((item) => (
                    <li
                      key={item}
                      className="text-sm text-[#4B5058] flex items-start gap-2.5"
                    >
                      <Check
                        className="w-4 h-4 text-[#111215] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={() => onSelectPricingPlan(true)}
                className="inline-flex items-center justify-center w-full px-5 py-3 rounded-lg border border-[#111215]/20 bg-[#F8F9FA] text-[#111215] text-sm font-semibold hover:border-[#C62828] hover:text-[#C62828] transition-colors whitespace-nowrap"
              >
                Discuss Support Plan
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
