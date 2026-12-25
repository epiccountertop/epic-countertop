import Link from "next/link";
import { projectTopics } from "../lib/local-links";

export default function ProjectGuides({ section }: { section: string }) {
  const topics = projectTopics(section);
  if (!topics.length) return null;
  return (
    <section className="faq" aria-labelledby="project-guides">
      <h2 id="project-guides">Florida project guides</h2>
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
