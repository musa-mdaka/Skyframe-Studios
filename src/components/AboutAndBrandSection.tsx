import { TECH_STACK } from '../data/studioData';

const STUDIO_PILLARS = [
  {
    number: '01',
    title: 'Architectural Whitespace & Clarity',
    detail: 'Minimalist editorial interfaces designed for comprehension and speed, never decorative clutter.',
  },
  {
    number: '02',
    title: 'Full-Stack Web & Database Systems',
    detail: 'TypeScript, React, Firebase, and relational MySQL engineering built cleanly from schema to UI.',
  },
  {
    number: '03',
    title: 'Hands-On IT & Network Reliability',
    detail: 'Practical hardware upgrades, OS tuning, and small-office networking alongside digital delivery.',
  },
  {
    number: '04',
    title: 'Transparent Scoping & Direct Access',
    detail: 'You speak directly with Musa Mdaka from discovery call to launch walkthrough—no hand-offs.',
  },
];

export function AboutAndBrandSection() {
  return (
    <>
      <section id="about" className="gsap-reveal py-24 lg:py-28 border-b border-[#111215]/10 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Editorial Bio */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C62828] mb-3">
                About the Studio
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.12] text-[#111215] text-balance mb-5">
                Architectural simplicity, uncompromised execution.
              </h2>
              <p className="text-base text-[#4B5058] leading-[1.72] tracking-[-0.004em]">
                Hi, I&apos;m Musa Mdaka, founder and creative director of Skyframe
                Studios. Established in Mpumalanga, South Africa in 2026, Skyframe
                merges crisp editorial design with dependable software engineering
                and IT support. Whether launching a company site, integrating cloud
                databases, or stabilizing office hardware, every build is crafted
                personally.
              </p>
            </div>

            {/* Core Studio Pillars */}
            <div className="lg:col-span-6 rounded-xl border border-[#111215]/12 bg-[#F8F9FA] p-6 sm:p-8">
              <h3 className="font-display font-bold text-lg text-[#111215] mb-2">
                Core Studio Pillars
              </h3>
              <div className="divide-y divide-[#111215]/10">
                {STUDIO_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="py-4 flex items-start gap-4 last:pb-0">
                    <span className="font-mono text-xs font-medium text-[#C62828] pt-1 tabular-nums">
                      {pillar.number}.
                    </span>
                    <div>
                      <h4 className="font-display font-semibold text-base text-[#111215]">
                        {pillar.title}
                      </h4>
                      <p className="text-sm text-[#60646C] mt-0.5 leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Tech Marquee Divider */}
      <div
        aria-label="Core studio technologies"
        className="overflow-hidden py-5 bg-[#F8F9FA] border-b border-[#111215]/10"
      >
        <div className="flex w-max animate-skyframe-marquee">
          {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="inline-flex items-center gap-6 mx-6 font-display font-semibold text-sm uppercase tracking-[0.14em] text-[#4B5058] whitespace-nowrap"
            >
              <span>{tech}</span>
              <span className="text-[#C62828]" aria-hidden="true">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
