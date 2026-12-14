export function Footer() {
  return (
    <footer className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display font-bold text-base text-[#111215]">
            Skyframe <span className="text-[#C62828]">Studios</span>
          </p>
          <p className="text-xs text-[#60646C] mt-1">
            &copy; 2026 Skyframe Studios · Driven by quality, chosen by those who
            know the difference. Mpumalanga, South Africa.
          </p>
        </div>

        <nav
          aria-label="Footer Links"
          className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#4B5058]"
        >
          <a
            href="https://www.linkedin.com/in/musa-mdaka-584961339?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C62828] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/musa-mdaka"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C62828] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.instagram.com/musa.mdaka?stkn=MXFmZzQycGcxeTV1Zg=="
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C62828] transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://musa-mdaka-portfolio.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C62828] transition-colors"
          >
            Personal Portfolio
          </a>
          <a
            href="https://wa.me/27637139876"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C62828] transition-colors"
          >
            WhatsApp
          </a>
        </nav>
      </div>
    </footer>
  );
}
