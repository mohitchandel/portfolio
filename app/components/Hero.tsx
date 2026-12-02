import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import profile from "../../public/profile.png";

const Hero = () => (
  <section
    id="top"
    className="flex w-full items-center pt-32 pb-24 lg:min-h-screen lg:pt-16 lg:pb-0"
  >
    <div className="mx-auto grid w-[90%] max-w-[1200px] items-center gap-16 lg:grid-cols-[1fr_360px]">
      <div>
        <Reveal>
          <p className="mb-6 text-[15px] text-[#9a968f]">Mohit Chandel</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="text-[40px] font-medium leading-[1.04] tracking-[-0.02em] text-[#f3efe9] sm:text-[56px] lg:text-[72px] lg:tracking-[-0.03em]">
            I lead engineering at TourPublish and build three products of my
            own.
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 max-w-[36rem] text-[18px] leading-[1.6] text-[#9a968f] md:text-[20px]">
            MarklyKit, LadderOwl and Solo Female Travel Hub are all live, and I
            build and maintain each of them myself. I work from India with
            teams anywhere.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-3">
          <a
            href="#work"
            className="flex h-12 items-center rounded-lg bg-[#ff7a45] px-5 text-[15px] font-medium text-[#0b0b0d] transition-colors duration-150 hover:bg-[#ff8d5e]"
          >
            See the products
          </a>
          <Link
            href="mailto:thebytesbuilder@gmail.com?subject=Lets%20work%20together!"
            className="flex h-12 items-center rounded-lg border border-white/10 bg-[#141317] px-5 text-[15px] font-medium text-[#f3efe9] transition-colors duration-150 hover:border-white/25"
          >
            Email me
          </Link>
        </Reveal>
      </div>

      <Reveal delay={0.2} className="hidden lg:block">
        <figure className="rounded-[20px] border border-white/10 bg-[#141317] p-3">
          <Image
            src={profile}
            alt="Mohit Chandel"
            priority
            className="aspect-[3/4] w-full rounded-[8px] object-cover"
          />
          <figcaption className="px-1 pt-3 text-[13px] text-[#9a968f]">
            Based in India
          </figcaption>
        </figure>
      </Reveal>
    </div>
  </section>
);

export default Hero;
