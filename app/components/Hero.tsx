import Image from "next/image";
import Arrow from "./Arrow";
import { projects } from "../data/projects";
import profile from "../../public/profile.png";

const Hero = () => (
  <section
    id="top"
    className="relative overflow-hidden bg-paper text-ink lg:h-[100svh] lg:max-h-[1080px] lg:min-h-[640px]"
  >
    <div className="shell relative z-10 pt-28 lg:pointer-events-none lg:flex lg:h-full lg:flex-col lg:justify-between lg:pb-14 lg:pt-[19vh] lg:[&_a]:pointer-events-auto">
      <h1 className="display text-[clamp(56px,17vw,120px)] leading-[0.9] lg:text-[clamp(64px,6.9vw,124px)]">
        <span className="line">
          <span>I build it.</span>
        </span>
        <span className="line">
          <span style={{ animationDelay: "110ms" }}>I run it.</span>
        </span>
      </h1>

      <div className="mt-6 flex items-end justify-between lg:mt-0">
        <div className="rise lg:w-[236px] xl:w-[290px]" style={{ animationDelay: "300ms" }}>
          <p className="max-w-[34ch] text-[17px] leading-[1.45] lg:text-[16px]">
            I&rsquo;m CTO at TourPublish. I also build and maintain three live
            products of my own, by myself, from India.
          </p>
          <div className="mt-6 flex gap-2">
            <a href="#work" className="btn bg-ink text-white hover:bg-black lg:px-5 xl:px-6">
              See the work
            </a>
            <a
              href="mailto:thebytesbuilder@gmail.com?subject=Lets%20work%20together!"
              className="btn border border-ink/30 hover:border-ink lg:px-5 xl:px-6"
            >
              Email me
            </a>
          </div>
        </div>

        <div
          className="rise hidden w-[210px] lg:block xl:w-[250px]"
          style={{ animationDelay: "400ms" }}
        >
          <p className="pb-3 text-[14px] text-ink/70">My products, all live</p>
          <ul>
            {projects.map((p) => (
              <li key={p.name} className="border-t border-ink/25">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-12 items-center justify-between text-[16px] font-medium"
                >
                  {p.name}
                  <Arrow className="transition-transform duration-200 group-hover:rotate-45" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>

    <div className="relative mx-auto mt-2 aspect-[3/4] w-full max-w-[560px] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[calc(100%-56px)] lg:w-auto lg:max-w-none lg:-translate-x-1/2">
      <div className="develop h-full" style={{ animationDelay: "100ms" }}>
        <Image
          src={profile}
          alt="Portrait of Mohit Chandel"
          priority
          sizes="(min-width: 1024px) 770px, 100vw"
          className="portrait h-full w-full object-cover grayscale"
        />
      </div>
      <p
        className="rise absolute bottom-[7%] left-1/2 -ml-[120px] w-[240px] rounded-lg border border-white/20 bg-white/10 py-3 text-center text-white backdrop-blur-md"
        style={{ animationDelay: "650ms" }}
      >
        <span className="display block text-[20px] !tracking-[-0.02em]">
          Mohit Chandel
        </span>
        <span className="text-[14px] text-white/75">Full-stack developer</span>
      </p>
    </div>
  </section>
);

export default Hero;
