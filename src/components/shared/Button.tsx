import Link from "next/link";
import { ReactNode } from "react";

export default function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
}) {
  const base =
    "inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold uppercase tracking-wider transition-colors";
  const styles =
    variant === "primary"
      ? "bg-accent text-bg-primary hover:bg-accent-hover"
      : "border border-border text-ink-primary hover:border-accent hover:text-accent";

  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}
