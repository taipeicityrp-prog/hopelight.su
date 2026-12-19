import Link from "next/link";
import { navigation, site } from "@/content/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="footer-brand">{site.name}</p>
          <p>{site.organisation}</p>
          <p className="footer-note">
            本網站為候選內閣宣傳網站，並非校方官方網站。網站所載制度文件均屬草案，尚未生效，亦未獲校方認可。
          </p>
        </div>
        <nav aria-label="頁尾導覽">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="footer-bottom">
        <span>希望之光候選內閣</span>
        <span>公開・民主・問責・制衡</span>
      </div>
    </footer>
  );
}
