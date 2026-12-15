"use client";

import { useEffect, useRef, useState, type DragEvent } from "react";
import { cn } from "cn";

const mediums = ["ANIME", "MANGA", "ART", "SHORTS", "SHOP"] as const;
type UploadMedium = (typeof mediums)[number];

type UploadModalProps = {
  open: boolean;
  onClose: () => void;
};

export function UploadModal({ open, onClose }: UploadModalProps) {
  const [medium, setMedium] = useState<UploadMedium>("ANIME");
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(true);
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) setFileName(file.name);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Upload drop"
    >
      <button
        type="button"
        aria-label="Close upload modal"
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
      />

      <div className="platinum-box relative z-10 max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <p className="border-2 border-slate-border bg-void px-2 py-1 font-display text-[10px] uppercase tracking-[0.24em] text-cyan-bright">
            [ UPLOAD_DROP ]
          </p>
          <button
            type="button"
            onClick={onClose}
            className="border-2 border-slate-border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-border hover:border-cyan-bright hover:text-white"
          >
            [ CLOSE ]
          </button>
        </div>

        <div className="mt-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-core">
            01 // MEDIUM
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {mediums.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={medium === item}
                onClick={() => setMedium(item)}
                className={cn(
                  "border-2 px-2 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition-colors",
                  medium === item
                    ? "border-cyan-bright bg-cyan-core/15 text-white"
                    : "border-slate-border/60 bg-void/50 text-[#9db4b8] hover:border-cyan-core hover:text-white",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-core">
              02 // TITLE
            </span>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Name your drop"
              className="mt-2 h-11 w-full border-2 border-slate-border bg-void px-3 font-body text-sm text-[#F0F6F7] outline-none placeholder:text-slate-border focus:border-cyan-bright"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-core">
              03 // TAGS
            </span>
            <input
              value={tags}
              onChange={(event) => setTags(event.target.value)}
              placeholder="indie, signal, y2k"
              className="mt-2 h-11 w-full border-2 border-slate-border bg-void px-3 font-body text-sm text-[#F0F6F7] outline-none placeholder:text-slate-border focus:border-cyan-bright"
            />
          </label>
        </div>

        <div className="mt-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-core">
            04 // FILE
          </p>
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={cn(
              "mt-3 flex min-h-32 flex-col items-center justify-center border-2 border-dashed px-4 py-6 text-center transition-colors",
              dragging
                ? "border-cyan-bright bg-cyan-core/10"
                : "border-slate-border bg-void/60",
            )}
          >
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={(event) =>
                setFileName(event.target.files?.[0]?.name ?? null)
              }
            />
            <p className="font-display text-sm font-bold uppercase text-white">
              {fileName ? fileName : "[ DROP_FILE_HERE ]"}
            </p>
            <p className="mt-2 font-mono text-[11px] text-[#9db4b8]">
              or browse local files
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="pixel-btn mt-4 px-3 py-2 text-[10px]"
            >
              Browse
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-border">
            {`Medium: ${medium} // ${title ? "Ready to queue" : "Untitled drop"}`}
          </p>
          <div className="flex gap-3">
            <button type="button" onClick={onClose} className="pixel-btn">
              [ CANCEL ]
            </button>
            <button
              type="button"
              onClick={onClose}
              className="pixel-btn pixel-btn--red"
            >
              [ PUBLISH_DROP ]
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
