import Link from "next/link";

const NotFound = () => (
  <div className="flex h-[100vh] flex-col items-center justify-center gap-6 px-6 text-center">
    <p className="font-mono text-[13px] uppercase tracking-widest text-[#ff7a45]">
      404
    </p>
    <h1 className="text-[40px] font-semibold text-[#f3efe9] md:text-[64px]">
      This page doesn&apos;t exist.
    </h1>
    <Link
      href="/"
      className="rounded-full bg-[#ff7a45] px-6 py-3 font-semibold text-[#0b0b0d]"
    >
      Back to the homepage
    </Link>
  </div>
);

export default NotFound;
