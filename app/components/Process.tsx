import { PROCESS_STEPS } from "@/lib/constants";

export default function Process() {
  return (
    <section className="bg-pine text-ivory">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32">
        <h2 className="font-display text-4xl sm:text-[2.75rem] leading-[1.12] text-mist max-w-lg">
          How an engagement actually runs.
        </h2>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-6 gap-x-6 gap-y-12">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="lg:border-t lg:border-line-dark lg:pt-6">
              <p className="font-display text-3xl text-gold-light/90">{step.number}</p>
              <h3 className="mt-2 text-lg text-mist">{step.title}</h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-ivory/65">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
