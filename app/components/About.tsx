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
  <section id="about" className="shell scroll-mt-16 py-24 md:py-36">
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20">
      <h2 className="display text-[44px] leading-[0.95] md:text-[88px]">
        What I
        <br />
        work with
      </h2>
      <p className="max-w-[34rem] text-[17px] leading-[1.55] text-white/75">
        Next.js and React on the front end, TypeScript nearly everywhere. I
        still take on Solidity work now and then.
      </p>
    </div>
    <dl className="mt-14 md:mt-20">
      {skills.map((s) => (
        <div
          key={s.group}
          className="grid gap-3 border-t border-white/20 py-7 md:grid-cols-[1fr_2.6fr] md:py-9"
        >
          <dt className="text-[16px] text-white/60 md:pt-2">{s.group}</dt>
          <dd className="text-[24px] font-medium leading-[1.3] tracking-[-0.02em] md:text-[36px]">
            {s.items.join(", ")}
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

export default About;
