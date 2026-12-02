import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { projects, Project } from "../data/projects";

const ProjectCard = ({
  project,
  featured,
}: {
  project: Project;
  featured: boolean;
}) => (
  <Link
    href={project.url}
    target="_blank"
    aria-label={`Visit ${project.name}`}
    className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141317] transition-colors duration-150 hover:border-white/25 ${
      featured ? "md:flex-row" : ""
    }`}
  >
    <div
      className={`relative aspect-[16/10] overflow-hidden border-b border-white/10 ${
        featured ? "md:aspect-auto md:w-3/5 md:border-b-0 md:border-r" : ""
      }`}
    >
      <Image
        src={project.image}
        alt={`${project.name} preview`}
        fill
        sizes={featured ? "(min-width: 768px) 720px, 100vw" : "(min-width: 768px) 600px, 100vw"}
        className="object-cover object-left-top"
      />
    </div>

    <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-[24px] font-medium leading-tight text-[#f3efe9] md:text-[28px]">
          {project.name}
        </h3>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-[16px] text-[#9a968f] transition-colors duration-150 group-hover:border-[#ff7a45] group-hover:text-[#ff7a45]">
          ↗
        </span>
      </div>
      <p className="text-[16px] leading-[1.6] text-[#9a968f]">
        {project.description}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-white/5 px-2 py-1 font-mono text-[12px] text-[#c9c4bc]"
          >
            {tag}
          </span>
        ))}
        <span className="ml-auto flex items-center gap-2 font-mono text-[12px] text-[#9a968f]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4cc38a]" aria-hidden />
          {project.url.replace("https://", "")}
        </span>
      </div>
    </div>
  </Link>
);

const Work = () => (
  <section id="work" className="w-full scroll-mt-16 py-24 md:py-32">
    <div className="mx-auto w-[90%] max-w-[1200px]">
      <SectionHeading title="Products I build and run" />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <div
            key={project.name}
            className={i === 0 ? "md:col-span-2 md:min-h-[460px]" : ""}
          >
            <ProjectCard project={project} featured={i === 0} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Work;
