"use client";

import React, { useState } from "react";
import { FiTrash2, FiEdit3, FiCheck, FiX, FiClock, FiCalendar } from "react-icons/fi";
import { deleteTodo, updateTodo } from "@/service";

interface CardProps {
  id: string;
  title?: string;
  name?: string;
  note?: string;
  createdAt?: string;
  updatedAt?: string;
}

const Card: React.FC<CardProps> = ({ id, title, name, note, createdAt }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(title || name || "");
  const [newNote, setNewNote] = useState(note || "");

  const displayTitle = title || name || "Untitled Task";
  const displayNote = note || "No additional details";

  const dateObj = createdAt ? new Date(createdAt) : new Date();
  const formattedDate = dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const formattedTime = dateObj.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  const handleUpdate = async () => {
    if (newTitle.trim()) {
      await updateTodo(id, newTitle, newNote);
      setIsEditing(false);
    }
  };

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this task?")) {
      await deleteTodo(id);
    }
  };

  if (isEditing) {
    return (
      <div className="relative flex flex-col gap-3 rounded-2xl border border-blue-500/50 bg-blue-950/30 p-5 shadow-[0_0_30px_-10px_rgba(59,130,246,0.3)] backdrop-blur-xl transition-all">
        <div className="absolute inset-0 -z-10 bg-blue-500/5" />
        
        <label className="text-xs font-semibold uppercase tracking-wider text-blue-400">Edit Task</label>
        
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder-white/30 outline-none focus:border-blue-500 focus:bg-black/60 focus:ring-1 focus:ring-blue-500"
          placeholder="Task title..."
          autoFocus
        />
        <textarea
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          rows={2}
          className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-slate-300 placeholder-white/30 outline-none focus:border-indigo-500 focus:bg-black/60 focus:ring-1 focus:ring-indigo-500"
          placeholder="Add a note..."
        />
        
        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={() => setIsEditing(false)}
            className="flex items-center gap-1.5 rounded-lg bg-white/5 px-4 py-2 text-xs font-bold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <FiX /> Cancel
          </button>
          <button
            onClick={handleUpdate}
            className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-500 hover:shadow-blue-500/40"
          >
            <FiCheck /> Save Changes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-[#0f172a]/40 p-6 shadow-lg backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-[#0f172a]/60 hover:shadow-2xl hover:shadow-black/50">
      
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-500/10 blur-[50px] transition-all duration-500 group-hover:bg-blue-500/20" />
      
      <div className="relative z-10 mb-6">
        <h3 className="mb-2 text-xl font-bold leading-tight text-white group-hover:text-blue-200 transition-colors">
          {displayTitle}
        </h3>
        <p className="text-sm leading-relaxed text-slate-400 group-hover:text-slate-300 transition-colors">
          {displayNote}
        </p>
      </div>

      <div className="relative z-10 mt-auto flex items-end justify-between border-t border-white/5 pt-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wide text-slate-500 transition-colors group-hover:text-slate-400">
            <FiCalendar className="text-blue-500" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wide text-slate-500 transition-colors group-hover:text-slate-400">
            <FiClock className="text-indigo-500" />
            <span>{formattedTime}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="group/btn flex h-9 w-9 items-center justify-center rounded-lg border border-white/5 bg-white/5 text-slate-400 transition-all hover:border-blue-500/30 hover:bg-blue-500/20 hover:text-blue-400"
            title="Edit"
          >
            <FiEdit3 className="text-lg" />
          </button>
          <button
            onClick={handleDelete}
            className="group/btn flex h-9 w-9 items-center justify-center rounded-lg border border-white/5 bg-white/5 text-slate-400 transition-all hover:border-red-500/30 hover:bg-red-500/20 hover:text-red-400"
            title="Delete"
          >
            <FiTrash2 className="text-lg" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;