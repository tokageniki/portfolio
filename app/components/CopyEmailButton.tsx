"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface CopyEmailButtonProps {
  email: string;
}

export default function CopyEmailButton({ email }: CopyEmailButtonProps) {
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

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-[#f3f1ec] transition-colors hover:border-white/25 hover:bg-white/10"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-[#dfa35c]" />
          <span>コピーしました</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-[#9aa1ad]" />
          <span>アドレスをコピー</span>
        </>
      )}
    </button>
  );
}
