import { LinkButton } from "@/components/LinkButton";
import { ProjectCard } from "@/components/ProjectCard";
import { getPublishedWorks } from "@/lib/work";
import { projects } from "./projects";
import { WorkGrid } from "./work-card";

export async function ProjectsSection() {
  // Кейси з CMS: лише опубліковані. Чернетки сюди не потрапляють.
  const works = await getPublishedWorks();

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="py-section"
    >
      <div className="mx-auto flex max-w-content flex-col gap-8 px-8">
        <div className="reveal flex flex-col gap-6 md:max-w-2/3">
          <h2
            id="projects-title"
            className="font-display text-lead italic md:text-heading"
          >
            Проєкти
          </h2>
          <p className="text-lead">
            Три навчальні проєкти: від вигаданого брифу до командного
            вебсервісу.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <li
              key={project.title}
              className="reveal"
              style={{ "--i": index } as React.CSSProperties}
            >
              <ProjectCard
                title={project.title}
                meta={project.meta}
                description={project.description}
                cover={project.cover}
                coverAlt={project.coverAlt}
                href={project.href}
                linkLabel="Переглянути у Figma"
              />
            </li>
          ))}
        </ul>

        {works.length > 0 && (
          <div className="flex flex-col gap-6">
            <h3
              className="reveal font-display text-lead italic"
              id="projects-cases-title"
            >
              Кейси на сайті
            </h3>
            <WorkGrid works={works} />
          </div>
        )}

        <div className="reveal">
          <LinkButton href="/work" variant="secondary">
            Усі роботи
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
