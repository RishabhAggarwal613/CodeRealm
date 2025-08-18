import Badge from "@/components/ui/Badge.jsx";
import { Mic, MicOff, Volume2 } from "lucide-react";

export default function MemberList({ roomId, members = [] }) {
  // Expect: { id, name, role, mic?: boolean, speaking?: boolean }
  const list = members.length
    ? members
    : [
        { id: "1", name: "You", role: "owner", mic: true, speaking: false },
        { id: "2", name: "Teammate", role: "editor", mic: true, speaking: true },
      ];

  return (
    <div className="h-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
      <div className="px-3 py-2 border-b border-white/10">
        <h3 className="text-sm font-medium">Members</h3>
      </div>
      <div className="p-2 space-y-1">
        {list.map((m) => (
          <div
            key={m.id}
            className={`flex items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-white/7 transition ${
              m.speaking ? "ring-1 ring-emerald-400/40" : ""
            }`}
            data-speaking={m.speaking ? "true" : "false"}
          >
            <div className="flex items-center gap-2 min-w-0">
              {/* avatar */}
              <div
                className={`avatar grid h-6 w-6 place-items-center rounded-full text-[10px] font-medium text-white
                  ${m.speaking ? "bg-emerald-500 animate-pulse" : "bg-gradient-to-br from-indigo-500 to-cyan-500"}`}
                title={m.name}
              >
                {m.name?.[0]?.toUpperCase() || "?"}
              </div>
              <span className="truncate">{m.name}</span>
              <Badge variant="default">{m.role}</Badge>
            </div>
            <div className="flex items-center gap-2">
              {m.mic ? (
                <Mic className={`h-4 w-4 ${m.speaking ? "text-emerald-400" : "text-zinc-400"}`} />
              ) : (
                <MicOff className="h-4 w-4 text-zinc-400" />
              )}
              {m.speaking ? <Volume2 className="h-4 w-4 text-emerald-400" /> : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
