"use client";

import { useState } from "react";

export default function CopyArticleLink({ href }: { href: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    const url = `${window.location.origin}${href}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("複製條文連結", url);
    }
  }
  return <button className="copy-link" type="button" onClick={copy}>{copied ? "已複製" : "複製連結"}</button>;
}
