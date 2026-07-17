"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { Issue, Status } from "@/lib/types";
import IssueCard from "./IssueCard";

interface Props {
  status: Status;
  label: string;
  issues: Issue[];
  onStatusChange: (id: string, status: Status) => void;
}

const STATUS_ACCENT: Record<Status, string> = {
  backlog: "bg-zinc-500",
  todo: "bg-blue-500",
  in_progress: "bg-amber-500",
  done: "bg-emerald-500",
};

export default function Column({ status, label, issues, onStatusChange }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div
      ref={setNodeRef}
      className={`flex min-h-[300px] flex-col rounded-xl border p-3 transition-colors ${
        isOver
          ? "border-indigo-500 bg-indigo-500/5 ring-1 ring-indigo-500/40"
          : "border-zinc-800 bg-zinc-900/50"
      }`}
    >
      <h2 className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-zinc-400">
        <span className="flex items-center gap-2">
          <span className={`h-1.5 w-1.5 rounded-full ${STATUS_ACCENT[status]}`} />
          {label}
        </span>
        <span className="rounded-full bg-zinc-800 px-1.5 py-0.5 text-[11px] font-medium text-zinc-500">
          {issues.length}
        </span>
      </h2>
      <SortableContext items={issues.map((i) => i.id)} strategy={verticalListSortingStrategy}>
        {issues.map((issue) => (
          <IssueCard key={issue.id} issue={issue} onStatusChange={onStatusChange} />
        ))}
      </SortableContext>
      {issues.length === 0 && (
        <div className="flex items-center justify-center rounded-lg border border-dashed border-zinc-800/80 py-8 text-center text-xs text-zinc-500">
          No issues
        </div>
      )}
    </div>
  );
}
