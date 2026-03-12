import {
  CheckSquare,
  Clock,
  AlertCircle,
  FolderKanban,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { cn, STATUS_COLORS, STATUS_LABELS, PRIORITY_COLORS, formatDate } from "@/lib/utils";

// Mock data — replace with prisma queries after db:push
const stats = [
  { label: "Total Tasks", value: 24, icon: CheckSquare, color: "text-indigo-600", bg: "bg-indigo-50" },
  { label: "In Progress", value: 7, icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Due Today", value: 3, icon: Clock, color: "text-orange-600", bg: "bg-orange-50" },
  { label: "Overdue", value: 2, icon: AlertCircle, color: "text-red-600", bg: "bg-red-50" },
];

const recentTasks = [
  { id: "1", title: "Design landing page hero section", status: "IN_PROGRESS" as const, priority: "HIGH" as const, dueDate: "2026-03-05", project: "Marketing Site" },
  { id: "2", title: "Set up Prisma database schema", status: "DONE" as const, priority: "URGENT" as const, dueDate: "2026-03-03", project: "Apex Tasks" },
  { id: "3", title: "Write API documentation", status: "TODO" as const, priority: "MEDIUM" as const, dueDate: "2026-03-08", project: "API Project" },
  { id: "4", title: "Code review: auth module", status: "IN_REVIEW" as const, priority: "HIGH" as const, dueDate: "2026-03-04", project: "Auth Service" },
  { id: "5", title: "Deploy staging environment", status: "TODO" as const, priority: "LOW" as const, dueDate: "2026-03-10", project: "DevOps" },
];

const projects = [
  { id: "1", name: "Marketing Site", color: "#6366f1", total: 8, done: 5 },
  { id: "2", name: "Apex Tasks", color: "#10b981", total: 12, done: 4 },
  { id: "3", name: "API Project", color: "#f59e0b", total: 6, done: 2 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Good morning! 👋</h1>
        <p className="text-gray-500 mt-1">Here&apos;s what&apos;s on your plate today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">{label}</span>
              <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center", bg)}>
                <Icon className={cn("w-5 h-5", color)} />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Tasks */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Recent Tasks</h2>
            <Link href="/tasks" className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-gray-50 transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{task.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{task.project}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", PRIORITY_COLORS[task.priority])}>
                    {task.priority}
                  </span>
                  <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", STATUS_COLORS[task.status])}>
                    {STATUS_LABELS[task.status]}
                  </span>
                  <span className="text-xs text-gray-400 w-20 text-right">{formatDate(task.dueDate)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Progress */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Projects</h2>
            <Link href="/projects" className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="px-6 py-4 space-y-5">
            {projects.map((project) => {
              const pct = Math.round((project.done / project.total) * 100);
              return (
                <Link key={project.id} href={`/projects/${project.id}`} className="block group">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: project.color }}
                      />
                      <span className="text-sm font-medium text-gray-800 group-hover:text-indigo-600 transition-colors">
                        {project.name}
                      </span>
                    </div>
                    <span className="text-xs text-gray-400">
                      {project.done}/{project.total}
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div
                      className="h-1.5 rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: project.color }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{pct}% complete</p>
                </Link>
              );
            })}
          </div>

          <div className="px-6 pb-4">
            <Link
              href="/projects/new"
              className="flex items-center justify-center gap-2 w-full py-2.5 border-2 border-dashed border-gray-200 rounded-lg text-sm text-gray-400 hover:border-indigo-300 hover:text-indigo-500 transition-colors"
            >
              <FolderKanban className="w-4 h-4" />
              New Project
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
