import type { ReactNode } from "react";

/**
 * Lightweight block markup used for articles and legal pages:
 * "## " heading, "### " subheading, "- " list item, "> " callout, anything else a paragraph.
 * Inline: **bold** and [label](href).
 */
export function RichText({
  blocks,
  baseLevel = 2,
  numberedHeadings = false,
}: {
  blocks: readonly string[];
  /** Heading level used for "## " blocks; "### " renders one level deeper. */
  baseLevel?: 2 | 3;
  /** Style a leading "1." in "## " headings as a section number. */
  numberedHeadings?: boolean;
}) {
  const H = `h${baseLevel}` as "h2" | "h3";
  const Sub = `h${baseLevel + 1}` as "h3" | "h4";
  const out: ReactNode[] = [];
  let list: string[] = [];

  const flushList = () => {
    if (!list.length) return;
    out.push(
      <ul key={`ul-${out.length}`}>
        {list.map((item) => (
          <li key={item}>{renderInline(item)}</li>
        ))}
      </ul>,
    );
    list = [];
  };

  blocks.forEach((block, i) => {
    if (block.startsWith("- ")) {
      list.push(block.slice(2));
      return;
    }
    flushList();
    if (block.startsWith("## ")) {
      const text = block.slice(3);
      const num = numberedHeadings ? /^(\d+\.)\s+(.*)$/.exec(text) : null;
      out.push(
        <H key={i}>
          {num ? (
            <>
              <span className="h2-num">{num[1]}</span> {num[2]}
            </>
          ) : (
            text
          )}
        </H>,
      );
    } else if (block.startsWith("### ")) {
      out.push(<Sub key={i}>{block.slice(4)}</Sub>);
    } else if (block.startsWith("> ")) {
      out.push(
        <div key={i} className="rich-callout">
          <p>{renderInline(block.slice(2))}</p>
        </div>,
      );
    } else {
      out.push(<p key={i}>{renderInline(block)}</p>);
    }
  });
  flushList();

  return <>{out}</>;
}

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;

export function renderInline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    if (match[1] !== undefined) {
      parts.push(<strong key={index}>{match[1]}</strong>);
    } else {
      const href = match[3] ?? "";
      const external = /^https?:/.test(href);
      parts.push(
        <a key={index} href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
          {match[2]}
        </a>,
      );
    }
    last = index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
