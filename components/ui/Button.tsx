import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const styles = {
  violet: "bg-violet text-white hover:bg-[#6345cf]",
  white: "bg-white text-navy hover:bg-[#e9e5fc]",
  navy: "bg-navy text-white hover:bg-navy-deep",
  ghost: "border border-white/35 text-white hover:border-white hover:bg-white/10",
};

export const buttonClass = (variant: keyof typeof styles) =>
  `group/btn inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl px-6 text-[0.9375rem] font-semibold transition-colors duration-200 ${styles[variant]}`;

/** Arrow that leaves top-right while a second one follows it in. */
export function ButtonArrow() {
  return (
    <span className="relative block size-4 overflow-hidden" aria-hidden="true">
      <ArrowUpRight className="absolute inset-0 size-4 transition-transform duration-300 ease-out-expo group-hover/btn:-translate-y-full group-hover/btn:translate-x-full" />
      <ArrowUpRight className="absolute inset-0 size-4 -translate-x-full translate-y-full transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" />
    </span>
  );
}

export default function Button({
  href,
  variant = "violet",
  arrow = false,
  children,
}: {
  href: string;
  variant?: keyof typeof styles;
  arrow?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={buttonClass(variant)}>
      {children}
      {arrow && <ButtonArrow />}
    </Link>
  );
}
