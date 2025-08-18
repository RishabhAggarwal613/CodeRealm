"use client";

import { useState } from "react";
import { Mic, MicOff, Video, VideoOff, Share2, PhoneOff } from "lucide-react";
import Button from "@/components/ui/Button.jsx";
import { useRouter } from "next/navigation";

export default function Controls({ roomId }) {
  const [mic, setMic] = useState(true);
  const [cam, setCam] = useState(false);
  const router = useRouter();

  function copyLink() {
    try {
      navigator.clipboard.writeText(window.location.href);
    } catch {}
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        size="sm"
        variant={mic ? "secondary" : "primary"}
        onClick={() => setMic((v) => !v)}
        aria-label={mic ? "Mute mic" : "Unmute mic"}
        className={`gap-1 ${mic ? "hover:shadow-[0_0_18px_rgba(0,229,255,0.25)]" : "hover:shadow-[0_0_18px_rgba(255,61,113,0.25)]"}`}
      >
        {mic ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
        <span className="hidden sm:inline">{mic ? "Mic On" : "Mic Off"}</span>
      </Button>

      <Button
        size="sm"
        variant={cam ? "secondary" : "primary"}
        onClick={() => setCam((v) => !v)}
        aria-label={cam ? "Turn camera off" : "Turn camera on"}
        className="gap-1"
      >
        {cam ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
        <span className="hidden sm:inline">{cam ? "Camera" : "Cam Off"}</span>
      </Button>

      <Button size="sm" variant="secondary" onClick={copyLink} className="gap-1">
        <Share2 className="h-4 w-4" />
        <span className="hidden sm:inline">Share</span>
      </Button>

      <Button
        size="sm"
        variant="ghost"
        onClick={() => router.push("/open")}
        className="gap-1 text-rose-300 hover:text-rose-200 hover:bg-rose-500/10"
      >
        <PhoneOff className="h-4 w-4" />
        <span className="hidden sm:inline">Leave</span>
      </Button>
    </div>
  );
}
