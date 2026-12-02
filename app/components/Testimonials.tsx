import SectionHeading from "./SectionHeading";
import { reviewDetails } from "../data/reviews";

const Testimonials = () => (
  <section className="w-full bg-[#111013] py-24 md:py-32">
    <div className="mx-auto w-[90%] max-w-[1200px]">
      <SectionHeading title="From people I've worked with" />
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        {reviewDetails.map((review) => (
          <figure key={review.name}>
            <blockquote className="text-[18px] leading-[1.6] text-[#f3efe9] md:text-[20px]">
              &ldquo;{review.testimonial}&rdquo;
            </blockquote>
            <figcaption className="mt-6 border-t border-white/10 pt-4">
              <p className="font-medium text-[#f3efe9]">{review.name}</p>
              <p className="text-[14px] text-[#9a968f]">
                {review.role}, {review.company}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
