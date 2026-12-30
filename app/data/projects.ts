import { StaticImageData } from "next/image";
import marklykit from "../../public/projects/marklykit.jpg";
import ladderowl from "../../public/projects/ladderowl.jpg";
import solo from "../../public/projects/solo.jpg";
import floatsites from "../../public/projects/floatsites.jpg";

export type Project = {
  name: string;
  url: string;
  description: string;
  tags: string[];
  image: StaticImageData;
};

export const projects: Project[] = [
  {
    name: "MarklyKit",
    url: "https://marklykit.com",
    description:
      "A browser extension for Chrome, Edge and Brave that lets you highlight and annotate any web page. Your highlights are still there when you come back to the page. The free version keeps everything on your device. Pro adds cloud sync, sticky notes, PDF export with source links, and an MCP server so Claude or ChatGPT can read your notes.",
    tags: ["Browser extension", "Next.js", "MCP"],
    image: marklykit,
  },
  {
    name: "LadderOwl",
    url: "https://ladderowl.com",
    description:
      "Finds companies that registered recently in the US, Norway, Finland, Denmark and Belgium and published an email address, then drafts a short first email in your own voice. You send every email yourself.",
    tags: ["Next.js", "AI", "Lead generation"],
    image: ladderowl,
  },
  {
    name: "Solo Female Travel Hub",
    url: "https://solofemaletravelhub.com",
    description:
      "Guided tours picked for women who travel alone. Each listing shows the price per person, real reviews and the cancellation terms before you book, along with a Solo score from 0 to 100. Bookings run on TourPublish.",
    tags: ["Next.js", "TourPublish"],
    image: solo,
  },
  {
    name: "FloatSites",
    url: "https://floatsites.app",
    description:
      "3D website templates made with Blender. Pick one, paste its prompt into an AI coding tool like Claude or Cursor, and it builds the page. Then swap in your own product through Blender MCP. New templates are added every week.",
    tags: ["3D templates", "Blender", "AI prompts"],
    image: floatsites,
  },
];
