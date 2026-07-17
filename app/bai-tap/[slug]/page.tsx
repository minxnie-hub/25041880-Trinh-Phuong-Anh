import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileCheck2 } from "lucide-react";
import assignmentsData from "@/data/assignments.json";
import type { Assignment } from "@/lib/types";
import SiteHeader from "@/components/SiteHeader";
import AssignmentDocument from "@/components/AssignmentDocument";

const assignments = assignmentsData as Assignment[];

export function generateStaticParams() {
  return assignments.map((assignment) => ({ slug: assignment.slug }));
}

export default async function AssignmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const assignment = assignments.find((item) => item.slug === slug);
  if (!assignment) notFound();
  const previous = assignments.find((item) => item.number === assignment.number - 1);
  const next = assignments.find((item) => item.number === assignment.number + 1);

  return (
    <main className="assignment-page">
      <div className="page-grid" aria-hidden="true" />
      <SiteHeader compact />
      <header className="assignment-hero">
        <div>
          <Link className="back-link" href="/#bai-tap"><ArrowLeft size={17} /> Danh mục bài tập</Link>
          <span className="assignment-hero__number">0{assignment.number}</span>
          <p>BÀI TẬP HỌC PHẦN</p>
          <h1>{assignment.title}</h1>
        </div>
        <aside>
          <FileCheck2 size={24} />
          <span>TỆP NGUỒN</span>
          <strong>{assignment.sourceFile ?? "Không có trong gói"}</strong>
          <small>{assignment.blocks.length} khối nội dung · {assignment.imageCount} ảnh minh chứng</small>
        </aside>
      </header>

      <div className="assignment-layout">
        <aside className="document-rail">
          <span>DOCUMENT INDEX</span>
          <b>0{assignment.number}</b>
          <i />
          <p>Nội dung bên phải được trình bày tuần tự: chữ, ảnh minh chứng và bảng biểu đúng theo tệp gốc.</p>
        </aside>
        <AssignmentDocument assignment={assignment} />
      </div>

      <nav className="assignment-pagination" aria-label="Chuyển bài tập">
        {previous ? <Link href={`/bai-tap/${previous.slug}`}><ArrowLeft /> <span>Bài trước<small>{previous.title}</small></span></Link> : <span />}
        {next ? <Link href={`/bai-tap/${next.slug}`}><span>Bài tiếp theo<small>{next.title}</small></span><ArrowRight /></Link> : <Link href="/#bai-tap"><span>Về danh mục<small>Xem toàn bộ 6 bài tập</small></span><ArrowRight /></Link>}
      </nav>
    </main>
  );
}
