import { reviewDetails } from "../data/reviews";

const Testimonials = () => (
  <section className="shell pb-24 md:pb-36">
    <div className="rounded-2xl border border-white/20 p-6 md:p-12">
      <h2 className="sr-only">From people I&rsquo;ve worked with</h2>
      <div className="grid gap-x-12 md:grid-cols-3">
        {reviewDetails.map((review, i) => (
          <figure
            key={review.name}
            className={
              i === 0
                ? "pb-10 md:col-span-3 md:pb-16"
                : "border-t border-white/20 py-8 md:pb-0"
            }
          >
            <blockquote
              className={
                i === 0
                  ? "max-w-[22ch] text-[32px] font-medium leading-[1.1] tracking-[-0.03em] md:text-[60px]"
                  : "text-[20px] font-medium leading-[1.35] tracking-[-0.01em]"
              }
            >
              &ldquo;{review.excerpt}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-[15px]">
              {review.name}
              <span className="block text-white/60">
                {review.role}, {review.company}
              </span>
            </figcaption>
            <details className="mt-3 max-w-[44rem] text-[15px] leading-[1.6] text-white/75">
              <summary className="inline-block cursor-pointer py-2 text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                Full quote
              </summary>
              <p className="pt-2">{review.testimonial}</p>
            </details>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
