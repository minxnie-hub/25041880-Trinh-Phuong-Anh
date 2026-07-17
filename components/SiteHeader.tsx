import Link from "next/link";
import { asset } from "@/lib/site";

export default function SiteHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className={`site-header ${compact ? "site-header--compact" : ""}`}>
      <Link className="brand-lockup" href="/" aria-label="Về trang chủ">
        <img src={asset("/assets/ulis-logo.png")} alt="Logo ULIS" />
        <span>
          <strong>TRÌNH PHƯƠNG ANH</strong>
          <small>ULIS · DEUTSCH · DIGITAL</small>
        </span>
      </Link>
      <nav aria-label="Điều hướng chính">
        <Link href="/#gioi-thieu">Giới thiệu</Link>
        <Link href="/#bai-tap">Bài tập</Link>
        <Link href="/#lien-he">Liên hệ</Link>
      </nav>
    </header>
  );
}
