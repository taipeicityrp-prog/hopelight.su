"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import AssistantChat from "@/components/AssistantChat";

export default function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  if (pathname.startsWith("/laws")) return null;
  return (
    <div className="floating-assistant">
      {open && (
        <section className="assistant-panel" aria-label="希望之光智能查詢">
          <div className="assistant-panel-head">
            <strong>希望之光智能查詢</strong>
            <span>
              <Link href="/assistant">開啟專頁</Link>
              <button type="button" onClick={() => setOpen(false)} aria-label="關閉智能查詢">關閉</button>
            </span>
          </div>
          <AssistantChat />
        </section>
      )}
      <button className="assistant-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        {open ? "關閉查詢" : "智能查詢"}
      </button>
    </div>
  );
}
