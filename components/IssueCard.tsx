"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Issue, Status } from "@/lib/types";
import { STATUSES } from "@/lib/types";

interface Props {
  issue: Issue;
  onStatusChange: (id: string, status: Status) => void;
}

export default function IssueCard({ issue, onStatusChange }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: issue.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group mb-2 cursor-grab rounded-lg border p-3 shadow-sm transition-all active:cursor-grabbing ${
        isDragging
          ? "border-indigo-500/50 bg-zinc-800 opacity-40 shadow-none"
          : "border-zinc-800 bg-zinc-900 hover:border-zinc-700 hover:bg-zinc-800/70 hover:shadow-md"
      }`}
      {...attributes}
      {...listeners}
    >
      <div className="mb-2 text-sm font-medium text-zinc-100">{issue.title}</div>
      <select
        className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-2 py-1 text-xs text-zinc-300 outline-none transition-colors hover:border-zinc-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40"
        value={issue.status}
        onPointerDown={(e) => e.stopPropagation()}
        onChange={(e) => onStatusChange(issue.id, e.target.value as Status)}
      >
        {STATUSES.map((s) => (
          <option key={s.key} value={s.key}>
            {s.label}
          </option>
        ))}
      </select>
    </div>
  );
}
