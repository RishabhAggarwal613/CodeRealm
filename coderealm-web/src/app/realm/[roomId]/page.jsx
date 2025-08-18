"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Mic,
  MicOff,
  PhoneOff,
  Users,
  Bot,
  MessageSquareText,
  FolderTree,
} from "lucide-react";

import Controls from "@/components/realm/Controls.jsx";
import SidePanel from "@/components/realm/SidePanel.jsx";
import CodeEditor from "@/components/editor/CodeEditor.jsx";
import Terminal from "@/components/editor/Terminal.jsx";
import ChatPanel from "@/components/realm/ChatPanel.jsx";
import MemberList from "@/components/realm/MemberList.jsx";
import AiPanel from "@/components/realm/AiPanel.jsx";
import Card from "@/components/ui/Card.jsx";
import Button from "@/components/ui/Button.jsx";

export default function RoomPage({ params }) {
  const { roomId } = params;
  const router = useRouter();
  const [micOn, setMicOn] = useState(true);

  function toggleMic() {
    setMicOn((v) => !v);
  }
  function leaveRoom() {
    router.push("/open");
  }

  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(124,77,255,0.4),_transparent_60%)]" />
        <div className="absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.35),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,122,26,0.08),_transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-4 py-6 space-y-4">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold">
              Room: <span className="font-mono text-indigo-200">{roomId}</span>
            </h1>
            <p className="text-xs text-zinc-400">
              File Manager • Editor • Terminal • AI Chat • Room Chat • Members
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={toggleMic}
              variant="secondary"
              className={`gap-2 ${micOn ? "hover:shadow-[0_0_20px_rgba(0,229,255,0.2)]" : "hover:shadow-[0_0_20px_rgba(255,61,113,0.2)]"}`}
              aria-pressed={micOn}
            >
              {micOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
              {micOn ? "Mic On" : "Mic Off"}
            </Button>
            <Button
              onClick={leaveRoom}
              variant="ghost"
              className="gap-2 text-rose-300 hover:text-rose-200 hover:bg-rose-500/10"
            >
              <PhoneOff className="h-4 w-4" />
              Leave
            </Button>
            <Controls roomId={roomId} />
          </div>
        </div>

        {/* 3-column layout */}
        <div className="grid grid-rows-[auto] grid-cols-1 lg:grid-cols-[300px_1fr_360px] gap-4">
          {/* Left: SidePanel */}
          <aside className="min-h-[600px]">
            <div className="relative">
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-indigo-500/30 via-cyan-400/20 to-fuchsia-500/20 blur-xl" />
              <Card className="relative p-0 overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
                <div className="px-3 py-2 border-b border-white/10 flex items-center gap-2">
                  <FolderTree className="h-4 w-4 text-cyan-300" />
                  <h3 className="text-sm font-medium">Side Panel</h3>
                </div>
                <div className="p-2">
                  <SidePanel roomId={roomId} />
                </div>
              </Card>
            </div>
          </aside>

          {/* Center: Editor + Terminal */}
          <section className="min-h-[600px] grid grid-rows-[minmax(420px,1fr)_minmax(220px,0.55fr)] gap-4">
            <div className="relative">
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-indigo-500/35 via-cyan-400/25 to-fuchsia-500/25 blur-xl" />
              <Card className="relative p-0 h-full overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
                <div className="px-3 py-2 border-b border-white/10">
                  <h3 className="text-sm font-medium">Editor</h3>
                </div>
                <CodeEditor roomId={roomId} />
              </Card>
            </div>

            <div className="relative">
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-cyan-400/30 via-indigo-500/25 to-fuchsia-500/25 blur-xl" />
              <Card className="relative p-0 h-full overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
                <div className="px-3 py-2 border-b border-white/10">
                  <h3 className="text-sm font-medium">Terminal</h3>
                </div>
                <Terminal roomId={roomId} />
              </Card>
            </div>
          </section>

          {/* Right: AI + Chat + Members */}
          <aside className="min-h-[600px] grid grid-rows-[minmax(240px,1fr)_minmax(260px,1fr)_minmax(160px,auto)] gap-4">
            <div className="relative">
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-fuchsia-500/30 via-indigo-400/25 to-cyan-400/20 blur-xl" />
              <Card className="relative p-0 overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
                <div className="px-3 py-2 border-b border-white/10 flex items-center gap-2">
                  <Bot className="h-4 w-4 text-fuchsia-300" />
                  <h3 className="text-sm font-medium">AI Assistant</h3>
                </div>
                <div className="p-2">
                  <AiPanel roomId={roomId} />
                </div>
              </Card>
            </div>

            <div className="relative">
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-cyan-400/25 to-sky-400/20 blur-xl" />
              <Card className="relative p-0 overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
                <div className="px-3 py-2 border-b border-white/10 flex items-center gap-2">
                  <MessageSquareText className="h-4 w-4 text-cyan-300" />
                  <h3 className="text-sm font-medium">Room Chat</h3>
                </div>
                <div className="p-2">
                  <ChatPanel roomId={roomId} />
                </div>
              </Card>
            </div>

            <div className="relative">
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-indigo-500/25 via-cyan-400/20 to-fuchsia-400/20 blur-xl" />
              <Card className="relative p-0 overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
                <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-indigo-300" />
                    <h3 className="text-sm font-medium">Members</h3>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-zinc-300">
                    <span className="inline-flex items-center gap-1">
                      <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      speaking
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="inline-block h-2 w-2 rounded-full bg-zinc-400" />
                      muted/idle
                    </span>
                  </div>
                </div>
                <div className="p-2">
                  <MemberList roomId={roomId} />
                </div>
              </Card>
            </div>
          </aside>
        </div>

        {/* Mobile helper bar */}
        <div className="lg:hidden flex items-center justify-between gap-2 pt-1">
          <Link href="/open" className="text-sm text-cyan-300 hover:text-cyan-200 hover:underline">
            Browse open rooms
          </Link>
          <div className="flex items-center gap-2">
            <Button onClick={toggleMic} variant="secondary" className="gap-2">
              {micOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
              {micOn ? "Mic" : "Muted"}
            </Button>
            <Button onClick={leaveRoom} variant="ghost" className="text-rose-300 hover:text-rose-200">
              Leave
            </Button>
          </div>
        </div>
      </div>

      {/* Speaking ring (works with MemberList data attribute) */}
      <style jsx global>{`
        [data-speaking="true"] .avatar,
        .is-speaking .avatar {
          box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.6), 0 0 16px rgba(16, 185, 129, 0.35);
          border-radius: 9999px;
        }
      `}</style>
    </main>
  );
}
