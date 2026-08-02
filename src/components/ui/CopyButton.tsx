"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CopyButton({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      disabled={!value}
      onClick={async () => {
        await navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className={cn(
        "glass inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:border-border-strong disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
    >
      {copied ? (
        <>
          <Check size={15} className="text-good" />
          Copied
        </>
      ) : (
        <>
          <Copy size={15} />
          Copy UPI ID
        </>
      )}
    </button>
  );
}
