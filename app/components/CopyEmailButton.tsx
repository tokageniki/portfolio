"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface CopyEmailButtonProps {
  email: string;
  variant?: "light" | "dark";
}

export default function CopyEmailButton({
  email,
  variant = "light",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const styleClasses =
    variant === "dark"
      ? "border-white/30 text-[#f7f6f2] hover:border-white hover:bg-white hover:text-[#0e0e0e]"
      : "border-[#0e0e0e] bg-transparent text-[#0e0e0e] hover:bg-[#0e0e0e] hover:text-[#f7f6f2]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex min-h-[44px] items-center gap-2 border px-5 py-3 text-sm font-semibold tracking-wide transition-colors ${styleClasses}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-[var(--accent)]" />
          <span>コピーしました</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          <span>アドレスをコピー</span>
        </>
      )}
    </button>
  );
}
