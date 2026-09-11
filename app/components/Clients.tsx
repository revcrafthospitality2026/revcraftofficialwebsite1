import { CLIENTS } from "@/lib/constants";

export default function Clients() {
  return (
    <section id="clients" className="bg-mist scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32">
        <div className="max-w-xl">
          <h2 className="font-display text-4xl sm:text-[2.75rem] leading-[1.12] text-ink">
            Properties we work with.
          </h2>
          <p className="mt-5 text-ink-soft leading-relaxed">
            A short list, described only by what RevCraft actually does for
            each one.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 gap-8">
          {CLIENTS.map((client) => (
            <div key={client.id} className="group">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-line bg-gradient-to-br from-pine via-pine-2 to-charcoal">
                <svg className="absolute inset-0 h-full w-full opacity-25" viewBox="0 0 400 300" aria-hidden>
                  <circle cx="330" cy="40" r="120" fill="none" stroke="var(--color-gold)" strokeWidth="0.75" />
                  <circle cx="330" cy="40" r="90" fill="none" stroke="var(--color-gold)" strokeWidth="0.75" />
                  <circle cx="330" cy="40" r="60" fill="none" stroke="var(--color-gold)" strokeWidth="0.75" />
                </svg>
                <div className="absolute inset-0 flex items-end p-6">
                  <p className="font-display text-2xl text-mist">{client.name}</p>
                </div>
              </div>

              <div className="mt-5">
                <span className="inline-block rounded-full border border-gold-dim/40 px-3 py-1 text-xs text-gold-dim">
                  {client.description}
                </span>
                <ul className="mt-4 space-y-1.5">
                  {client.services.map((s) => (
                    <li key={s} className="flex items-center gap-2.5 text-sm text-ink-soft">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
