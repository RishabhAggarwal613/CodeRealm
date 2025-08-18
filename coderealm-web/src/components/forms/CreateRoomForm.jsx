// components/forms/CreateRoomForm.jsx
"use client";

import { useMemo, useState } from "react";
import { Eye, EyeOff, RefreshCw, Link2, Copy, Share2 } from "lucide-react";

function rand(len, dict) {
  const arr = new Uint32Array(len);
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < len; i++) arr[i] = Math.floor(Math.random() * 0xffffffff);
  }
  let s = "";
  for (let i = 0; i < len; i++) s += dict[arr[i] % dict.length];
  return s;
}
const randomPassword = (len = 12) =>
  rand(len, "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^*-_=+");
const randomId = (len = 12) => rand(len, "abcdefghijklmnopqrstuvwxyz0123456789");

export default function CreateRoomForm() {
  const [name, setName] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [visibility, setVisibility] = useState("public"); // public | private | invite

  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  const [plannedRoomId, setPlannedRoomId] = useState("");
  const [invitePassword, setInvitePassword] = useState("");
  const [inviteLink, setInviteLink] = useState("");
  const [copied, setCopied] = useState(false);

  const canSubmit = useMemo(() => {
    if (!name.trim()) return false;
    if (visibility === "private" && password.length < 6) return false;
    if (visibility === "invite" && !inviteLink) return false;
    return true;
  }, [name, visibility, password, inviteLink]);

  function buildInviteLink(roomId, pw) {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://coderealm.app";
    const u = new URL(origin);
    u.pathname = "/join";
    u.searchParams.set("room", roomId);
    u.searchParams.set("code", pw);
    return u.toString();
  }

  function handleGenerateInvite() {
    const rid = plannedRoomId || randomId();
    const pw = randomPassword();
    setPlannedRoomId(rid);
    setInvitePassword(pw);
    setInviteLink(buildInviteLink(rid, pw));
    setCopied(false);
  }

  async function handleCopy() {
    if (!inviteLink) return;
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  async function handleShare() {
    if (!inviteLink) return;
    if (navigator.share) {
      try {
        await navigator.share({ title: "CodeRealm Invite", text: name || "Join my room", url: inviteLink });
      } catch {}
    } else {
      handleCopy();
    }
  }

  async function onSubmit(e) {
    e.preventDefault();
    const payload = {
      name,
      language,
      visibility,
      password: visibility === "private" ? password : visibility === "invite" ? invitePassword : undefined,
      plannedRoomId: visibility === "invite" ? plannedRoomId : undefined,
    };
    // TODO: POST to your API with payload
    const nextId = plannedRoomId || randomId(10);
    window.location.href = `/realm/${nextId}`;
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-4 sm:gap-5 max-w-full">
      <label className="grid gap-2">
        <span className="text-sm text-zinc-200">Room name</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Frontend Pairing Session"
          className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
        />
      </label>

      <label className="grid gap-2">
        <span className="text-sm text-zinc-200">Language</span>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
        >
          <option value="javascript">JavaScript</option>
          <option value="typescript">TypeScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
        </select>
      </label>

      <fieldset className="grid gap-3">
        <legend className="text-sm text-zinc-200">Visibility</legend>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {[
            { id: "public", label: "Public" },
            { id: "private", label: "Private" },
            { id: "invite", label: "Invite-only" },
          ].map(({ id, label }) => (
            <label
              key={id}
              className={`flex items-center justify-between rounded-xl border px-3 py-2 text-sm ${
                visibility === id ? "border-cyan-400/50 bg-white/10" : "border-white/10 bg-white/5 hover:bg-white/10"
              }`}
            >
              <span className="text-zinc-200">{label}</span>
              <input
                type="radio"
                name="visibility"
                value={id}
                checked={visibility === id}
                onChange={() => setVisibility(id)}
                className="h-4 w-4 accent-cyan-400"
              />
            </label>
          ))}
        </div>
      </fieldset>

      {visibility === "private" && (
        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-200">Room password</span>
            <button
              type="button"
              onClick={() => setPassword(randomPassword())}
              className="text-xs text-cyan-300 hover:text-cyan-200"
            >
              Generate
            </button>
          </div>
          <div className="relative">
            <input
              type={showPw ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              placeholder="Min 6 characters"
              className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 pr-9 text-sm text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute right-2 top-1/2 -translate-y-1/2 opacity-90 hover:opacity-100"
              aria-label={showPw ? "Hide password" : "Show password"}
            >
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <p className="text-xs text-zinc-400">Only users with the password can enter.</p>
        </div>
      )}

      {visibility === "invite" && (
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm text-zinc-200">Invite link (includes auto-generated password)</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleGenerateInvite}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/10 px-2.5 py-1.5 text-xs text-zinc-100 hover:bg-white/15"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Generate
              </button>
              <button
                type="button"
                onClick={handleShare}
                disabled={!inviteLink}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/10 px-2.5 py-1.5 text-xs text-zinc-100 disabled:opacity-50 hover:bg-white/15"
                title="Share or copy"
              >
                <Share2 className="h-3.5 w-3.5" /> Send link
              </button>
            </div>
          </div>

          <div className="relative">
            <input
              value={inviteLink}
              readOnly
              placeholder="Click Generate to create a secure invite"
              className="w-full rounded-xl border border-white/10 bg-white/10 pl-8 pr-20 py-2 text-sm text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/40 overflow-hidden text-ellipsis"
              title={inviteLink || ""}
            />
            <Link2 className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-300" />
            <button
              type="button"
              onClick={handleCopy}
              disabled={!inviteLink}
              className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/10 px-2 py-1 text-[11px] text-zinc-100 disabled:opacity-50"
            >
              <Copy className="h-3.5 w-3.5" />
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          {invitePassword && (
            <p className="text-xs text-zinc-400">
              The link embeds a secure code. Share it only with people you trust.
            </p>
          )}
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={!canSubmit}
          className="w-full rounded-xl border border-white/10 bg-gradient-to-r from-indigo-500/50 via-cyan-500/40 to-fuchsia-500/40 px-4 py-2.5 text-sm font-medium text-white shadow hover:from-indigo-500/60 hover:via-cyan-500/50 hover:to-fuchsia-500/50 disabled:opacity-50"
        >
          Create room
        </button>
      </div>
    </form>
  );
}
