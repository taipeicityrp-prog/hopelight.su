import Link from "next/link";

export const metadata = {
  title: { default: "堅樂中學學生法規資料庫", template: "%s｜堅樂中學學生法規資料庫" },
  description: "查閱希望之光學生自治制度草案全文，以及將來經學生立法機關或學生公投通過的學生法例。",
};

export default function LawsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="laws-site">
      <header className="laws-header">
        <div className="laws-utility">
          <div>
            <span>基督教聖約教會堅樂中學學生自治法規</span>
            <span className="laws-utility-links">
              <Link href="/">希望之光主站</Link>
              <Link href="/assistant">智能查詢</Link>
              <Link href="/documents">制度文件庫</Link>
            </span>
          </div>
        </div>
        <div className="laws-brand-row">
          <Link className="laws-brand" href="/laws">
            <span className="laws-seal" aria-hidden="true">法</span>
            <span><strong>堅樂中學學生法規資料庫</strong><small>學生自治制度・學生法例・條文檢索</small></span>
          </Link>
          <p>公開查閱<br />逐條檢索</p>
        </div>
        <nav className="laws-nav" aria-label="法規資料庫導覽">
          <div>
            <Link href="/laws">法規檢索</Link>
            <Link href="/laws?category=自治制度">自治制度</Link>
            <Link href="/laws?category=學生法例">學生法例</Link>
            <Link href="/assistant">智能查詢</Link>
            <Link href="/">返回希望之光</Link>
          </div>
        </nav>
      </header>
      {children}
      <footer className="laws-footer">
        <div>
          <p><strong>堅樂中學學生法規資料庫</strong></p>
          <p>本資料庫由「希望之光」候選內閣籌備，並非校方官方網站。現有七份制度文件均屬草案，尚未生效，亦未獲校方認可。將來經學生立法機關或學生公投通過並正式公布的法例，將加入本資料庫查閱。</p>
          <p className="laws-footer-links"><Link href="/">希望之光主站</Link><Link href="/documents">制度文件庫</Link><Link href="/assistant">智能查詢</Link></p>
        </div>
      </footer>
    </div>
  );
}
