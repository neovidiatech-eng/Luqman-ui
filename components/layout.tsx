import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="top">
      <div className="container">
        <nav className="main">
          <Link href="/" style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Image src="/logo.png" alt="لقمان" width={58} height={58} />
            <strong>لقمان للتسويق العقاري</strong>
          </Link>
          <div className="links">
            <Link href="/">الرئيسية</Link><Link href="/properties">العقارات</Link><Link href="/projects">المشاريع</Link><Link href="/about">من نحن</Link><Link href="/blog">المدونة</Link><Link href="/contact">تواصل معنا</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return <footer><div className="container"><strong>لقمان للتسويق العقاري</strong><p>وسيط عقاري مرخص في السعودية.</p></div></footer>;
}
