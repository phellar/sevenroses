import Mark from "./Mark";

/** Navy opening band shared by every inner page. */
export default function PageHero({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="on-dark relative overflow-clip bg-navy text-white">
      <Mark className="pointer-events-none absolute -right-24 top-10 w-[34rem] text-white/[0.05] lg:right-0" />
      <div className="shell relative pb-16 pt-36 lg:pb-24 lg:pt-48">
        <h1 className="enter max-w-4xl text-title">{title}</h1>
        {lead && (
          <p className="enter mt-6 max-w-2xl text-lead text-white/75" style={{ "--delay": "100ms" } as React.CSSProperties}>
            {lead}
          </p>
        )}
        {children && (
          <div className="enter mt-9" style={{ "--delay": "180ms" } as React.CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
