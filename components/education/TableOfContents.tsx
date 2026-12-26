"use client";

import { useEffect, useState } from "react";
import { ChevronDown, List } from "lucide-react";

export interface TocItem {
  id: string;
  number: string;
  title: string;
}

interface TableOfContentsProps {
  items: TocItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-110px 0px -65% 0px",
        threshold: 0,
      }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <>
      {/* Mobile collapsible TOC */}
      <div className="mb-10 rounded-2xl border border-border bg-mist p-5 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between text-left"
        >
          <span className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-wide text-ink">
            <List className="h-4 w-4 text-primary" aria-hidden="true" />
            Table of Contents
          </span>
          <ChevronDown
            className={`h-4 w-4 text-muted transition-transform duration-200 ${
              mobileOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {mobileOpen && (
          <nav aria-label="Article table of contents" className="mt-4 border-t border-border pt-4">
            <ol className="flex flex-col gap-2.5">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-baseline gap-2.5 text-sm leading-snug transition-colors ${
                      activeId === item.id
                        ? "font-medium text-primary"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    <span className="text-[11px] font-semibold text-sage">
                      {item.number}
                    </span>
                    <span>{item.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>

      {/* Desktop sticky TOC */}
      <aside
        aria-label="Article table of contents"
        className="hidden lg:block"
      >
        <div className="max-h-[calc(100vh-8.5rem)] overflow-y-auto rounded-2xl border border-border bg-mist p-6">
          <p className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.28em] uppercase text-primary">
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            In This Guide
          </p>
          <nav>
            <ol className="flex flex-col gap-2.5 border-l border-border pl-4">
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`block rounded-r-md py-0.5 text-[13px] leading-snug transition-colors duration-200 ${
                        isActive
                          ? "font-semibold text-primary"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      <span className="mr-1.5 text-[11px] text-sage">
                        {item.number}.
                      </span>
                      {item.title}
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </aside>
    </>
  );
}
