"use client";
import { useEffect, useRef } from "react";

const words =
  "I started out writing smart contracts. Now most of what I write is TypeScript, and I work on everything from the database to the pricing page.".split(
    " "
  );

// Words light up in reading order as the paragraph crosses the screen.
// Without JavaScript, or with reduced motion, they are simply white.
const Statement = () => {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const spans = Array.from(el.children) as HTMLElement[];
    const paint = () => {
      const { top, height } = el.getBoundingClientRect();
      const start = innerHeight * 0.85;
      const end = innerHeight * 0.4 - height / 2;
      const lit = ((start - top) / (start - end)) * (words.length + 3);
      spans.forEach((span, i) => {
        const fill = Math.min(1, Math.max(0, (lit - i) / 3));
        span.style.opacity = String(0.35 + fill * 0.65);
      });
    };
    paint();
    addEventListener("scroll", paint, { passive: true });
    addEventListener("resize", paint);
    return () => {
      removeEventListener("scroll", paint);
      removeEventListener("resize", paint);
    };
  }, []);

  return (
    <section className="shell py-32 md:py-48">
      <p
        ref={ref}
        className="mx-auto max-w-[1000px] text-[32px] font-medium leading-[1.2] tracking-[-0.03em] md:text-center md:text-[60px] md:leading-[1.15]"
      >
        {words.map((word, i) => (
          <span key={i}>{word} </span>
        ))}
      </p>
    </section>
  );
};

export default Statement;
