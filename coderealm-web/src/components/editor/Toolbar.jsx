"use client";

import Button from "@/components/ui/Button.jsx";
import { Play, Save, Share2, Wand2 } from "lucide-react";
import LanguagePicker from "./LanguagePicker.jsx";

export default function Toolbar({
  language,
  onLanguageChange,
  onRun,
  onFormat, // may be undefined for some languages
  onSave,
  onShare,
  right,
}) {
  const canFormat = typeof onFormat === "function";

  return (
    <div className="sticky top-0 z-10">
      {/* soft gradient hairline */}
      <div
        aria-hidden
        className="h-[1px] w-full bg-gradient-to-r from-indigo-500/40 via-cyan-400/30 to-fuchsia-500/40"
      />
      <div className="relative flex items-center justify-between gap-2 border-b border-white/10 bg-white/5 backdrop-blur-md px-3 py-2">
        {/* Left controls */}
        <div className="flex items-center gap-2">
          {/* Segmented on md+; native select on small */}
          <div className="hidden md:block">
            <LanguagePicker
              value={language}
              onChange={onLanguageChange}
              variant="segmented"
              aria-label="Editor language"
            />
          </div>
          <div className="md:hidden">
            <LanguagePicker
              value={language}
              onChange={onLanguageChange}
              aria-label="Editor language"
            />
          </div>

          <Button
            size="sm"
            onClick={onRun}
            className="gap-1 hover:shadow-[0_0_18px_rgba(0,229,255,0.25)]"
            title="Run (Cmd/Ctrl + Enter)"
          >
            <Play className="h-4 w-4" />
            <span>Run</span>
          </Button>

          <Button
            size="sm"
            variant="secondary"
            onClick={canFormat ? onFormat : undefined}
            disabled={!canFormat}
            className="gap-1 hover:shadow-[0_0_16px_rgba(124,77,255,0.22)] disabled:opacity-60"
            title={canFormat ? "Format (Shift+Alt+F)" : "Format not available for this language"}
          >
            <Wand2 className="h-4 w-4" />
            <span>Format</span>
          </Button>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {right}
          <Button
            size="sm"
            variant="secondary"
            onClick={onSave}
            className="gap-1 hover:shadow-[0_0_16px_rgba(198,255,0,0.22)]"
            title="Save (Cmd/Ctrl + S)"
          >
            <Save className="h-4 w-4" />
            <span>Save</span>
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={onShare}
            className="gap-1 hover:shadow-[0_0_16px_rgba(0,229,255,0.18)]"
            title="Copy share link"
          >
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
