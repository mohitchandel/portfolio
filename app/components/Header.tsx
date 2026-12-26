import Arrow from "./Arrow";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const Header = () => (
  <header className="text-ink">
    <div className="shell absolute inset-x-0 top-5 z-40 flex h-12 items-center justify-end lg:justify-between">
      <a
        href="#top"
        className="display hidden text-[19px] !tracking-[-0.03em] lg:block"
      >
        Mohit Chandel
      </a>
      <a
        href="https://calendly.com/thebytesbuilder/30min"
        target="_blank"
        rel="noreferrer"
        aria-label="Book a call"
        className="btn w-12 bg-ink !px-0 text-white hover:bg-black sm:w-auto sm:!px-5"
      >
        <span className="hidden sm:inline">Book a call</span>
        <Arrow className="hidden sm:block" />
        <svg
          viewBox="0 0 20 20"
          className="h-5 w-5 sm:hidden"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden
        >
          <rect x="3" y="4.5" width="14" height="12.5" rx="2" />
          <path d="M3 8.5h14M7 2.5v4M13 2.5v4" />
        </svg>
      </a>
    </div>

    <nav
      aria-label="Main"
      className="fixed left-5 top-5 z-50 flex h-12 items-center rounded-full bg-white p-1 shadow-[0_4px_14px_rgba(0,0,0,.12)] md:left-10 lg:left-1/2 lg:-translate-x-1/2"
    >
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="flex h-10 items-center rounded-full px-3 text-[14px] font-medium transition-colors duration-200 hover:bg-ink hover:text-white sm:px-4"
        >
          {link.label}
        </a>
      ))}
    </nav>
  </header>
);

export default Header;
