import { ViewTransition } from "react";
import Image from "next/image";
import { Bike, FileText, GraduationCap, Store } from "lucide-react";
import type { Project, Screen } from "@/lib/data";

export function BrowserFrame({ screen, sizes, eager = false }: { screen: Screen; sizes: string; eager?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_-12px_rgb(11_13_16/0.45)] ring-1 ring-black/10">
      <div className="flex h-6 items-center gap-1.5 border-b border-line bg-mist px-3 sm:h-8" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-[#c5cad6]" />
        ))}
      </div>
      <div className="relative aspect-[16/10]">
        <Image
          src={screen.src}
          alt={screen.alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

export function PhoneFrame({ screen, className = "" }: { screen: Screen; className?: string }) {
  return (
    <div className={`rounded-[1.75rem] bg-ink p-1.5 shadow-[0_24px_60px_-12px_rgb(11_13_16/0.6)] ring-1 ring-white/20 ${className}`}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[1.4rem]">
        <Image src={screen.src} alt={screen.alt} fill sizes="320px" className="object-cover object-top" />
      </div>
    </div>
  );
}

/** Area Command at the top, its divisions below. */
function CommandDiagram() {
  return (
    <div className="flex w-full max-w-md flex-col items-center px-5 text-navy">
      <div className="flex size-28 items-center justify-center rounded-2xl bg-white shadow-[0_16px_40px_-16px_rgb(16_44_84/0.4)] sm:size-36">
        <Image src="/images/Police_logo.jpg" alt="Nigeria Police Force crest" width={316} height={316} sizes="140px" className="h-24 w-auto sm:h-32" />
      </div>
      <svg viewBox="0 0 400 64" fill="none" className="w-full" aria-hidden="true">
        <path d="M200 0V32M50 64V44Q50 32 62 32H338Q350 32 350 44V64M150 32V64M250 32V64" stroke="#102C54" strokeWidth="2" className="flow-line" />
      </svg>
      <div className="grid w-full grid-cols-4 gap-3 sm:gap-5" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex aspect-square items-center justify-center rounded-xl bg-navy text-white">
            <FileText className="size-6 sm:size-7" strokeWidth={1.5} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** An order moving from vendor to rider to customer. */
function DeliveryDiagram() {
  const stops = [
    { icon: Store, label: "Vendor" },
    { icon: Bike, label: "Rider" },
    { icon: GraduationCap, label: "Customer" },
  ];
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-9 px-5 text-white sm:gap-12">
      <p className="font-heading text-4xl font-black tracking-tight sm:text-5xl">VamoovGo</p>
      <div className="relative grid w-full grid-cols-3">
        <svg viewBox="0 0 300 4" preserveAspectRatio="none" className="absolute inset-x-[16%] top-8 h-1 w-[68%] sm:top-10" aria-hidden="true">
          <path d="M0 2H300" stroke="#fff" strokeWidth="2" className="flow-line" />
        </svg>
        {stops.map(({ icon: Icon, label }) => (
          <div key={label} className="relative flex flex-col items-center gap-3">
            <span className="flex size-16 items-center justify-center rounded-2xl bg-white text-violet sm:size-20">
              <Icon className="size-7 sm:size-9" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectCover({
  project,
  className = "",
  large = false,
}: {
  project: Project;
  className?: string;
  large?: boolean;
}) {
  const screen = project.screens?.[0];
  return (
    <ViewTransition name={`cover-${project.slug}`}>
      <div className={`relative overflow-hidden rounded-card ${className}`} style={{ backgroundColor: project.color }}>
        {screen ? (
          <div
            className={`absolute left-1/2 -translate-x-1/2 transition-transform duration-700 ease-out-expo group-hover:-translate-y-3 ${
              large ? "top-8 w-[88%] sm:top-14 sm:w-[80%]" : "top-10 w-[86%] sm:top-12 sm:w-[82%]"
            }`}
          >
            <BrowserFrame
              screen={screen}
              eager={large}
              sizes={large ? "(min-width: 1280px) 950px, 88vw" : "(min-width: 1024px) 600px, 86vw"}
            />
          </div>
        ) : (
          <div className="flex h-full items-center justify-center">
            {project.diagram === "command" ? <CommandDiagram /> : <DeliveryDiagram />}
          </div>
        )}
      </div>
    </ViewTransition>
  );
}
