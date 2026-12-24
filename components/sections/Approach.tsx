import { steps } from "@/lib/data";

const surfaces = ["bg-white text-navy", "bg-[#d9d1fb] text-navy", "bg-violet text-white"];

export default function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="bg-navy py-20 text-white lg:py-32">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="approach-heading" className="reveal text-section">
            How a project moves from idea to launch
          </h2>
          <p className="reveal mt-5 max-w-md text-lead text-white/75">
            Three stages, with clear communication through each of them.
          </p>
        </div>

        {/* Each card pins and the next one slides over it. */}
        <ol className="space-y-6">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className={`sticky flex min-h-72 flex-col justify-between gap-12 rounded-card p-7 shadow-[0_-12px_32px_rgb(11_31_61/0.25)] sm:p-10 lg:min-h-80 ${surfaces[i]}`}
              style={{ top: `calc(6.5rem + ${i * 1.25}rem)` }}
            >
              <span className="font-heading text-6xl font-bold leading-none tracking-tight" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className="text-card">{step.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed opacity-90">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
