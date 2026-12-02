import Link from "next/link";
import SectionHeading from "./SectionHeading";

const roles = [
  {
    period: "2026 to now",
    title: "CTO",
    company: "TourPublish",
    url: "https://www.tourpublish.com",
    current: true,
    description:
      "I lead engineering at TourPublish. Tour operators connect the reservation system they already use, such as Bokun, Rezdy or FareHarbor, and TourPublish publishes their tours to websites, social media, messaging apps and AI assistants. Bookings still go through the operator's own link. I own the architecture and decide how the product gets built.",
  },
  {
    period: "Ongoing",
    title: "Founder",
    company: "Independent products",
    url: "",
    current: false,
    description:
      "I build and run MarklyKit, LadderOwl and Solo Female Travel Hub on my own, from the database to the pricing page.",
  },
];

const Experience = () => (
  <section
    id="experience"
    className="w-full scroll-mt-16 bg-[#111013] py-24 md:py-32"
  >
    <div className="mx-auto w-[90%] max-w-[1200px]">
      <SectionHeading title="Experience" />
      <ol className="border-l border-white/10 pl-8 md:pl-12">
        {roles.map((role) => (
          <li key={role.company} className="relative pb-16 last:pb-0">
            {/* -38/-54px centres the 12px dot on the 1px rule */}
            <span
              className={`absolute -left-[38px] top-1 h-3 w-3 rounded-full ring-4 ring-[#111013] md:-left-[54px] ${
                role.current ? "bg-[#ff7a45]" : "bg-[#55524d]"
              }`}
            />
            <p className="font-mono text-[13px] text-[#9a968f]">{role.period}</p>
            <h3 className="mt-3 text-[28px] font-medium text-[#f3efe9] md:text-[32px]">
              {role.title}
              <span className="text-[#9a968f]"> at </span>
              {role.url ? (
                <Link
                  href={role.url}
                  target="_blank"
                  className="underline decoration-white/25 decoration-1 underline-offset-[6px] transition-colors duration-150 hover:decoration-[#f3efe9]"
                >
                  {role.company}
                </Link>
              ) : (
                role.company
              )}
            </h3>
            <p className="mt-4 max-w-[760px] text-[17px] leading-[1.6] text-[#9a968f] md:text-[18px]">
              {role.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
