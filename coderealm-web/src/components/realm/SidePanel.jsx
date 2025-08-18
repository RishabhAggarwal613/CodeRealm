"use client";

import { useState } from "react";
import FileManager from "@/components/editor/FileManager.jsx";

export default function SidePanel({ roomId }) {
  const [tab, setTab] = useState("files");
  const [files, setFiles] = useState([{ id: "main", name: "main.js" }]);
  const [active, setActive] = useState("main");

  function create(name) {
    const id = `${Date.now()}`;
    setFiles((f) => [...f, { id, name }]);
    setActive(id);
  }
  function rename(id, name) {
    setFiles((f) => f.map((x) => (x.id === id ? { ...x, name } : x)));
  }
  function del(id) {
    setFiles((f) => f.filter((x) => x.id !== id));
    if (active === id) setActive("main");
  }

  return (
    <div className="mt-3">
      {/* Segmented tabs */}
      <div className="grid grid-cols-3 text-sm rounded-lg border border-white/10 overflow-hidden bg-white/5 backdrop-blur">
        {["files", "info", "settings"].map((t) => {
          const activeTab = tab === t;
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-2 py-1.5 transition ${
                activeTab ? "bg-white/10 font-medium" : "hover:bg-white/7 text-zinc-300"
              }`}
            >
              {t[0].toUpperCase() + t.slice(1)}
            </button>
          );
        })}
      </div>

      <div className="mt-3">
        {tab === "files" && (
          <FileManager
            files={files}
            activeId={active}
            onOpen={setActive}
            onCreate={create}
            onRename={rename}
            onDelete={del}
          />
        )}

        {tab === "info" && (
          <div className="text-sm text-zinc-300 rounded-lg border border-white/10 bg-white/5 p-3">
            Room ID: <span className="font-mono text-cyan-300">{roomId}</span>
          </div>
        )}

        {tab === "settings" && (
          <div className="text-sm text-zinc-300 rounded-lg border border-white/10 bg-white/5 p-3">
            Settings coming soon.
          </div>
        )}
      </div>
    </div>
  );
}
