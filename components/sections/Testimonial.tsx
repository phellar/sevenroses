import React from "react";

interface TestimonialEntry {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  city: string;
  featured?: boolean;
}

const TESTIMONIAL_ENTRIES: TestimonialEntry[] = [
  {
    id: "school-portal",
    quote:
      "Rollout across dozens of schools needed steady coordination and zero downtime. Sevenroses kept updates practical, handled adjustments fast, and gave our administrators tools they actually use.",
    name: "Education Operations Lead",
    role: "Systems & Operations",
    organization: "LGEA Ikorodu Portal",
    city: "Lagos",
  },
  {
    id: "delivery-partner",
    quote:
      "Every sprint stayed focused on real deliverables rather than guesswork. When priorities shifted mid-build, the team adapted quickly without letting engineering quality slip.",
    name: "Delivery Manager",
    role: "Project Delivery",
    organization: "PMS Solution",
    city: "Abuja",
    featured: true,
  },
  {
    id: "visual-identity",
    quote:
      "Most technical builds flatten visual character. Here, motion, pacing, and layout precision worked together so the artwork stayed front and center on every screen.",
    name: "Visual Director",
    role: "Creative Direction",
    organization: "Sore Adebisi Studio",
    city: "Lagos",
  },
];

const RatingStars = () => {
  return (
    <div
      className="flex items-center gap-0.5 text-[#7557DE]"
      aria-label="5 out of 5 rating"
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <svg
          key={idx}
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

const TestimonialsSection = () => {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full bg-white py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Centered Header Block */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7557DE]">
            Client Perspectives
          </p>

          <h2
            id="testimonials-heading"
            className="mt-3 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-[#0B0D10] sm:text-5xl"
          >
            Trusted when timelines matter and systems cannot afford friction.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#0B0D10]/70 sm:text-base">
            Feedback from organizations and creative teams that rely on clear execution, dependable architecture, and responsive support.
          </p>

          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-dashed border-[#0B0D10]/20 bg-white px-4 py-2">
            <RatingStars />
            <span className="text-xs font-medium text-[#0B0D10]/75">
              5.0 average across client engagements
            </span>
          </div>
        </div>

        {/* Equal-Height Centered Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIAL_ENTRIES.map((entry) => (
            <article
              key={entry.id}
              className={`flex flex-col justify-between rounded-2xl border border-dashed bg-white p-7 text-center transition-colors duration-200 hover:border-[#7557DE] ${
                entry.featured
                  ? "border-[#7557DE]/60"
                  : "border-[#0B0D10]/20"
              }`}
            >
              <div>
                <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full border border-dashed border-[#0B0D10]/20 bg-white font-heading text-lg font-bold text-[#7557DE]">
                  &ldquo;
                </div>

                <blockquote className="mt-5 text-sm leading-relaxed text-[#0B0D10]/85 sm:text-base">
                  {entry.quote}
                </blockquote>
              </div>

              <div className="mt-7 border-t border-dashed border-[#0B0D10]/15 pt-5">
                <div className="font-heading text-sm font-bold text-[#0B0D10]">
                  {entry.name}
                </div>
                <div className="mt-0.5 text-xs font-medium text-[#102C54]">
                  {entry.organization}
                </div>
                <div className="mt-0.5 text-[11px] text-[#0B0D10]/60">
                  {entry.role} · {entry.city}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;