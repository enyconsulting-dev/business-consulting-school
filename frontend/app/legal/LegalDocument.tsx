import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import type { ReactNode } from "react";

type LegalDocumentProps = {
  title: string;
  eyebrow: string;
  description: string;
  fileName: string;
  documentId: string;
  refundSectionOnly?: boolean;
};

type Heading = {
  id: string;
  label: string;
  level: 2 | 3;
};

type ContentBlock =
  | { type: "heading"; id: string; label: string; level: 2 | 3 }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

function getDocument(fileName: string, refundSectionOnly: boolean) {
  const filePath = path.resolve(process.cwd(), "..", fileName);
  let content = readFileSync(filePath, "utf8").replace(/\r\n/g, "\n");

  if (refundSectionOnly) {
    const start = content.indexOf("15. Refund Policy");
    const end = content.indexOf("16. Amendments", start);
    if (start === -1 || end === -1) {
      throw new Error(`Could not find section 15 in ${fileName}`);
    }
    content = content.slice(start, end);
  } else {
    content = content.slice(content.indexOf("\n") + 1);
  }

  return content;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseDocument(content: string, documentId: string) {
  const lines = content.split("\n");
  const blocks: ContentBlock[] = [];
  let headings: Heading[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let inContents = false;

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ type: "paragraph", text: paragraph.join(" ") });
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      blocks.push({ type: "list", items: list });
      list = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }
    if (line.toUpperCase() === "CONTENTS") {
      flushParagraph();
      flushList();
      inContents = true;
      continue;
    }

    const headingMatch = line.match(/^(\d+(?:\.\d+)*)\.?\s+(.+)$/);
    if (headingMatch) {
      inContents = false;
      flushParagraph();
      flushList();
      const label = `${headingMatch[1]}. ${headingMatch[2]}`;
      const id = `${documentId}-${slugify(label)}`;
      const level = headingMatch[1].includes(".") ? 3 : 2;
      blocks.push({ type: "heading", id, label, level });
      headings.push({ id, label, level });
      continue;
    }
    if (inContents) continue;

    const listMatch = line.match(/^(?:[-*]\s+|(?:[a-z]\)|\d+\))\s+)(.+)$/i);
    if (listMatch) {
      flushParagraph();
      list.push(listMatch[1]);
      continue;
    }

    flushList();
    paragraph.push(line);
  }

  flushParagraph();
  flushList();
  return { blocks, headings };
}

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s]+|[\w.+-]+@[\w.-]+\.[a-z]{2,})/gi);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (/^https?:\/\//i.test(part)) {
      const cleanUrl = part.replace(/[.,;)]$/, "");
      const trailing = part.slice(cleanUrl.length);
      return (
        <span key={index}>
          <a href={cleanUrl} target="_blank" rel="noopener noreferrer" className="text-orchid underline underline-offset-2">
            {cleanUrl}
          </a>
          {trailing}
        </span>
      );
    }
    if (/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(part)) {
      return <a key={index} href={`mailto:${part}`} className="text-orchid underline underline-offset-2">{part}</a>;
    }
    return part;
  });
}

export function LegalDocument({
  title,
  eyebrow,
  description,
  fileName,
  documentId,
  refundSectionOnly = false,
}: LegalDocumentProps) {
  const content = getDocument(fileName, refundSectionOnly);
  const { blocks, headings } = parseDocument(content, documentId);
  const dateMatch = content.match(/(?:Effective Date:\s*|is effective as of\s*)([^(\n.]+)/i);
  const effectiveDate = dateMatch?.[1]?.trim();

  return (
    <main className="pt-[68px]">
      <section className="relative overflow-hidden border-b border-black/5 bg-plum-deep py-16 text-white md:py-20">
        <div className="diagonal-pattern" />
        <div className="container relative z-10 mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <span className="section-eyebrow-gold">{eyebrow}</span>
            <h1 className="font-serif text-4xl leading-tight md:text-6xl">{title}</h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">{description}</p>
            {effectiveDate && (
              <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/75">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Effective {effectiveDate}
              </p>
            )}
          </div>
          <nav aria-label="Legal policies" className="mt-10 flex flex-wrap gap-3">
            {[
              { label: "Privacy", href: "/privacy-policy" },
              { label: "Terms of use", href: "/terms-of-use" },
              { label: "Refund policy", href: "/refund-policy" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.href === `/${documentId}` ? "page" : undefined}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  item.href === `/${documentId}`
                    ? "border-gold bg-gold text-plum-deep"
                    : "border-white/15 text-white/65 hover:border-gold/60 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="bg-cream py-10 md:py-16">
        <div className="container mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start">
          <details className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm lg:hidden">
            <summary className="cursor-pointer text-sm font-semibold text-plum-deep">
              On this page <span className="float-right text-gray-bcs-500">+</span>
            </summary>
            <nav aria-label={`${title} sections`} className="mt-4 max-h-[45vh] space-y-1 overflow-y-auto border-t border-black/5 pt-3">
              {headings.map((heading) => (
                <a
                  key={heading.id}
                  href={`#${heading.id}`}
                  className={`block rounded-lg py-2 text-sm leading-snug text-gray-bcs-500 transition-colors hover:bg-cream hover:text-plum-deep ${
                    heading.level === 3 ? "pl-5 text-xs" : "px-3 font-medium"
                  }`}
                >
                  {heading.label}
                </a>
              ))}
            </nav>
          </details>
          <aside className="hidden rounded-2xl border border-black/5 bg-white p-6 shadow-sm lg:sticky lg:top-24 lg:block">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-bcs-500">
              On this page
            </p>
            <nav aria-label={`${title} sections`} className="max-h-[65vh] space-y-1 overflow-y-auto">
              {headings.map((heading) => (
                <a
                  key={heading.id}
                  href={`#${heading.id}`}
                  className={`block rounded-lg py-2 text-sm leading-snug text-gray-bcs-500 transition-colors hover:bg-cream hover:text-plum-deep ${
                    heading.level === 3 ? "pl-5 text-xs" : "px-3 font-medium"
                  }`}
                >
                  {heading.label}
                </a>
              ))}
            </nav>
          </aside>

          <article className="min-w-0 rounded-2xl border border-black/5 bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-12">
            {refundSectionOnly && (
              <div className="mb-8 rounded-xl border border-gold/30 bg-gold/10 px-5 py-4 text-sm leading-relaxed text-gray-bcs-800">
                This refund policy is section 15 of our Terms of Use. If a separate signed agreement applies to your purchase, that agreement takes precedence as described below.
              </div>
            )}
            <div className="legal-content">
              {blocks.map((block, index) => {
                if (block.type === "heading") {
                  return block.level === 2 ? (
                    <h2 id={block.id} key={`${block.id}-${index}`}>{block.label}</h2>
                  ) : (
                    <h3 id={block.id} key={`${block.id}-${index}`}>{block.label}</h3>
                  );
                }
                if (block.type === "list") {
                  return (
                    <ul key={`list-${index}`}>
                      {block.items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>)}
                    </ul>
                  );
                }
                return <p key={`paragraph-${index}`}>{renderInline(block.text)}</p>;
              })}
            </div>
            <div className="mt-12 border-t border-black/5 pt-7 text-sm leading-relaxed text-gray-bcs-500">
              Questions about this policy? Contact us at{" "}
              <a className="font-semibold text-orchid underline underline-offset-2" href="mailto:info@enyconsulting.ca">
                info@enyconsulting.ca
              </a>
              .
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
