import Link from "next/link";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const Header = () => (
  <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0b0b0d]/80 backdrop-blur-md">
    <div className="mx-auto flex h-16 w-[90%] max-w-[1200px] items-center justify-between">
      <a
        href="#top"
        className="flex items-center gap-2 font-mono text-[14px] text-[#f3efe9]"
      >
        <span className="h-2 w-2 rounded-full bg-[#ff7a45]" />
        mohit.chandel
      </a>

      <nav className="flex items-center gap-4 md:gap-6">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hidden text-[14px] text-[#9a968f] transition-colors duration-150 hover:text-[#f3efe9] md:block"
          >
            {link.label}
          </a>
        ))}
        <Link
          href="https://calendly.com/thebytesbuilder/30min"
          target="_blank"
          className="flex h-9 items-center rounded-lg bg-[#f3efe9] px-4 text-[14px] font-medium text-[#0b0b0d] transition-colors duration-150 hover:bg-white"
        >
          Book a call
        </Link>
      </nav>
    </div>
  </header>
);

export default Header;
