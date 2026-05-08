"use client";

import { FormEvent, useState } from "react";
import { HouseProject, ProjectPriority, TaskItem } from "@/types/project";

interface ProjectFormProps {
  editingProject: HouseProject | null;
  onSave: (project: HouseProject) => void;
  onCancelEdit: () => void;
}

interface ProjectFormState {
  title: string;
  room: string;
  priority: ProjectPriority;
  deadline: string;
  notes: string;
  tasksText: string;
}

const defaultState: ProjectFormState = {
  title: "",
  room: "",
  priority: "Medium",
  deadline: "",
  notes: "",
  tasksText: ""
};

function mapProjectToFormState(project: HouseProject | null): ProjectFormState {
  if (!project) {
    return defaultState;
  }

  return {
    title: project.title,
    room: project.room,
    priority: project.priority,
    deadline: project.deadline,
    notes: project.notes,
    tasksText: project.tasks.map((task) => task.title).join("\n")
  };
}

function buildTaskList(tasksText: string): TaskItem[] {
  return tasksText
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((title, index) => ({
      id: `task-${index}-${title.toLowerCase().replaceAll(" ", "-")}`,
      title,
      done: false
    }));
}

export function ProjectForm({ editingProject, onSave, onCancelEdit }: ProjectFormProps) {
  const [form, setForm] = useState<ProjectFormState>(() => mapProjectToFormState(editingProject));

  const submitLabel = editingProject ? "Save Changes" : "Add Project";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextProject: HouseProject = {
      id: editingProject?.id ?? crypto.randomUUID(),
      title: form.title.trim(),
      room: form.room.trim(),
      priority: form.priority,
      completed: editingProject?.completed ?? false,
      deadline: form.deadline,
      notes: form.notes.trim(),
      tasks: buildTaskList(form.tasksText)
    };

    onSave(nextProject);
    if (!editingProject) {
      setForm(defaultState);
    }
  }

  return (
    <section className="panel">
      <div className="panel-headline">
        <h2>{editingProject ? "Edit Project" : "Add New Project"}</h2>
        <p>Create a clear plan so each project is easy to finish.</p>
      </div>

      <form className="project-form" onSubmit={handleSubmit}>
        <label>
          Project title
          <input
            required
            value={form.title}
            onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
          />
        </label>

        <label>
          Room / Area
          <input
            required
            value={form.room}
            onChange={(event) => setForm((prev) => ({ ...prev, room: event.target.value }))}
          />
        </label>

        <div className="two-col">
          <label>
            Priority
            <select
              value={form.priority}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, priority: event.target.value as ProjectPriority }))
              }
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </label>

          <label>
            Deadline
            <input
              type="date"
              value={form.deadline}
              onChange={(event) => setForm((prev) => ({ ...prev, deadline: event.target.value }))}
            />
          </label>
        </div>

        <label>
          Notes
          <textarea
            rows={5}
            className="notes-input"
            placeholder="Describe the project goals, style, measurements, and important reminders..."
            value={form.notes}
            onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
          />
        </label>

        <label>
          Tasks (one per line)
          <textarea
            rows={4}
            value={form.tasksText}
            onChange={(event) => setForm((prev) => ({ ...prev, tasksText: event.target.value }))}
          />
        </label>

        <div className="actions">
          <button type="submit">{submitLabel}</button>
          {editingProject ? (
            <button type="button" className="ghost-button" onClick={onCancelEdit}>
              Cancel
            </button>
          ) : null}
        </div>
      </form>
    </section>
  );
}
