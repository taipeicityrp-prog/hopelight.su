import Link from "next/link";
import { navigation, site } from "@/content/site";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="希望之光首頁">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span>
            <strong>{site.name}</strong>
            <small>第28屆學生代表會候選內閣</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="主要導覽">
          {navigation.slice(1, 8).map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <details className="mobile-menu">
          <summary aria-label="開啟網站選單">選單</summary>
          <nav aria-label="流動裝置導覽">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
