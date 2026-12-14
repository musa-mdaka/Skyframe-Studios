import { ArrowRight, Check } from 'lucide-react';
import { calculateTimeline, SERVICE_LABELS, SERVICES } from '../data/studioData';
import type { ScopeConfig, ServiceCode } from '../types/studio';

interface ServicesAndPricingSectionProps {
  scope: ScopeConfig;
  onChangeScope: (next: ScopeConfig) => void;
  onApplyScopeToContact: (service: ServiceCode, timeline: string, brief: string) => void;
}

export function ServicesAndPricingSection({
  scope,
  onChangeScope,
  onApplyScopeToContact,
}: ServicesAndPricingSectionProps) {
  const estimate = calculateTimeline(scope);

  const handleSelectService = (code: ServiceCode) => {
    const nextScope = { ...scope, serviceCategory: code };
    onChangeScope(nextScope);
    const nextEstimate = calculateTimeline(nextScope);
    onApplyScopeToContact(code, nextEstimate.timelineLabel, nextEstimate.briefSnippet);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Services Grid */}
      <section id="services" className="gsap-reveal py-24 lg:py-28 border-b border-[#111215]/10 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C62828] mb-3">
              Capabilities
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.12] text-[#111215] text-balance">
              Focused engineering and IT solutions
            </h2>
            <p className="text-base text-[#4B5058] mt-3 leading-[1.7]">
              Select any discipline below to pre-load your project brief and
              timeline estimate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => {
              const isSelected = scope.serviceCategory === service.code;
              return (
                <article
                  key={service.code}
                  className={`rounded-xl border p-7 flex flex-col justify-between transition-colors ${
                    isSelected
                      ? 'border-[#C62828] bg-white shadow-sm'
                      : 'border-[#111215]/10 bg-[#F8F9FA] hover:border-[#111215]/25 hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4 text-xs text-[#60646C]">
                      <span className="font-mono font-semibold text-[#C62828] tabular-nums">
                        {service.index}.
                      </span>
                      <span className="font-mono tabular-nums">{service.baseWeeks}</span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-[#111215] mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#4B5058] leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-2 border-t border-[#111215]/10 pt-4 mb-6">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-[#4B5058] flex items-start gap-2.5"
                        >
                          <span className="text-[#C62828] font-bold" aria-hidden="true">
                            ·
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectService(service.code)}
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-lg border border-[#111215]/15 bg-white text-sm font-semibold text-[#111215] hover:border-[#C62828] hover:text-[#C62828] transition-colors cursor-pointer"
                  >
                    <span>Scope this service</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How Pricing Works + Interactive Scope & Timeline Planner */}
      <section id="pricing" className="py-20 lg:py-24 border-b border-[#111215]/10 bg-[#F8F9FA]">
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Two Honest Pricing Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-xl border border-[#C62828] bg-white p-7 flex flex-col justify-between">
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
                  className="inline-flex items-center justify-center w-full px-5 py-3 rounded-lg bg-[#C62828] text-white text-sm font-semibold hover:bg-[#A31C1C] transition-colors"
                >
                  Request an Itemised Quote
                </a>
              </div>

              <div className="rounded-xl border border-[#111215]/12 bg-white p-7 flex flex-col justify-between">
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
                  className="inline-flex items-center justify-center w-full px-5 py-3 rounded-lg border border-[#111215]/20 bg-[#F8F9FA] text-[#111215] text-sm font-semibold hover:border-[#C62828] hover:text-[#C62828] transition-colors"
                >
                  Discuss Support Plan
                </a>
              </div>
            </div>

            {/* Interactive Scope & Timeline Estimator */}
            <div className="lg:col-span-5 rounded-xl border border-[#111215]/12 bg-white p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono font-semibold text-[#C62828] mb-2">
                  Interactive Scope Planner
                </p>
                <h3 className="font-display font-bold text-xl text-[#111215] mb-4">
                  Estimate your build timeline
                </h3>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="planner-service"
                      className="block text-xs font-semibold text-[#4B5058] mb-1.5"
                    >
                      Primary Discipline
                    </label>
                    <select
                      id="planner-service"
                      value={scope.serviceCategory}
                      onChange={(e) =>
                        onChangeScope({
                          ...scope,
                          serviceCategory: e.target.value as ServiceCode,
                        })
                      }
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
                    <span className="block text-xs font-semibold text-[#4B5058] mb-1.5">
                      Project Complexity
                    </span>
                    <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F4F5F7] rounded-lg">
                      {(
                        [
                          { id: 'essential', label: 'Essential' },
                          { id: 'custom', label: 'Custom App' },
                          { id: 'enterprise', label: 'Full System' },
                        ] as const
                      ).map((tier) => (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() =>
                            onChangeScope({ ...scope, complexity: tier.id })
                          }
                          className={`py-2 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            scope.complexity === tier.id
                              ? 'bg-white text-[#111215] shadow-xs'
                              : 'text-[#60646C] hover:text-[#111215]'
                          }`}
                        >
                          {tier.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <label className="flex items-center justify-between gap-3 cursor-pointer text-sm text-[#111215]">
                      <span>Include Auth &amp; Database Integration</span>
                      <input
                        type="checkbox"
                        checked={scope.needsDatabaseOrAuth}
                        onChange={(e) =>
                          onChangeScope({
                            ...scope,
                            needsDatabaseOrAuth: e.target.checked,
                          })
                        }
                        className="w-4 h-4 accent-[#C62828]"
                      />
                    </label>
                    <label className="flex items-center justify-between gap-3 cursor-pointer text-sm text-[#111215]">
                      <span>Include Ongoing Monthly Maintenance</span>
                      <input
                        type="checkbox"
                        checked={scope.maintenanceRequested}
                        onChange={(e) =>
                          onChangeScope({
                            ...scope,
                            maintenanceRequested: e.target.checked,
                          })
                        }
                        className="w-4 h-4 accent-[#C62828]"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#111215]/10">
                <div className="flex items-baseline justify-between gap-4 mb-1">
                  <span className="text-xs font-medium text-[#60646C]">
                    Estimated Build Window
                  </span>
                  <span className="font-display font-bold text-xl text-[#C62828] tabular-nums">
                    {estimate.timelineLabel}
                  </span>
                </div>
                <p className="text-xs text-[#60646C] leading-relaxed mb-4">
                  {estimate.phaseSummary}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onApplyScopeToContact(
                      scope.serviceCategory,
                      estimate.timelineLabel,
                      estimate.briefSnippet
                    );
                    document
                      .getElementById('contact')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#111215] text-white text-sm font-semibold hover:bg-[#C62828] transition-colors cursor-pointer"
                >
                  <span>Apply Scope to Quote Form</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
