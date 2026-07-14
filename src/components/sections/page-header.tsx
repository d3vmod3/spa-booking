import { Reveal } from "@/components/motion/reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-[linear-gradient(135deg,#fbfaf6_0%,#edf4ef_54%,#f5eee6_100%)]">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.35em] text-primary">
            {eyebrow}
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-tight text-foreground sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
