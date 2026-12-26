import Image from "next/image";
import Arrow from "./Arrow";
import { projects } from "../data/projects";

const Work = () => (
  <section id="work" className="shell scroll-mt-24 pb-24 md:pb-40">
    <h2 className="display mb-10 text-[44px] leading-[0.95] md:mb-14 md:text-[88px]">
      Three products,
      <br />
      one developer
    </h2>
    <div className="flex flex-col gap-5">
      {projects.map((project, i) => (
        <article
          key={project.name}
          // Cards pile up while scrolling, only where a whole card fits on screen.
          className="flex flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#121212] lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)] lg:[@media(min-height:720px)]:sticky"
          style={{ top: 88 + i * 16 }}
        >
          <div className="order-1 flex flex-col p-6 lg:order-none md:p-9">
            <h3 className="display text-[32px] leading-none md:text-[40px]">
              {project.name}
            </h3>
            <p className="mt-5 text-[16px] leading-[1.55] text-white/75">
              {project.description}
            </p>
            <p className="mb-8 mt-5 text-[14px] text-white/60">
              {project.tags.join(", ")}
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="btn mt-auto self-start bg-white text-ink"
            >
              Visit {project.url.replace("https://", "")}
              <Arrow />
            </a>
          </div>
          <Image
            src={project.image}
            alt={`${project.name} homepage`}
            sizes="(min-width: 1024px) 850px, 100vw"
            className="aspect-[16/10] w-full lg:h-full object-cover object-top"
          />
        </article>
      ))}
    </div>
  </section>
);

export default Work;
