"use client";

import { useEffect, useMemo, useState } from "react";
import { ChatbotPanel } from "@/components/ChatbotPanel";
import { ProjectDetail } from "@/components/ProjectDetail";
import { ProjectForm } from "@/components/ProjectForm";
import { ProjectList } from "@/components/ProjectList";
import { HouseProject } from "@/types/project";

const STORAGE_KEY = "projectkeepapp.projects.v1";

interface PersistedState {
  projects: HouseProject[];
  selectedId: string | null;
}

function loadPersistedState(): PersistedState {
  if (typeof window === "undefined") {
    return { projects: [], selectedId: null };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { projects: [], selectedId: null };
    }

    const parsed = JSON.parse(raw) as PersistedState;
    const projects = Array.isArray(parsed.projects) ? parsed.projects : [];
    const selectedExists = projects.some((project) => project.id === parsed.selectedId);

    return {
      projects,
      selectedId: selectedExists ? parsed.selectedId : null
    };
  } catch {
    return { projects: [], selectedId: null };
  }
}

export default function HomePage() {
  const [projects, setProjects] = useState<HouseProject[]>(() => loadPersistedState().projects);
  const [selectedId, setSelectedId] = useState<string | null>(() => loadPersistedState().selectedId);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const payload: PersistedState = {
      projects,
      selectedId
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [projects, selectedId]);

  const selectedProject = useMemo(
    () => projects.find((project) => project.id === selectedId) ?? null,
    [projects, selectedId]
  );

  const editingProject = useMemo(
    () => projects.find((project) => project.id === editingProjectId) ?? null,
    [projects, editingProjectId]
  );

  function handleSaveProject(project: HouseProject) {
    setProjects((prev) => {
      const exists = prev.some((item) => item.id === project.id);
      if (exists) {
        return prev.map((item) => (item.id === project.id ? project : item));
      }

      return [project, ...prev];
    });

    setSelectedId(project.id);
    setEditingProjectId(null);
  }

  function handleToggleTask(projectId: string, taskId: string) {
    setProjects((prev) =>
      prev.map((project) => {
        if (project.id !== projectId) {
          return project;
        }

        return {
          ...project,
          tasks: project.tasks.map((task) =>
            task.id === taskId ? { ...task, done: !task.done } : task
          )
        };
      })
    );
  }

  function handleToggleComplete(projectId: string) {
    setProjects((prev) =>
      prev.map((project) => {
        if (project.id !== projectId) {
          return project;
        }

        const nextCompleted = !project.completed;
        return {
          ...project,
          completed: nextCompleted,
          tasks: project.tasks.map((task) => ({ ...task, done: nextCompleted || task.done }))
        };
      })
    );
  }

  function handleDeleteProject(projectId: string) {
    const confirmed = window.confirm("Delete this project? This cannot be undone.");
    if (!confirmed) {
      return;
    }

    setProjects((prev) => {
      const nextProjects = prev.filter((project) => project.id !== projectId);
      if (selectedId === projectId) {
        setSelectedId(nextProjects[0]?.id ?? null);
      }
      if (editingProjectId === projectId) {
        setEditingProjectId(null);
      }
      return nextProjects;
    });
  }

  return (
    <main className="page-shell">
      <header className="hero">
        <p className="eyebrow">ProjectKeep</p>
        <h1>House Projects, Organized and Inspiring</h1>
        <p>
          Plan each room update with tasks and notes, then ask the assistant for videos,
          tutorials, and Pinterest ideas in one click.
        </p>
      </header>

      <div className="layout-grid">
        <ProjectList
          projects={projects}
          selectedId={selectedId}
          onSelect={(projectId) => setSelectedId(projectId)}
        />

        <ProjectForm
          key={editingProject?.id ?? "new-project"}
          editingProject={editingProject}
          onSave={handleSaveProject}
          onCancelEdit={() => setEditingProjectId(null)}
        />

        {selectedProject ? (
          <ProjectDetail
            project={selectedProject}
            onToggleTask={handleToggleTask}
            onEdit={(project) => setEditingProjectId(project.id)}
            onToggleComplete={handleToggleComplete}
            onDelete={handleDeleteProject}
          />
        ) : (
          <section className="panel empty-state">
            <h2>No project selected</h2>
            <p>Select a project from the dashboard or add a new one.</p>
          </section>
        )}

        <ChatbotPanel />
      </div>
    </main>
  );
}
