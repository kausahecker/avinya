"use client";

import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  Files,
  GitBranch,
  Search,
  Settings,
  Blocks,
  Play,
  FileCode2,
  FileText,
  Folder,
  FolderOpen,
  Circle,
} from "lucide-react";
import { PROJECTS, type Project, type ProjectFile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

/* -------------------------------------------------------------------------- */
/*  Minimal syntax highlighter                                                */
/* -------------------------------------------------------------------------- */

const KEYWORDS = new Set([
  "import", "from", "export", "default", "const", "let", "var", "async", "await",
  "function", "return", "if", "else", "for", "while", "def", "class", "new",
  "type", "of", "in", "as", "true", "false", "null", "none", "await", "yield",
  "on", "jobs", "steps", "uses", "run", "with", "name", "runs-on", "push",
  "branches", "gather",
]);

function highlight(code: string, lang: ProjectFile["lang"]): ReactNode {
  const commentRe = lang === "python" || lang === "yaml" ? /^#.*/y : /^\/\/.*/y;

  return code.split("\n").map((line, li) => {
    const nodes: ReactNode[] = [];
    let i = 0;
    let key = 0;

    // whole-line comment fast path
    const trimmed = line.trimStart();
    const leadWs = line.slice(0, line.length - trimmed.length);
    if ((lang === "python" || lang === "yaml") && trimmed.startsWith("#")) {
      nodes.push(<span key={key++} className="text-[#5f7871] italic">{line}</span>);
      return <Line key={li} n={li + 1}>{nodes}</Line>;
    }
    if (lang !== "python" && lang !== "yaml" && trimmed.startsWith("//")) {
      nodes.push(<span key={key++} className="text-[#5f7871] italic">{line}</span>);
      return <Line key={li} n={li + 1}>{nodes}</Line>;
    }
    if (leadWs) nodes.push(<span key={key++}>{leadWs}</span>);

    let rest = trimmed;
    const push = (cls: string | null, text: string) =>
      nodes.push(cls ? <span key={key++} className={cls}>{text}</span> : <span key={key++}>{text}</span>);

    while (i < rest.length) {
      const slice = rest.slice(i);

      // inline comment
      commentRe.lastIndex = 0;
      const cm = new RegExp(lang === "python" || lang === "yaml" ? "#.*" : "//.*", "y");
      cm.lastIndex = 0;
      const cmMatch = slice.match(cm);
      if (cmMatch && cmMatch.index === 0) {
        push("text-[#5f7871] italic", cmMatch[0]);
        break;
      }

      // strings
      const strMatch = slice.match(/^(`[^`]*`|"[^"]*"|'[^']*')/);
      if (strMatch) {
        push("text-[#6ee7b7]", strMatch[0]);
        i += strMatch[0].length;
        continue;
      }

      // numbers
      const numMatch = slice.match(/^\d[\d_.]*/);
      if (numMatch) {
        push("text-[#e6b06a]", numMatch[0]);
        i += numMatch[0].length;
        continue;
      }

      // identifiers / keywords / types
      const idMatch = slice.match(/^[A-Za-z_$][\w$-]*/);
      if (idMatch) {
        const w = idMatch[0];
        if (KEYWORDS.has(w.toLowerCase())) push("text-[#22d3ee]", w);
        else if (/^[A-Z]/.test(w)) push("text-[#5eead4]", w);
        else if (rest[i + w.length] === "(") push("text-[#7dd3fc]", w);
        else push("text-[#cbe0d9]", w);
        i += w.length;
        continue;
      }

      // punctuation / whitespace
      const other = slice.match(/^[\s\S]/)?.[0] ?? "";
      push(/[{}()[\].,;:=<>+\-*/&|]/.test(other) ? "text-[#8fb3a9]" : null, other);
      i += 1;
    }

    return <Line key={li} n={li + 1}>{nodes}</Line>;
  });
}

function Line({ n, children }: { n: number; children: ReactNode }) {
  return (
    <div className="group flex min-h-[1.5rem] leading-6">
      <span className="w-10 shrink-0 select-none pr-4 text-right text-[#3f5750] tabular-nums">{n}</span>
      <span className="whitespace-pre">{children}</span>
    </div>
  );
}

/* Markdown-lite renderer for README files */
function renderMarkdown(md: string): ReactNode {
  const bold = (s: string) =>
    s.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") ? (
        <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>
      ) : (
        <span key={i}>{part}</span>
      )
    );

  return md.split("\n").map((line, i) => {
    if (line.startsWith("# "))
      return <h3 key={i} className="mt-1 font-display text-2xl font-semibold text-gradient-accent">{line.slice(2)}</h3>;
    if (line.startsWith("## "))
      return <h4 key={i} className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-teal">{line.slice(3)}</h4>;
    if (line.startsWith("- "))
      return (
        <div key={i} className="mt-1.5 flex gap-2.5 text-sm text-muted">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald" />
          <span>{bold(line.slice(2))}</span>
        </div>
      );
    if (line.trim() === "") return <div key={i} className="h-2" />;
    return <p key={i} className="mt-1 text-sm text-muted">{bold(line)}</p>;
  });
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                  */
/* -------------------------------------------------------------------------- */

function fileIcon(name: string) {
  if (name.endsWith(".md")) return <FileText className="size-4 text-[#5eead4]" />;
  return <FileCode2 className="size-4 text-[#7dd3fc]" />;
}

export function Work() {
  const [activeProject, setActiveProject] = useState<Project>(PROJECTS[0]);
  const [activeFile, setActiveFile] = useState<string>(PROJECTS[0].files[0].name);

  const file = useMemo(
    () => activeProject.files.find((f) => f.name === activeFile) ?? activeProject.files[0],
    [activeProject, activeFile]
  );

  const selectProject = (p: Project) => {
    setActiveProject(p);
    setActiveFile(p.files[0].name);
  };

  return (
    <section id="work" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:py-32">
      <Reveal className="mb-10 max-w-2xl">
        <span className="section-label">
          <span className="h-px w-6 bg-teal/60" />
          Our Work
        </span>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Open the <span className="text-gradient-accent">workspace.</span>
        </h2>
        <p className="mt-4 text-muted">
          Browse selected projects the way we build them — pick a folder in the explorer to
          open its files. <span className="text-muted-2">(Sample projects shown; real client work coming soon.)</span>
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="card-glow overflow-hidden rounded-xl border border-border-strong bg-[#060b0a] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
          {/* Title bar */}
          <div className="flex items-center justify-between border-b border-border bg-[#081210] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-[#ff5f57]" />
              <span className="size-3 rounded-full bg-[#febc2e]" />
              <span className="size-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="hidden items-center gap-2 font-mono text-xs text-muted-2 sm:flex">
              <FolderOpen className="size-3.5" />
              avinya-projects — {activeProject.folder}
            </div>
            <div className="w-14" />
          </div>

          <div className="flex min-h-[26rem]">
            {/* Activity bar */}
            <div className="hidden w-12 shrink-0 flex-col items-center gap-5 border-r border-border bg-[#050a09] py-4 sm:flex">
              <Files className="size-5 text-teal" />
              <Search className="size-5 text-muted-2" />
              <GitBranch className="size-5 text-muted-2" />
              <Blocks className="size-5 text-muted-2" />
              <Play className="size-5 text-muted-2" />
              <Settings className="mt-auto size-5 text-muted-2" />
            </div>

            {/* Explorer */}
            <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-[#060d0b] md:flex">
              <div className="px-4 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted-2">
                Explorer
              </div>
              <div className="px-2 pb-3">
                <div className="flex items-center gap-1 px-2 py-1 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-muted">
                  <ChevronRight className="size-3" />
                  Avinya-Projects
                </div>
                <div className="mt-1">
                  {PROJECTS.map((p) => {
                    const open = p.id === activeProject.id;
                    return (
                      <div key={p.id}>
                        <button
                          onClick={() => selectProject(p)}
                          className={cn(
                            "flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-sm transition-colors",
                            open ? "bg-emerald/10 text-foreground" : "text-muted hover:bg-white/5 hover:text-foreground"
                          )}
                        >
                          <ChevronRight className={cn("size-3.5 shrink-0 transition-transform", open && "rotate-90")} />
                          {open ? (
                            <FolderOpen className="size-4 shrink-0 text-teal" />
                          ) : (
                            <Folder className="size-4 shrink-0 text-muted-2" />
                          )}
                          <span className="truncate">{p.folder}</span>
                        </button>
                        <AnimatePresence initial={false}>
                          {open && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              {p.files.map((f) => (
                                <button
                                  key={f.name}
                                  onClick={() => setActiveFile(f.name)}
                                  className={cn(
                                    "flex w-full items-center gap-2 rounded-md py-1 pl-8 pr-2 text-left text-[0.82rem] transition-colors",
                                    f.name === activeFile
                                      ? "bg-white/5 text-foreground"
                                      : "text-muted hover:text-foreground"
                                  )}
                                >
                                  {fileIcon(f.name)}
                                  <span className="truncate">{f.name}</span>
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Editor */}
            <div className="flex min-w-0 flex-1 flex-col">
              {/* Mobile project selector */}
              <div className="flex gap-2 overflow-x-auto border-b border-border bg-[#081210] px-3 py-2 md:hidden">
                {PROJECTS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => selectProject(p)}
                    className={cn(
                      "flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs transition-colors",
                      p.id === activeProject.id ? "bg-emerald/15 text-foreground" : "text-muted"
                    )}
                  >
                    <Folder className="size-3.5" />
                    {p.folder}
                  </button>
                ))}
              </div>

              {/* Tabs */}
              <div className="flex items-stretch overflow-x-auto border-b border-border bg-[#060d0b]">
                {activeProject.files.map((f) => (
                  <button
                    key={f.name}
                    onClick={() => setActiveFile(f.name)}
                    className={cn(
                      "flex shrink-0 items-center gap-2 border-r border-border px-4 py-2.5 text-sm transition-colors",
                      f.name === activeFile
                        ? "bg-[#0a1512] text-foreground"
                        : "text-muted-2 hover:text-muted"
                    )}
                  >
                    {fileIcon(f.name)}
                    {f.name}
                    {f.name === activeFile && <Circle className="size-1.5 fill-teal text-teal" />}
                  </button>
                ))}
              </div>

              {/* Breadcrumb / project meta */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-border/60 px-4 py-2 font-mono text-[0.7rem] text-muted-2">
                <span className="text-emerald">{activeProject.category}</span>
                <span>·</span>
                <span>{activeProject.client}</span>
                <span>·</span>
                <span>{activeProject.year}</span>
                <span className="ml-auto flex gap-1.5">
                  {activeProject.tags.map((t) => (
                    <span key={t} className="rounded bg-white/5 px-1.5 py-0.5">{t}</span>
                  ))}
                </span>
              </div>

              {/* Content */}
              <div className="relative max-h-[24rem] min-h-[20rem] flex-1 overflow-auto">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id + file.name}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {file.lang === "markdown" ? (
                      <div className="max-w-2xl px-6 py-6">
                        <p className="mb-4 text-sm text-muted">{activeProject.summary}</p>
                        {renderMarkdown(file.content)}
                      </div>
                    ) : (
                      <pre className="px-4 py-4 font-mono text-[0.82rem]">
                        <code>{highlight(file.content, file.lang)}</code>
                      </pre>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Status bar */}
              <div className="flex items-center gap-4 border-t border-border bg-[#081210] px-4 py-1.5 font-mono text-[0.68rem] text-muted-2">
                <span className="flex items-center gap-1.5 text-teal">
                  <GitBranch className="size-3.5" /> main
                </span>
                <span className="hidden sm:inline">{file.lang}</span>
                <span className="ml-auto hidden sm:inline">UTF-8</span>
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald" /> Avinya
                </span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
