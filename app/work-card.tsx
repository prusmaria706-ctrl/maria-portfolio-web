import { ProjectCard } from "@/components/ProjectCard";
import { coverSize, type WorkSummary } from "@/lib/work";

/** Картка роботи з CMS: роль і рік у підписі, внутрішнє посилання на кейс. */
export function WorkCard({ work }: { work: WorkSummary }) {
  return (
    <ProjectCard
      title={work.title}
      meta={`${work.role} · ${work.year}`}
      description={work.summary}
      tags={work.tags}
      cover={{ src: work.cover, ...coverSize }}
      coverAlt={work.coverAlt}
      href={`/work/${work.slug}`}
      linkLabel="Читати кейс"
    />
  );
}

/** Сітка карток: одна колонка на вузькому екрані, три від 1024 px. Картки з’являються по черзі. */
export function WorkGrid({
  works,
  group = false,
}: {
  works: WorkSummary[];
  /** Один тригер на всю сітку замість появи кожної картки окремо. */
  group?: boolean;
}) {
  return (
    <ul
      data-reveal-group={group || undefined}
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      {works.map((work) => (
        <li key={work.slug} data-reveal={group ? undefined : true}>
          <WorkCard work={work} />
        </li>
      ))}
    </ul>
  );
}
