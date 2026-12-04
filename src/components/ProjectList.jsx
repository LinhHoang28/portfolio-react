import { ProjectCard } from './ProjectCard.jsx';

export default function ProjectList({ projects, onSelect }) {
  if (projects.length === 0) {
    return <p>Không có dự án phù hợp.</p>;
  }
  return (
    <ul className="projects">
      {projects.map((p) => (
        <li key={p.id}>
          <ProjectCard project={p} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  );
}
