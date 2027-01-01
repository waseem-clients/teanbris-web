import Image from "next/image";
import { company } from "@/content/company";
import "./projects.css";

// From Teanbris/public/projects.html. Both public Firestore records were
// marked "ended" at import. The images illustrate the briefs.
const projects = [
  {
    id: "ljJmwNupnkkwFQw0EmAF",
    category: "Computer vision",
    title: "Object Image Collection",
    image: "/projects/objects.webp",
    brief: "Smartphone photos of everyday objects from multiple angles.",
    details: "Individuals and vendors across India could submit sets of photos. Each set had to show the same object from different angles and under different lighting conditions.",
  },
  {
    id: "lBpzydH2qehXGKxg8FlM",
    category: "Speech data",
    title: "Indian Language Recordings",
    image: "/projects/speakers.webp",
    brief: "Two-person conversations in Indian languages.",
    details: "Recording teams registered speaker pairs and shared their daily recording capacity and setup. The project covered languages including Assamese, Bengali, Bhojpuri, Kannada, Marathi, Telugu and Urdu.",
  },
] as const;

export function Projects() {
  return (
    <section className="project-showcase" id="projects" aria-labelledby="projects-heading">
      <div className="project-heading">
        <h2 id="projects-heading">Selected projects</h2>
        <a href={company.website + "/projects"}>
          View all projects
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M3 15 15 3M4 3h11v11"/>
          </svg>
        </a>
      </div>
      {projects.map(project => (
        <details className="project-row" key={project.id}>
          <summary>
            <span className="project-photo">
              <Image src={project.image} alt="" width={720} height={450} sizes="(max-width: 600px) 88px, 240px"/>
            </span>
            <span className="project-title">
              <span className="project-kind">{project.category}</span>
              <strong>{project.title}</strong>
              <span className="project-brief">{project.brief}</span>
            </span>
            <span className="project-status">Closed</span>
            <span className="project-toggle" aria-hidden="true"/>
          </summary>
          <p>{project.details}</p>
        </details>
      ))}
    </section>
  );
}
