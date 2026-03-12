"use client";

import { useState } from "react";
import { Search, Filter, Plus, ChevronDown } from "lucide-react";
import { cn, STATUS_COLORS, STATUS_LABELS, PRIORITY_COLORS, formatDate } from "@/lib/utils";

type Status = "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE";
type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

interface Task {
  id: string;
  title: string;
  status: Status;
  priority: Priority;
  dueDate: string;
  project: string;
  assignee: string;
}

// Mock data — wire to Prisma after db:push
const mockTasks: Task[] = [
  { id: "1", title: "Design landing page hero section", status: "IN_PROGRESS", priority: "HIGH", dueDate: "2026-03-05", project: "Marketing Site", assignee: "You" },
  { id: "2", title: "Set up Prisma database schema", status: "DONE", priority: "URGENT", dueDate: "2026-03-03", project: "Apex Tasks", assignee: "You" },
  { id: "3", title: "Write API documentation", status: "TODO", priority: "MEDIUM", dueDate: "2026-03-08", project: "API Project", assignee: "You" },
  { id: "4", title: "Code review: auth module", status: "IN_REVIEW", priority: "HIGH", dueDate: "2026-03-04", project: "Auth Service", assignee: "You" },
  { id: "5", title: "Deploy staging environment", status: "TODO", priority: "LOW", dueDate: "2026-03-10", project: "DevOps", assignee: "You" },
  { id: "6", title: "Fix mobile navigation bug", status: "TODO", priority: "URGENT", dueDate: "2026-03-04", project: "Marketing Site", assignee: "You" },
  { id: "7", title: "Add user settings page", status: "IN_PROGRESS", priority: "MEDIUM", dueDate: "2026-03-12", project: "Apex Tasks", assignee: "You" },
];

const allStatuses: Status[] = ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"];
const allPriorities: Priority[] = ["LOW", "MEDIUM", "HIGH", "URGENT"];

export default function TasksPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | "ALL">("ALL");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "ALL">("ALL");

  const filtered = mockTasks.filter((t) => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.project.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "ALL" || t.status === statusFilter;
    const matchPriority = priorityFilter === "ALL" || t.priority === priorityFilter;
    return matchSearch && matchStatus && matchPriority;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Tasks</h1>
          <p className="text-gray-500 mt-1">{filtered.length} tasks</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium">
          <Plus className="w-4 h-4" />
          New Task
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            className="px-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as Status | "ALL")}
          >
            <option value="ALL">All Statuses</option>
            {allStatuses.map((s) => (
              <option key={s} value={s}>{STATUS_LABELS[s]}</option>
            ))}
          </select>

          <select
            className="px-3 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as Priority | "ALL")}
          >
            <option value="ALL">All Priorities</option>
            {allPriorities.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Task Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Task <ChevronDown className="inline w-3 h-3" />
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Project</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Priority</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Due Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-12 text-gray-400">
                  No tasks match your filters.
                </td>
              </tr>
            ) : (
              filtered.map((task) => (
                <tr key={task.id} className="hover:bg-gray-50 transition-colors cursor-pointer">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={task.status === "DONE"}
                        readOnly
                        className="w-4 h-4 rounded border-gray-300 text-indigo-600"
                      />
                      <span className={cn("font-medium text-gray-800", task.status === "DONE" && "line-through text-gray-400")}>
                        {task.title}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-gray-500">{task.project}</td>
                  <td className="px-4 py-3.5">
                    <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", STATUS_COLORS[task.status])}>
                      {STATUS_LABELS[task.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", PRIORITY_COLORS[task.priority])}>
                      {task.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-gray-500">{formatDate(task.dueDate)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
