import Image from "next/image";

const projects = [
  {
    title: "TaskFlow",
    description: "A task manager with team boards and deadlines.",
    image: "/project-one.svg",
  },
  {
    title: "StoreLite",
    description: "A lightweight e-commerce frontend with cart features.",
    image: "/project-two.svg",
  },
];

export default function ProjectsPage() {
  return (
    <section className="card">
      <h1>Projects</h1>
      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.title}>
            <Image
              src={project.image}
              alt={project.title}
              width={560}
              height={320}
              className="project-image"
            />
            <h2>{project.title}</h2>
            <p className="muted">{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
