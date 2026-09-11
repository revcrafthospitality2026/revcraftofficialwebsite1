export default function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="bg-pine text-ivory">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-36 pb-16 sm:pt-44 sm:pb-20">
        <p className="text-sm text-gold-light/85">{eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl leading-[1.1] text-mist max-w-2xl">
          {title}
        </h1>
        <p className="mt-5 max-w-lg text-ivory/70 leading-relaxed">{description}</p>
      </div>
    </section>
  );
}
