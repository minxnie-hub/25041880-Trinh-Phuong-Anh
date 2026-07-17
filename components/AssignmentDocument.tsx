import type { Assignment, ParagraphBlock } from "@/lib/types";
import { asset } from "@/lib/site";

function paragraphKind(block: ParagraphBlock, index: number): "author" | "title" | "h2" | "h3" | "body" {
  const text = block.text.trim();
  if (block.style === "Author") return "author";
  if (block.style === "Title") return "title";
  if (block.isList) return "body";
  if (/^Heading [12]$/.test(block.style) && text.length < 220) return "h2";
  if (/^Heading [34]$/.test(block.style) && text.length < 220) return "h3";
  if (index === 0) return "title";
  if (/^(I|II|III|IV|V|VI|VII)[\.,)]\s*/.test(text) && text.length < 220) return "h2";
  if (/^\d+[\.,)]\s+/.test(text) && text.length < 180) return "h3";
  if (text === text.toUpperCase() && text.length < 190) return "h2";
  return "body";
}

export default function AssignmentDocument({ assignment }: { assignment: Assignment }) {
  if (!assignment.available) {
    return (
      <div className="source-missing" data-reveal>
        <span>05 / SOURCE CHECK</span>
        <h2>Không tự tạo nội dung thay cho tài liệu gốc.</h2>
        <p>{assignment.notice}</p>
      </div>
    );
  }

  let evidenceIndex = 0;

  return (
    <article className="document-sheet">
      {assignment.blocks.map((block, index) => {
        if (block.type === "image") {
          evidenceIndex += 1;
          return (
            <figure className={`evidence-frame ${block.height && block.width && block.height > block.width ? "evidence-frame--portrait" : ""}`} key={`${block.src}-${index}`} data-reveal>
              <div className="film-edge" aria-hidden="true" />
              <img src={asset(block.src)} alt={block.alt} loading="lazy" />
              <figcaption>Minh chứng {String(evidenceIndex).padStart(2, "0")}</figcaption>
            </figure>
          );
        }

        if (block.type === "table") {
          const [head, ...body] = block.rows;
          return (
            <div className="table-wrap" key={`table-${index}`} data-reveal>
              <table>
                <thead><tr>{head?.map((cell, i) => <th key={i}>{cell}</th>)}</tr></thead>
                <tbody>{body.map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
          );
        }

        const kind = paragraphKind(block, index);
        const className = `doc-${kind} ${block.isList ? "doc-list" : ""}`;
        if (kind === "author") return <p className={className} key={index} data-reveal>{block.text}</p>;
        if (kind === "title") return <h1 className={className} key={index} data-reveal>{block.text}</h1>;
        if (kind === "h2") return <h2 className={className} key={index} data-reveal>{block.text}</h2>;
        if (kind === "h3") return <h3 className={className} key={index} data-reveal>{block.text}</h3>;
        return <p className={className} key={index} data-reveal>{block.text}</p>;
      })}
    </article>
  );
}
