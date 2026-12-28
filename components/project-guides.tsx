import Link from "next/link";
import { featuredGuide, projectTopics } from "../lib/local-links";

export default function ProjectGuides({ section }: { section: string }) {
  const topics = projectTopics(section);
  const guide = featuredGuide(section);
  if (!guide && !topics.length) return null;
  return (
    <section className="faq" aria-labelledby="project-guides">
      <h2 id="project-guides">Florida project guides</h2>
      {guide && (
        <div>
          <h3>{guide.title}</h3>
          <p>{guide.text}</p>
          <p><Link className="text-link" prefetch={false} href={guide.path}>{guide.label}</Link></p>
        </div>
      )}
      {topics.map(({ name, links }) => (
        <details key={name}>
          <summary>{name}</summary>
          <ul>
            {links.map(({ path, city, question }) => (
              <li key={path}>
                <p><Link prefetch={false} href={path}>{question}</Link> <small>({city})</small></p>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
