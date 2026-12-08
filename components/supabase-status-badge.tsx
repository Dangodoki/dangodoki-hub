"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "cn";

type CheckStatus = "checking" | "connected" | "error";

type CheckState = {
  status: CheckStatus;
  detail: string;
};

// A missing probe function still means PostgREST answered.
const REACHABLE_CODES = new Set(["PGRST202", "PGRST205", "42P01"]);

export function SupabaseStatusBadge({ className }: { className?: string }) {
  const [check, setCheck] = useState<CheckState>({
    status: "checking",
    detail: "Contacting Supabase…",
  });

  useEffect(() => {
    let cancelled = false;

    async function checkConnection() {
      try {
        const supabase = createClient();
        const { error } = await supabase.rpc("connection_check");

        if (cancelled) return;

        if (!error || REACHABLE_CODES.has(error.code ?? "")) {
          setCheck({
            status: "connected",
            detail: "The Supabase API responded.",
          });
          return;
        }

        setCheck({ status: "error", detail: error.message });
      } catch (err) {
        if (cancelled) return;
        setCheck({
          status: "error",
          detail:
            err instanceof Error ? err.message : "Could not reach Supabase.",
        });
      }
    }

    void checkConnection();

    return () => {
      cancelled = true;
    };
  }, []);

  const label =
    check.status === "checking"
      ? "Supabase checking"
      : check.status === "connected"
        ? "Supabase online"
        : "Supabase offline";

  return (
    <span
      role="status"
      aria-live="polite"
      title={check.detail}
      className={cn(
        "inline-flex items-center gap-2 rounded-md border-2 border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground",
        className,
      )}
    >
      <span
        className={cn(
          "size-2 rounded-[2px]",
          check.status === "connected"
            ? "bg-emerald-500"
            : check.status === "error"
              ? "bg-red-500"
              : "animate-pulse bg-amber-400",
        )}
        aria-hidden
      />
      {label}
    </span>
  );
}
