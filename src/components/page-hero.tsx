import type { ReactNode } from "react";

export function PageHero({ title, subtitle, children }: { title: string; subtitle: string; children?: ReactNode; }) {
  return (
    <section className="px-4 pt-16 xs:pt-20 sm:pt-24 pb-12 xs:pb-16 sm:pb-20 text-center">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-5xl xs:text-6xl sm:text-7xl font-semibold tracking-[-0.025em] leading-[0.9] mb-6 xs:mb-8 sm:mb-10 animate-fadeIn">
          {title}
        </h1>
        <p className="text-xl xs:text-2xl sm:text-3xl leading-[1.2] opacity-70 font-light animate-fadeIn">
          {subtitle}
        </p>
        {children}
      </div>
    </section>
  );
}
