import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedin,
  faTwitter,
  faInstagram,
  faMedium,
} from "@fortawesome/free-brands-svg-icons";

const socials = [
  { href: "https://github.com/mohitchandel", label: "GitHub", icon: faGithub },
  { href: "https://www.linkedin.com/in/themccodes/", label: "LinkedIn", icon: faLinkedin },
  { href: "https://x.com/themccodes", label: "X", icon: faTwitter },
  { href: "https://www.instagram.com/mohitchandel.me", label: "Instagram", icon: faInstagram },
  { href: "https://medium.com/@themccodes", label: "Medium", icon: faMedium },
];

const Contact = () => (
  <section id="contact" className="w-full scroll-mt-16 py-24 md:py-32">
    <div className="mx-auto w-[90%] max-w-[1200px]">
      <div className="rounded-[20px] border border-white/10 bg-[#141317] p-8 md:p-16">
        <h2 className="max-w-[900px] text-[40px] font-medium leading-[1.04] tracking-[-0.02em] text-[#f3efe9] md:text-[72px] md:tracking-[-0.03em]">
          Have a product that needs building?
        </h2>
        <p className="mt-6 max-w-[36rem] text-[18px] leading-[1.6] text-[#9a968f] md:text-[20px]">
          Send me an email or book a 30 minute call.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="mailto:thebytesbuilder@gmail.com?subject=Lets%20work%20together!"
            className="flex h-12 items-center rounded-lg bg-[#ff7a45] px-5 text-[15px] font-medium text-[#0b0b0d] transition-colors duration-150 hover:bg-[#ff8d5e]"
          >
            thebytesbuilder@gmail.com
          </Link>
          <Link
            href="https://calendly.com/thebytesbuilder/30min"
            target="_blank"
            className="flex h-12 items-center rounded-lg border border-white/10 bg-[#1c1b20] px-5 text-[15px] font-medium text-[#f3efe9] transition-colors duration-150 hover:border-white/25"
          >
            Book a call
          </Link>
        </div>
        <div className="mt-16 flex gap-6 border-t border-white/10 pt-8">
          {socials.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              target="_blank"
              aria-label={s.label}
              className="text-[#9a968f] transition-colors duration-150 hover:text-[#f3efe9]"
            >
              <FontAwesomeIcon icon={s.icon} className="h-5 w-5" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
