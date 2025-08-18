"use client";

import { useState } from "react";
import Button from "@/components/ui/Button.jsx";
import { FolderPlus, File, Pencil, Trash2, Check, X } from "lucide-react";

export default function FileManager({
  files = [],
  activeId,
  onOpen,
  onCreate,
  onRename,
  onDelete,
}) {
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState("");
  const [renaming, setRenaming] = useState(null);
  const [renameDraft, setRenameDraft] = useState("");

  return (
    <div className="flex flex-col gap-3">
      {/* Top row */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-zinc-200">Files</h3>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => setCreating((v) => !v)}
          className="gap-1 hover:shadow-[0_0_16px_rgba(0,229,255,0.2)]"
          aria-expanded={creating}
        >
          <FolderPlus className="h-4 w-4" />
          <span>New</span>
        </Button>
      </div>

      {/* Create input */}
      {creating ? (
        <div className="flex items-center gap-2">
          <input
            className="h-8 w-full rounded-md border border-white/10 bg-white/5 px-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-400/60"
            placeholder="main.js"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const name = draft.trim();
                if (name) {
                  onCreate?.(name);
                  setDraft("");
                  setCreating(false);
                }
              }
              if (e.key === "Escape") {
                setDraft("");
                setCreating(false);
              }
            }}
            autoFocus
          />
          <Button
            size="sm"
            onClick={() => {
              const name = draft.trim();
              if (!name) return;
              onCreate?.(name);
              setDraft("");
              setCreating(false);
            }}
            aria-label="Create file"
            className="hover:shadow-[0_0_16px_rgba(124,77,255,0.25)]"
          >
            <Check className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setDraft("");
              setCreating(false);
            }}
            aria-label="Cancel"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : null}

      {/* List */}
      <div
        className="space-y-1.5 overflow-y-auto pr-1"
        role="listbox"
        aria-label="Files"
      >
        {files.length === 0 ? (
          <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-3 text-xs text-zinc-400 text-center">
            No files yet. Create one to get started.
          </div>
        ) : (
          files.map((f) => {
            const isActive = f.id === activeId;
            const ren = renaming === f.id;

            return (
              <div
                key={f.id}
                role="option"
                aria-selected={isActive}
                className={`group relative flex items-center justify-between rounded-md px-2 py-1.5 text-sm transition
                  ${isActive ? "bg-white/10 ring-1 ring-cyan-400/30" : "hover:bg-white/7 hover:ring-1 hover:ring-white/10"}
                `}
              >
                {/* Accent bar */}
                <span
                  aria-hidden
                  className={`pointer-events-none absolute left-0 top-0 h-full w-1 rounded-l-md transition-opacity
                    ${isActive ? "opacity-100 bg-gradient-to-b from-cyan-400 to-indigo-500" : "opacity-0 group-hover:opacity-100 bg-white/20"}
                  `}
                />

                <button
                  className="flex flex-1 items-center gap-2 text-left min-w-0"
                  onClick={() => onOpen?.(f.id)}
                  title={f.name}
                >
                  <File className="h-4 w-4 text-cyan-300 shrink-0" />
                  {ren ? (
                    <input
                      className="h-7 w-full rounded-md border border-white/10 bg-white/5 px-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-400/60"
                      value={renameDraft}
                      onChange={(e) => setRenameDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          const name = renameDraft.trim();
                          if (name) onRename?.(f.id, name);
                          setRenaming(null);
                          setRenameDraft("");
                        }
                        if (e.key === "Escape") {
                          setRenaming(null);
                          setRenameDraft("");
                        }
                      }}
                      autoFocus
                    />
                  ) : (
                    <span className={`truncate ${isActive ? "text-zinc-100" : "text-zinc-200"}`}>
                      {f.name}
                    </span>
                  )}
                </button>

                {/* Actions */}
                {ren ? (
                  <div className="ml-2 flex items-center gap-1">
                    <button
                      className="p-1 rounded hover:bg-white/10"
                      onClick={() => {
                        const name = renameDraft.trim();
                        if (name) onRename?.(f.id, name);
                        setRenaming(null);
                        setRenameDraft("");
                      }}
                      aria-label="Confirm rename"
                      title="Confirm"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      className="p-1 rounded hover:bg-white/10"
                      onClick={() => {
                        setRenaming(null);
                        setRenameDraft("");
                      }}
                      aria-label="Cancel rename"
                      title="Cancel"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <div className="ml-2 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    <button
                      className="p-1 rounded hover:bg-white/10"
                      onClick={() => {
                        setRenaming(f.id);
                        setRenameDraft(f.name);
                      }}
                      aria-label="Rename file"
                      title="Rename"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      className="p-1 rounded hover:bg-white/10"
                      onClick={() => onDelete?.(f.id)}
                      aria-label="Delete file"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
