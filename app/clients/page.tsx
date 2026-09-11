import type { Metadata } from "next";
import PageIntro from "../components/PageIntro";
import Clients from "../components/Clients";
import { ContactActions } from "../components/ContactButtons";

export const metadata: Metadata = {
  title: "Clients",
  description: "Hospitality properties working with RevCraft on OTA and channel management.",
};

export default function ClientsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Clients"
        title="A short, honest client list."
        description="RevCraft is early and intentionally works with a small number of properties closely, rather than claiming a large roster."
      />
      <Clients />
      <section className="bg-mist border-t border-line">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-lg">
            <h2 className="font-display text-3xl text-ink leading-[1.15]">
              Interested in becoming a RevCraft client?
            </h2>
          </div>
          <ContactActions />
        </div>
      </section>
    </>
  );
}
