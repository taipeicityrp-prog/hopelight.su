"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation, site } from "@/content/site";

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/laws")) return null;
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div>
            <p className="footer-brand">{site.name}</p>
            <p className="footer-org">{site.organisation}</p>
            <p className="footer-note">本網站為候選內閣宣傳網站，並非校方官方網站。網站所載制度文件均屬草案，尚未生效，亦未獲校方認可；候選團隊仍在籌備，未全部確認。</p>
          </div>
          <nav aria-label="頁尾導覽">
            {navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            <Link href="/assistant">智能查詢</Link>
          </nav>
          <div className="footer-info">
            <h2>資訊公開</h2>
            <ul>
              <li><Link href="/platform">政綱總覽</Link></li>
              <li><Link href="/documents">制度文件庫</Link></li>
              <li><Link href="/participation">公民參與</Link></li>
              <li><Link href="/news">最新消息</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>希望之光候選內閣</span>
          <span>公開・民主・問責・制衡</span>
        </div>
      </div>
    </footer>
  );
}
