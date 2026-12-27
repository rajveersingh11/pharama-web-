import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  value: string;
  label?: string;
}

export function CopyButton({ value, label = "Copy" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`${label}: ${value}`}
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm border border-slate-200 bg-[#f8fafc] hover:bg-slate-100 text-[11px] font-semibold text-slate-600 cursor-pointer shrink-0"
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-[#16a34a]" />
          <span className="text-[#16a34a]">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
