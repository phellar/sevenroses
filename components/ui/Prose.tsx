export type Section = { heading?: string; paragraphs?: string[]; list?: string[]; after?: string };

/** Long-form text: used by blog articles and the legal pages. */
export default function Prose({ sections }: { sections: Section[] }) {
  return (
    <div className="max-w-[44rem] space-y-12 text-[1.0625rem] leading-[1.75] text-[#343b48]">
      {sections.map((section, i) => (
        <section key={section.heading ?? i}>
          {section.heading && <h2 className="mb-4 text-card text-navy">{section.heading}</h2>}
          <div className="space-y-4">
            {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
            {section.list && (
              <ul className="list-disc space-y-2 pl-5 marker:text-violet">
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.after && <p>{section.after}</p>}
          </div>
        </section>
      ))}
    </div>
  );
}
