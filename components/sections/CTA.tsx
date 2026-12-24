import Button from "@/components/ui/Button";
import Mark from "@/components/ui/Mark";

export default function CTA() {
  return (
    <section id="cta" aria-labelledby="cta-heading" className="on-dark relative overflow-clip bg-violet text-white">
      <div className="pointer-events-none absolute -right-32 top-1/2 w-[30rem] -translate-y-1/2 text-white/10 lg:right-[4%] lg:w-[38rem]">
        <Mark className="drift" />
      </div>
      <div className="shell relative py-20 lg:py-32">
        <h2 id="cta-heading" className="reveal max-w-3xl text-title">
          Have a vision? Let&rsquo;s build it together.
        </h2>
        <p className="reveal mt-6 max-w-xl text-lead text-white/90">
          From custom software to digital products, we&rsquo;re ready to help turn your next big idea into reality.
        </p>
        <div className="reveal mt-9">
          <Button href="/contact" variant="white" arrow>
            Start a project
          </Button>
        </div>
      </div>
    </section>
  );
}
