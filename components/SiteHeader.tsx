"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation, site } from "@/content/site";

export default function SiteHeader() {
  const pathname = usePathname();
  if (pathname.startsWith("/laws")) return null;
  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="utility-inner">
          <span>{site.school}</span>
          <span className="utility-links">
            <Link href="/documents">制度文件庫</Link>
            <Link href="/news">最新消息</Link>
            <Link href="/assistant">智能查詢</Link>
            <Link href="/contact">聯絡我們</Link>
          </span>
        </div>
      </div>
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="希望之光首頁">
          <span className="brand-seal" aria-hidden="true"><span>希</span></span>
          <span className="brand-text">
            <strong>{site.name}</strong>
            <small>第28屆學生代表會候選內閣</small>
          </span>
        </Link>
        <p className="header-statement">{site.statement}</p>
        <details className="mobile-menu">
          <summary aria-label="開啟網站選單">選單</summary>
          <nav aria-label="流動裝置導覽">
            {navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            <Link href="/assistant">智能查詢</Link>
          </nav>
        </details>
      </div>
      <nav className="main-nav" aria-label="主要導覽">
        <div className="main-nav-inner">
          {navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          <Link className="nav-assistant" href="/assistant">智能查詢</Link>
        </div>
      </nav>
    </header>
  );
}
