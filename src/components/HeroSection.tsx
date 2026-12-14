import gsap from 'gsap';
import { useEffect, useRef } from 'react';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-entrance', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative bg-white border-b border-[#111215]/10 overflow-hidden min-h-[calc(100vh-4rem)] flex flex-col justify-between"
    >
      {/* Floating Background Keyframe Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-[42%] left-1/2 animate-skyframe-float z-0 whitespace-nowrap"
      >
        <span className="font-display font-extrabold uppercase tracking-[0.18em] text-[clamp(2.5rem,9vw,8.5rem)] text-[#111215]/[0.038]">
          SKYFRAME STUDIO
        </span>
      </div>

      {/* Top Hero Strip: Generous Whitespace + Pulsing Red Availability Indicator */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-10 pt-8 sm:pt-10 flex items-center justify-end">
        <div className="hero-entrance inline-flex items-center gap-3.5 px-5 py-2.5 rounded-full border border-[#111215]/10 bg-[#F8F9FA] shadow-[0_6px_24px_rgba(17,18,21,0.04)]">
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full bg-[#C62828] animate-red-dot-pulse shrink-0"
          />
          <div className="text-[11px] leading-tight uppercase tracking-[0.12em]">
            <div className="font-semibold text-[#111215]">Available for Work</div>
            <div className="text-[#60646C] mt-0.5">South Africa, Est ’26</div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Split Matching Screenshot Architecture */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-10 pb-10 sm:pb-14 pt-20 sm:pt-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 lg:gap-12">
          {/* Bottom-Left Editorial Copy & Actions */}
          <div className="max-w-lg">
            <div className="hero-entrance mb-6 rounded-md border border-[#C62828]/20 bg-[#C62828]/[0.045] px-4 py-3">
              <p className="font-display font-semibold text-[11px] sm:text-xs uppercase tracking-[0.18em] leading-[1.6] text-[#C62828]">
                Driven by quality. Chosen by those who know the difference.
              </p>
            </div>

            <p className="hero-entrance text-base sm:text-[17px] text-[#4B5058] leading-[1.72] tracking-[-0.005em] mb-8">
              High-end digital solutions, custom web and application development,
              UI/UX strategy, database integration, and reliable IT support
              crafted with precision.
            </p>

            <div className="hero-entrance flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-md bg-[#C62828] text-white text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#A31C1C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C62828]"
              >
                Start Your Project
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-md border border-[#111215]/15 bg-[#F8F9FA] text-[#111215] text-xs font-bold uppercase tracking-[0.1em] hover:border-[#C62828] hover:text-[#C62828] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C62828]"
              >
                Our Services
              </a>
            </div>
          </div>

          {/* Bottom-Right Massive Gradient SKYFRAME Wordmark */}
          <div className="hero-entrance lg:text-right select-none">
            <h1 className="font-display font-extrabold uppercase tracking-[-0.045em] leading-[0.82] text-[clamp(3.75rem,10.5vw,9.75rem)] bg-gradient-to-b from-[#111215] via-[#111215]/75 to-[#111215]/15 bg-clip-text text-transparent">
              SKYFRAME
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
