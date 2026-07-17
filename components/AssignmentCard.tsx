import Link from "next/link";
import { ArrowUpRight, Camera, FileText, TableProperties } from "lucide-react";
import type { Assignment } from "@/lib/types";
import { asset } from "@/lib/site";

export default function AssignmentCard({ assignment }: { assignment: Assignment }) {
  const cover = assignment.coverImage
    ? { type: "image" as const, src: assignment.coverImage, alt: `Ảnh bìa ${assignment.title}` }
    : assignment.blocks.find((block) => block.type === "image");
  return (
    <article className={`assignment-card ${assignment.available ? "" : "assignment-card--missing"}`} data-reveal>
      <div className="assignment-card__number">0{assignment.number}</div>
      <div className="assignment-card__visual">
        {cover?.type === "image" ? (
          <img src={asset(cover.src)} alt={cover.alt} />
        ) : (
          <div className="assignment-card__placeholder" aria-hidden="true">
            <FileText />
            <span>{assignment.available ? "TÀI LIỆU" : "CHƯA CÓ TỆP NGUỒN"}</span>
          </div>
        )}
      </div>
      <div className="assignment-card__body">
        <div className="assignment-card__meta">
          <span>BÀI {assignment.number}</span>
          {assignment.imageCount > 0 ? (
            <span><Camera size={15} /> {assignment.imageCount} minh chứng</span>
          ) : assignment.blocks.some((block) => block.type === "table") ? (
            <span><TableProperties size={15} /> Bảng tổng hợp</span>
          ) : (
            <span><FileText size={15} /> Báo cáo học thuật</span>
          )}
        </div>
        <h3>{assignment.title}</h3>
        {assignment.available ? (
          <Link className="text-link" href={`/bai-tap/${assignment.slug}`}>
            Mở nội dung <ArrowUpRight size={18} />
          </Link>
        ) : (
          <p className="missing-copy">Tệp Bài 5 không xuất hiện trong gói tài liệu được cung cấp.</p>
        )}
      </div>
    </article>
  );
}
