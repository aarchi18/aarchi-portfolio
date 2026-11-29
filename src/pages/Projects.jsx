
import { Link } from "react-router-dom";

const projects = [
  {
    number: "01",
    title: "OptiCare Management System",
    category: "ACADEMIC PROJECT",
    description:
      "A management system concept for an optical shop to organize customer records, prescriptions and product details.",
    tech: "Java · MySQL",
  },
  {
    number: "02",
    title: "Smart Campus Complaint Management System",
    category: "ACADEMIC MINI PROJECT",
    description:
      "A system where students can submit campus complaints and track their status.",
    tech: "Java · Data Structures · MySQL",
  },
  {
    number: "03",
    title: "College Event & Resource Coordination System",
    category: "ACADEMIC PROJECT",
    description:
      "A system designed to coordinate college events, venue bookings, equipment and student registrations.",
    tech: "Software Engineering · UML",
  },
];

function Projects() {
  return (
    <main className="page-container inner-page">
      <p className="eyebrow">MY LEARNING JOURNEY / 03</p>

      <h1 className="section-heading">
        Ideas into <span>projects.</span>
      </h1>

      <p className="section-description">
        These are academic projects and concepts explored
        during my computer applications journey.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span>PROJECT / {project.number}</span>
            </div>

            <p className="project-category">{project.category}</p>
            <h2>{project.title}</h2>
            <p className="project-description">{project.description}</p>

            <div className="project-footer">
              <span>{project.tech}</span>
              <span>ACADEMIC WORK</span>
            </div>
          </article>
        ))}
      </div>

      <div className="project-contact">
        <h2>Every project is a new beginning.</h2>
        <p>I'm continuously learning and exploring new skills.</p>
        <Link to="/contact" className="btn-primary">
          Let's Connect ↗
        </Link>
      </div>
    </main>
  );
}

export default Projects;
