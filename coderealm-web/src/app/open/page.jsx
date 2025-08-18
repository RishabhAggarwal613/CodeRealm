"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Users, ArrowLeft, RefreshCcw, Code2, Globe, Lock } from "lucide-react";
import Button from "@/components/ui/Button.jsx";
import Card from "@/components/ui/Card.jsx";
import Spinner from "@/components/ui/Spinner.jsx";
import { getOpenRooms } from "@/lib/api";

export default function Page() {
  const [rooms, setRooms] = useState([]);
  const [busy, setBusy] = useState(true);
  const [err, setErr] = useState("");

  async function load() {
    setBusy(true);
    setErr("");
    try {
      const data = await getOpenRooms();
      setRooms(Array.isArray(data) ? data : data?.rooms || []);
    } catch (e) {
      setErr(e?.message || "Failed to load rooms");
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const data = await getOpenRooms();
        if (live) setRooms(Array.isArray(data) ? data : data?.rooms || []);
      } catch (e) {
        if (live) setErr(e?.message || "Failed to load rooms");
      } finally {
        if (live) setBusy(false);
      }
    })();
    return () => {
      live = false;
    };
  }, []);

  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      {/* Ambient colorful background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(124,77,255,0.5),_transparent_60%)]" />
        <div className="absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-40 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.45),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,122,26,0.12),_transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-10">
        {/* Top bar */}
        <div className="mb-6 flex items-center justify-between gap-2">
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-300 hover:text-white transition">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back to Home</span>
          </Link>

          <div className="flex items-center gap-3">
            <Button
              onClick={load}
              variant="ghost"
              className="inline-flex items-center gap-2 hover:shadow-[0_0_22px_rgba(0,229,255,0.2)]"
              disabled={busy}
            >
              {busy ? <Spinner className="h-4 w-4" /> : <RefreshCcw className="h-4 w-4" />}
              Refresh
            </Button>
            <Link href="/create">
              <Button className="inline-flex items-center gap-2">
                <Code2 className="h-4 w-4" />
                Create room
              </Button>
            </Link>
          </div>
        </div>

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-cyan-200 to-sky-300">
            Open Rooms
          </h1>
          <p className="mt-2 text-zinc-400">Public sessions you can join right now.</p>
        </header>

        {/* Error state */}
        {err ? (
          <div className="relative mb-6">
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-pink-500/30 via-rose-500/20 to-orange-400/20 blur-xl" aria-hidden />
            <Card className="relative border border-white/10 bg-white/5 backdrop-blur-xl p-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-red-300">{err}</p>
                <Button onClick={load} variant="secondary" className="gap-2">
                  <RefreshCcw className="h-4 w-4" />
                  Retry
                </Button>
              </div>
            </Card>
          </div>
        ) : null}

        {/* Grid */}
        <section>
          {busy ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : rooms.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
              {rooms.map((r) => (
                <RoomCard key={r.id} room={r} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function RoomCard({ room }) {
  const isPublic =
    typeof room.public === "boolean"
      ? room.public
      : /public/i.test(room.visibility || "public");

  return (
    <div className="relative group">
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-indigo-500/30 via-cyan-400/25 to-fuchsia-500/25 blur-xl transition-opacity opacity-60 group-hover:opacity-90" />
      <Card className="relative p-5 border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-medium truncate text-zinc-100">{room.name || room.id}</h2>
            <p className="text-xs text-zinc-400 line-clamp-2 mt-1">
              {room.description || "Live collaborative coding room"}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs text-zinc-300 shrink-0">
            <Users className="h-4 w-4" />
            {room.count ?? 1}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {room.language ? (
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-cyan-200">
              <Code2 className="inline-block mr-1 h-3 w-3" />
              {room.language}
            </span>
          ) : null}
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-indigo-200">
            {isPublic ? (
              <>
                <Globe className="inline-block mr-1 h-3 w-3" /> Public
              </>
            ) : (
              <>
                <Lock className="inline-block mr-1 h-3 w-3" /> Private
              </>
            )}
          </span>
          {room.host ? (
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-pink-200">
              Host: {room.host}
            </span>
          ) : null}
        </div>

        <Link href={`/realm/${room.id}`} className="mt-4 block">
          <Button className="w-full justify-center hover:shadow-[0_0_26px_rgba(0,229,255,0.25)]">Join</Button>
        </Link>
      </Card>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="relative">
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-white/10 to-white/5 blur-xl" />
      <Card className="relative p-5 border border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="h-4 w-2/3 rounded bg-white/10 animate-pulse" />
        <div className="mt-2 h-3 w-full rounded bg-white/10 animate-pulse" />
        <div className="mt-1 h-3 w-5/6 rounded bg-white/10 animate-pulse" />
        <div className="mt-4 h-9 w-full rounded bg-white/10 animate-pulse" />
      </Card>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="relative mt-6">
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-indigo-500/30 via-cyan-400/20 to-fuchsia-500/20 blur-xl" aria-hidden />
      <Card className="relative border border-white/10 bg-white/5 backdrop-blur-xl p-6 text-center">
        <p className="text-sm text-zinc-300">No rooms are open right now.</p>
        <div className="mt-4 flex items-center justify-center gap-3">
          <Link href="/create">
            <Button className="inline-flex items-center gap-2">
              <Code2 className="h-4 w-4" />
              Create one
            </Button>
          </Link>
          <Button
            onClick={() => window.location.reload()}
            variant="secondary"
            className="inline-flex items-center gap-2"
          >
            <RefreshCcw className="h-4 w-4" />
            Refresh
          </Button>
        </div>
      </Card>
    </div>
  );
}
