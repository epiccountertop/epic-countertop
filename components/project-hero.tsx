import { guideImage } from "../lib/guide-image";
import { outdoorServices } from "../lib/phase-two";
import { projects, stones } from "../lib/catalog";

export default function ProjectHero({ path }: { path: string }) {
  const slug = path.split("/").pop() || "";
  const img=guideImage(slug);
  if(img==="epic-pool-1280"||img==="epic-grill-1280"){
    const small=img.replace("1280","640");
    return <picture className="hero"><img src={"/images/"+img+".webp"} srcSet={"/images/"+small+".webp 640w, /images/"+img+".webp 1280w"} sizes="(max-width: 760px) 100vw, (max-width: 960px) 760px, 1176px" width="1280" height="720" fetchPriority="high" alt={img.includes("pool")?"Design inspiration for a granite serving ledge beside a pool":"Design inspiration for a stone island with a built-in grill"}/></picture>;
  }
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
