import Image from "next/image";
import Button from "@/components/ui/Button";
import { PETAL_LOWER, PETAL_UPPER } from "@/components/ui/Mark";

const petals = [
  {
    clip: "petal-tl",
    src: "/images/teammate.jpg",
    alt: "The team working together on laptops around a table",
    box: "left-0 top-0 h-[36%] w-[46%]",
    position: "object-[60%_35%]",
    vars: { "--from-x": "-40%", "--from-y": "-30%", "--from-r": "-14deg", "--part-x": "-7%", "--part-y": "-5%", "--delay": "150ms" },
  },
  {
    clip: "petal-tr",
    src: "/images/engineering-2000.jpg",
    alt: "An engineer writing code across several screens",
    box: "right-0 top-0 h-[36%] w-[46%]",
    position: "object-center",
    vars: { "--from-x": "40%", "--from-y": "-30%", "--from-r": "14deg", "--part-x": "7%", "--part-y": "-5%", "--delay": "240ms" },
  },
  {
    clip: "petal-bl",
    src: "/images/mobile.jpg",
    alt: "A hand holding a phone with a mobile app open",
    box: "bottom-0 left-0 h-[63%] w-[46%]",
    position: "object-[45%_50%]",
    vars: { "--from-x": "-40%", "--from-y": "30%", "--from-r": "14deg", "--part-x": "-7%", "--part-y": "5%", "--delay": "330ms" },
  },
  {
    clip: "petal-br",
    src: "/images/product-design.jpg",
    alt: "A tablet with a data dashboard",
    box: "bottom-0 right-0 h-[63%] w-[46%]",
    position: "object-[60%_40%]",
    vars: { "--from-x": "40%", "--from-y": "30%", "--from-r": "-14deg", "--part-x": "7%", "--part-y": "5%", "--delay": "420ms" },
  },
];

const S = 1 / 900;

export default function Hero() {
  return (
    <section className="on-dark overflow-clip bg-navy text-white">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          {[
            ["petal-tl", PETAL_UPPER, `scale(${S})`],
            ["petal-bl", PETAL_LOWER, `scale(${S})`],
            ["petal-tr", PETAL_UPPER, `translate(1 0) scale(${-S} ${S})`],
            ["petal-br", PETAL_LOWER, `translate(1 0) scale(${-S} ${S})`],
          ].map(([id, d, transform]) => (
            <clipPath key={id} id={id} clipPathUnits="objectBoundingBox">
              <path d={d} transform={transform} />
            </clipPath>
          ))}
        </defs>
      </svg>

      <div className="shell grid items-center gap-14 pb-20 pt-32 lg:min-h-[min(100svh,56rem)] lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-16 lg:pt-28">
        <div>
          <h1 className="enter text-display">
            Better technology.
            <br />
            Greater possibilities.
          </h1>
          <p
            className="enter mt-7 max-w-xl text-lead text-white/75"
            style={{ "--delay": "120ms" } as React.CSSProperties}
          >
            From custom software to enterprise applications, we build reliable digital solutions that help
            businesses innovate, operate and scale.
          </p>
          <div
            className="enter mt-9 flex flex-wrap gap-3"
            style={{ "--delay": "220ms" } as React.CSSProperties}
          >
            <Button href="/contact" arrow>
              Schedule a consultation
            </Button>
            <Button href="/case-studies" variant="ghost">
              Explore our work
            </Button>
          </div>
        </div>

        {/* The logo mark, assembled from photographs. It parts slightly as the page scrolls. */}
        <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
          {petals.map((petal) => (
            <div
              key={petal.clip}
              className="petal-scroll pointer-events-none absolute inset-0"
              style={petal.vars as React.CSSProperties}
            >
              <div className="petal absolute inset-0" style={{ clipPath: `url(#${petal.clip})` }}>
                <div className={`absolute ${petal.box}`}>
                  <Image
                    src={petal.src}
                    alt={petal.alt}
                    fill
                    loading="eager"
                    sizes="(min-width: 1024px) 420px, 60vw"
                    className={`object-cover ${petal.position}`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
