import type { ReactNode } from "react";

export function LabeledList({ children }: { children: ReactNode; }) {
  return <div className="border-t border-(--divider)">{children}</div>;
}

export function LabeledItem({ label, headingLevel = 2, children }: { label: string; headingLevel?: 2 | 3; children: ReactNode; }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <section className="grid gap-3 border-b border-(--divider) py-7 sm:py-8 md:grid-cols-[10rem_1fr] md:gap-10">
      <Heading className="text-[17px] font-semibold tracking-[-0.01em] leading-snug">{label}</Heading>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
