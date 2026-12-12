import { outdoorServices } from "../lib/phase-two";
import { projects, stones } from "../lib/catalog";

export default function ProjectHero({ path }: { path: string }) {
  const slug = path.split("/").pop() || "";
  const project = outdoorServices.includes(slug) ? projects.find(p=>p.image==="outdoor") : projects.find(p =>
    (p.image === "bathroom" || p.image === "outdoor") && slug.includes(p.image)
  );
  const stone = stones.find(s => slug.startsWith(s.name.toLowerCase() + "-"));
  if (project || stone) {
    const image = project ? "project-" + project.image : stone!.name.toLowerCase();
    return (
      <picture className="hero">
        <img src={"/images/" + image + ".webp"} width="720" height="405"
          fetchPriority="high" alt={project?.alt ?? stone?.name + " pattern inspiration"} />
      </picture>
    );
  }
  return (<picture className="hero">
            <img
              src="/images/epic-island-1440.webp"
              srcSet="/images/epic-island-720.webp 720w, /images/epic-island-1440.webp 1440w"
              sizes="(max-width: 760px) 100vw, 760px"
              width="1440"
              height="810"
              fetchPriority="high"
              loading="eager"
              alt="Kitchen design inspiration with a veined white quartz waterfall island, woven stools and brass pendant lights"
            />
          </picture>);
}
