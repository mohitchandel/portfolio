import Arrow from "./Arrow";

const Column = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <p className="pb-3 text-[14px] text-ink/70">{title}</p>
    <ul>
      {items.map((item) => (
        <li
          key={item}
          className="border-t border-ink/25 py-3 text-[20px] font-medium tracking-[-0.02em] md:text-[24px]"
        >
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const Experience = () => (
  <section id="experience" className="bg-paper py-24 text-ink md:py-36">
    <div className="shell">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20">
        <h2 className="display text-[44px] leading-[0.95] md:text-[88px]">
          CTO at
          <br />
          TourPublish
        </h2>
        <div className="max-w-[34rem] text-[17px] leading-[1.55]">
          <p>
            Since 2026 I&rsquo;ve led engineering here. I own the architecture
            and decide how the product gets built. Tour operators connect the
            reservation system they already use, and bookings still go through
            the operator&rsquo;s own link.
          </p>
          <a
            href="https://www.tourpublish.com"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 font-medium underline decoration-ink/30 underline-offset-[6px] hover:decoration-ink"
          >
            Visit tourpublish.com <Arrow />
          </a>
        </div>
      </div>

      <div className="mt-16 grid gap-8 md:mt-24 md:grid-cols-[1fr_1.2fr_1fr] md:items-center md:gap-10">
        <Column
          title="Tours come in from"
          items={["Bokun", "Rezdy", "FareHarbor"]}
        />
        <div className="flex min-h-[180px] items-center justify-center rounded-2xl bg-ink p-8 text-center text-white md:min-h-[260px]">
          <p className="display text-[32px] leading-none lg:text-[44px]">
            TourPublish
          </p>
        </div>
        <Column
          title="And get published to"
          items={[
            "Websites",
            "Social media",
            "Messaging apps",
            "AI assistants",
          ]}
        />
      </div>
    </div>
  </section>
);

export default Experience;
