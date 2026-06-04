import ScrollReveal from "./ScrollReveal";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  align?: "left" | "center";
};

export default function SectionHeader({ eyebrow, title, subtitle, align = "center" }: SectionHeaderProps) {
  return (
    <ScrollReveal className={align === "center" ? "mx-auto mb-12 max-w-3xl text-center" : "mb-10 max-w-2xl"}>
      {eyebrow ? (
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">{subtitle}</p>
    </ScrollReveal>
  );
}
