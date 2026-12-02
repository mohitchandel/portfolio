import SectionHeading from "./SectionHeading";

const bio = [
  "I’m a full-stack developer and the CTO of TourPublish, where I lead engineering. TourPublish takes a tour operator’s listings from the booking system they already use and publishes them to websites, social media and AI assistants in one step.",
  "I also run three products of my own: MarklyKit, LadderOwl and Solo Female Travel Hub. I build and maintain all three myself, so I work on everything from the database to the pricing page.",
  "Most of what I write is TypeScript, with Next.js and React on the front end. I started out writing smart contracts in Solidity and still take on that kind of work now and then.",
  "If you have a product that needs building, or a team that needs someone to lead the engineering, send me an email or book a call.",
];

const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Solidity", "Rust"] },
  {
    group: "Frameworks and tools",
    items: ["Next.js", "React", "Vue.js", "Tailwind CSS", "Framer Motion", "Vercel"],
  },
  {
    group: "Web3",
    items: ["Ethers.js", "viem", "Wagmi", "Hardhat", "Foundry"],
  },
];

const About = () => (
  <section id="about" className="w-full scroll-mt-16 py-24 md:py-32">
    <div className="mx-auto w-[90%] max-w-[1200px]">
      <SectionHeading title="About" />
      <div className="grid gap-16 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-6 text-[18px] leading-[1.6] text-[#f3efe9]/90 md:text-[20px]">
          {bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="flex h-fit flex-col gap-8 rounded-2xl border border-white/10 bg-[#141317] p-6">
          {skills.map((s) => (
            <div key={s.group}>
              <p className="mb-3 text-[13px] text-[#9a968f]">{s.group}</p>
              <div className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 px-2 py-1 text-[14px] text-[#f3efe9]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
