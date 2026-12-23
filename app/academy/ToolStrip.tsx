import type { CSSProperties } from "react";
import Icon from "@/components/ui/Icon";
import Marquee from "@/components/ui/Marquee";

// Every logo is in one file, public/images/academy/tools.svg, in this order. To add one: append it to the file and to this list.
const LOGOS = [
  "html", "css", "javascript", "typescript", "react", "nextjs", "nodejs", "python", "django", "fastapi", "mongodb", "mysql", "postgresql", "git", "docker", "kubernetes",
  "linux", "aws", "terraform", "langchain", "tailwindcss", "redux", "express", "redis", "postman", "socketio", "stripe", "prisma", "nginx", "mcp", "langgraph",
] as const;

// The tools section of both Academy pages: rows of tools that slide past, every second row the other way.
// Logos are the original brand marks (from devicon, MIT, and simple-icons, CC0). They sit on a white
// tile because several are too dark for the navy page. Ideas such as System Design have no logo, so they use a plain site icon.
export type Tool = { name: string; logo: (typeof LOGOS)[number] } | { name: string; icon: string };

// Each row must stay wider than the strip (max-width of .kc-strip) plus one tool, or a tool shows twice at once: about 12 tools or more.
export type ToolRow = { label?: string; tools: Tool[] };

function ToolLabel({ tool }: { tool: Tool }) {
  return (
    <>
      {"icon" in tool ? (
        <Icon name={tool.icon} />
      ) : (
        <span className="kc-logo" style={{ "--i": LOGOS.indexOf(tool.logo) } as CSSProperties} aria-hidden />
      )}
      {tool.name}
    </>
  );
}

// The moving strip is only for show. The full list below it is what screen readers get, and what everyone sees when animations are turned off.
export default function ToolStrip({ rows, label }: { rows: ToolRow[]; label: string }) {
  return (
    <section className="kc-tools relative border-y border-[var(--kc-line)] bg-[var(--kc-panel)]/40 py-10">
      <div className="kc-strip" aria-hidden>
        {rows.map((row, r) => (
          <div key={r} className="min-w-0">
            {row.label && <p className="kc-strip-label">{row.label}</p>}
            <Marquee duration={row.tools.length * 3.6} reverse={r % 2 === 1} fadeEdges>
              {row.tools.map((x) => (
                <div key={x.name} className="kc-tech"><ToolLabel tool={x} /></div>
              ))}
            </Marquee>
          </div>
        ))}
      </div>
      <div className="kc-tools-all wrap">
        {(rows.some((row) => row.label) ? rows : [{ tools: rows.flatMap((row) => row.tools) }]).map((row: ToolRow, r) => (
          <div key={r} className="mt-8 first:mt-0">
            {row.label && <p className="kc-strip-label">{row.label}</p>}
            <ul className="mx-auto flex max-w-[72rem] flex-wrap justify-center gap-2 sm:gap-2.5" aria-label={row.label ? `${label}: ${row.label}` : label}>
              {row.tools.map((x) => (
                <li key={x.name} className="kc-tech"><ToolLabel tool={x} /></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
