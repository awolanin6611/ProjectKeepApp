import { HouseProject } from "@/types/project";

interface ProjectListProps {
  projects: HouseProject[];
  selectedId: string | null;
  onSelect: (projectId: string) => void;
}

export function ProjectList({ projects, selectedId, onSelect }: ProjectListProps) {
  return (
    <section className="panel">
      <div className="panel-headline">
        <h2>Project Dashboard</h2>
        <p>Keep every room update organized in one place.</p>
      </div>

      <div className="project-cards">
        {projects.length === 0 ? (
          <p className="dashboard-empty">No projects yet. Use Add New Project to create your first one.</p>
        ) : null}
        {projects.map((project) => {
          const taskDone = project.tasks.filter((task) => task.done).length;
          const isSelected = selectedId === project.id;

          return (
            <button
              key={project.id}
              type="button"
              className={`project-card ${isSelected ? "selected" : ""} ${
                project.completed ? "completed" : ""
              }`}
              onClick={() => onSelect(project.id)}
            >
              <span className={`pill ${project.priority.toLowerCase()}`}>
                {project.priority}
              </span>
              {project.completed ? <span className="status-chip">Completed</span> : null}
              <h3>{project.title}</h3>
              <p>{project.room}</p>
              <small>
                {taskDone}/{project.tasks.length} tasks complete
              </small>
            </button>
          );
        })}
      </div>
    </section>
  );
}
