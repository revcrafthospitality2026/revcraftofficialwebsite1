"use client";

import Link from "next/link";
import { ArrowUpRight, Plus, Check } from "lucide-react";
import { services, type ServiceSlug } from "../catalogue";
import { useSelection } from "../useSelection";
import styles from "../ServicePicker.module.css";

export function RelatedServices({path}: {path: `/services/${ServiceSlug}`}) {
  const current = services.find(item => "/services/" + item.slug === path)!;
  const { selected, toggle } = useSelection();
  const added = selected.includes(current.name);
  return (
    <section className={styles.picker} aria-labelledby="related-heading">
      <div className={styles.inner}>
        <div className={styles.top}>
          <button className={styles.detailAdd} aria-pressed={added} onClick={() => toggle(current.name)}>
            {added ? <Check aria-hidden /> : <Plus aria-hidden />}
            {added ? "Added" : "Add"} · {current.name}
          </button>
          <Link className="text-link" href="/#choose-services">
            {selected.length ? `Review selection (${selected.length})` : "Browse all services"} →
          </Link>
        </div>
        <div className={styles.suggestions}>
          <div className="eyebrow">Explore more</div>
          <h2 id="related-heading">Related services</h2>
          <div className={styles.grid}>
            {current.related.map(slug => {
              const {name, Icon, summary} = services.find(item => item.slug === slug)!;
              return (
                <article key={slug} className={styles.card}>
                  <Icon aria-hidden />
                  <h3><Link href={`/services/${slug}`}>{name} <ArrowUpRight aria-hidden /></Link></h3>
                  <p>{summary}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
