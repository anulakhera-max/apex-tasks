import Link from "next/link";
import { Plus, FolderKanban, CheckCircle2, Clock } from "lucide-react";

// Mock data — replace with prisma queries
const projects = [
  { id: "1", name: "Marketing Site", description: "Company landing page redesign", color: "#6366f1", status: "ACTIVE", total: 8, done: 5, updatedAt: "2026-03-02" },
  { id: "2", name: "Apex Tasks", description: "Internal project management tool", color: "#10b981", status: "ACTIVE", total: 12, done: 4, updatedAt: "2026-03-03" },
  { id: "3", name: "API Project", description: "REST API for mobile clients", color: "#f59e0b", status: "ACTIVE", total: 6, done: 2, updatedAt: "2026-03-01" },
  { id: "4", name: "Auth Service", description: "Authentication microservice", color: "#ef4444", status: "COMPLETED", total: 10, done: 10, updatedAt: "2026-02-28" },
  { id: "5", name: "DevOps", description: "CI/CD pipelines and infrastructure", color: "#8b5cf6", status: "ACTIVE", total: 5, done: 1, updatedAt: "2026-03-02" },
];

export default function ProjectsPage() {
  const active = projects.filter((p) => p.status === "ACTIVE");
  const completed = projects.filter((p) => p.status === "COMPLETED");

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="text-gray-500 mt-1">{active.length} active, {completed.length} completed</p>
        </div>
        <Link
          href="/projects/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          New Project
        </Link>
      </div>

      {/* Active Projects */}
      <section>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Active</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {active.map((project) => {
            const pct = Math.round((project.done / project.total) * 100);
            return (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-200 transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${project.color}20` }}
                  >
                    <FolderKanban className="w-5 h-5" style={{ color: project.color }} />
                  </div>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {project.updatedAt}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors mb-1">
                  {project.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{project.description}</p>
                <div>
                  <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                    <span>{project.done} of {project.total} tasks</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div
                      className="h-1.5 rounded-full"
                      style={{ width: `${pct}%`, backgroundColor: project.color }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}

          {/* New Project Card */}
          <Link
            href="/projects/new"
            className="bg-white rounded-xl p-5 shadow-sm border-2 border-dashed border-gray-200 hover:border-indigo-300 transition-colors flex flex-col items-center justify-center gap-3 text-gray-400 hover:text-indigo-500 min-h-[180px]"
          >
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <Plus className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium">Create Project</span>
          </Link>
        </div>
      </section>

      {/* Completed Projects */}
      {completed.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Completed</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {completed.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="bg-gray-50 rounded-xl p-5 border border-gray-100 hover:bg-white hover:shadow-sm transition-all group opacity-75 hover:opacity-100"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                </div>
                <h3 className="font-semibold text-gray-700 group-hover:text-indigo-600 transition-colors mb-1">
                  {project.name}
                </h3>
                <p className="text-sm text-gray-400 mb-3">{project.description}</p>
                <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">
                  100% Complete
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
