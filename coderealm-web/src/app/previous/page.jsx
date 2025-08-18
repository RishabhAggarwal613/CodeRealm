"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCcw, Clock3, RotateCcw, FolderOpen } from "lucide-react";
import Button from "@/components/ui/Button.jsx";
import Card from "@/components/ui/Card.jsx";
import Spinner from "@/components/ui/Spinner.jsx";
import { getRecentRooms } from "@/lib/api";

function fmt(ts) {
  try {
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return String(ts ?? "");
    return d.toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return String(ts ?? "");
  }
}

export default function Page() {
  const [rooms, setRooms] = useState([]);
  const [busy, setBusy] = useState(true);
  const [err, setErr] = useState("");

  async function load() {
    setBusy(true);
    setErr("");
    try {
      const data = await getRecentRooms();
      setRooms(Array.isArray(data) ? data : data?.rooms || []);
    } catch (e) {
      setErr(e?.message || "Failed to load history");
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const data = await getRecentRooms();
        if (live) setRooms(Array.isArray(data) ? data : data?.rooms || []);
      } catch (e) {
        if (live) setErr(e?.message || "Failed to load history");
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
            <Link href="/open" className="text-sm text-cyan-300 hover:text-cyan-200 hover:underline">
              Explore open rooms
            </Link>
            <Button
              onClick={load}
              variant="ghost"
              className="inline-flex items-center gap-2 hover:shadow-[0_0_22px_rgba(0,229,255,0.2)]"
              disabled={busy}
            >
              {busy ? <Spinner className="h-4 w-4" /> : <RefreshCcw className="h-4 w-4" />}
              Refresh
            </Button>
          </div>
        </div>

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-300 via-indigo-300 to-cyan-200">
            Previous Rooms
          </h1>
          <p className="mt-2 text-zinc-400">Reopen a room you recently visited.</p>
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
  const lastActive = room.updatedAt || room.lastActive || room.createdAt;

  return (
    <div className="relative group">
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-indigo-500/30 via-cyan-400/25 to-fuchsia-500/25 blur-xl transition-opacity opacity-60 group-hover:opacity-90" />
      <Card className="relative p-5 border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
        <div className="min-w-0">
          <h2 className="font-medium truncate text-zinc-100">{room.name || room.id}</h2>
          <p className="mt-1 text-xs text-zinc-400 flex items-center gap-2">
            <Clock3 className="h-4 w-4" />
            Last active: {fmt(lastActive)}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link href={`/realm/${room.id}`}>
            <Button className="w-full justify-center gap-2 hover:shadow-[0_0_26px_rgba(255,61,113,0.25)]">
              <RotateCcw className="h-4 w-4" />
              Reopen
            </Button>
          </Link>
          <Link href={`/open`}>
            <Button variant="secondary" className="w-full justify-center gap-2">
              <FolderOpen className="h-4 w-4" />
              Explore
            </Button>
          </Link>
        </div>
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
        <p className="text-sm text-zinc-300">No recent rooms found.</p>
        <div className="mt-4 flex items-center justify-center gap-3">
          <Link href="/open">
            <Button variant="secondary" className="inline-flex items-center gap-2">
              <FolderOpen className="h-4 w-4" />
              Explore open rooms
            </Button>
          </Link>
          <Link href="/create">
            <Button className="inline-flex items-center gap-2">
              Create a room
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
