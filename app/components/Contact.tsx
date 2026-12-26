import Arrow from "./Arrow";

const socials = [
  { href: "https://github.com/mohitchandel", label: "GitHub" },
  { href: "https://www.linkedin.com/in/themccodes/", label: "LinkedIn" },
  { href: "https://x.com/themccodes", label: "X" },
  { href: "https://www.instagram.com/mohitchandel.me", label: "Instagram" },
  { href: "https://medium.com/@themccodes", label: "Medium" },
];

const Contact = () => (
  <section id="contact" className="bg-paper py-24 text-ink md:py-36">
    <div className="shell">
      <h2 className="display text-[clamp(44px,9.2vw,140px)] leading-[0.92]">
        Have a product that needs building?
      </h2>
      <div className="mt-12 flex flex-col gap-10 md:mt-20 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="max-w-[30rem] text-[17px] leading-[1.55]">
            Or a team that needs someone to lead the engineering? Send me an
            email or book a 30 minute call.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href="mailto:thebytesbuilder@gmail.com?subject=Lets%20work%20together!"
              className="btn bg-ink text-white hover:bg-black"
            >
              thebytesbuilder@gmail.com
            </a>
            <a
              href="https://calendly.com/thebytesbuilder/30min"
              target="_blank"
              rel="noreferrer"
              className="btn border border-ink/30 hover:border-ink"
            >
              Book a call <Arrow />
            </a>
          </div>
        </div>
        <ul className="-mx-2 flex flex-wrap">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 items-center px-2 text-[16px] font-medium underline decoration-transparent underline-offset-[6px] transition-colors hover:decoration-ink md:px-3"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Contact;
