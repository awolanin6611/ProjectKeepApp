import { HouseProject } from "@/types/project";

interface ProjectDetailProps {
  project: HouseProject;
  onToggleTask: (projectId: string, taskId: string) => void;
  onEdit: (project: HouseProject) => void;
  onToggleComplete: (projectId: string) => void;
  onDelete: (projectId: string) => void;
}

export function ProjectDetail({
  project,
  onToggleTask,
  onEdit,
  onToggleComplete,
  onDelete
}: ProjectDetailProps) {
  return (
    <section className="panel">
      <div className="panel-headline">
        <div>
          <h2>{project.title}</h2>
          <p>
            {project.room} • Due by {project.deadline || "No date set"}
          </p>

          <div className="actions detail-actions">
            <button type="button" className="ghost-button" onClick={() => onEdit(project)}>
              Edit Project
            </button>
            <button
              type="button"
              className="ghost-button"
              onClick={() => onToggleComplete(project.id)}
            >
              {project.completed ? "Mark Active" : "Mark Complete"}
            </button>
            <button type="button" className="danger-button" onClick={() => onDelete(project.id)}>
              Delete
            </button>
          </div>
        </div>
      </div>

      {project.completed ? <p className="done-text">This project is marked complete.</p> : null}

      <div className="notes">{project.notes || "No notes yet."}</div>

      <h3 className="section-title">Checklist</h3>
      <ul className="task-list">
        {project.tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => onToggleTask(project.id, task.id)}
              />
              <span>{task.title}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
