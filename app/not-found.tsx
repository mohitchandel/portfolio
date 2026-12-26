import Link from "next/link";

const NotFound = () => (
  <div className="flex h-[100vh] flex-col items-center justify-center gap-6 px-6 text-center">
    <p className="text-[15px] text-white/60">
      404
    </p>
    <h1 className="display text-[40px] leading-none md:text-[64px]">
      This page doesn&apos;t exist.
    </h1>
    <Link
      href="/"
      className="btn bg-white text-ink"
    >
      Back to the homepage
    </Link>
  </div>
);

export default NotFound;
