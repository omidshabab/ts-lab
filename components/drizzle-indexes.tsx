"use client";

import { useState } from "react";
import { Tag } from "./drizzle-mdx";
import startedItems from "@/lib/drizzle-get-started.json";
import guides from "@/lib/drizzle-guides.json";
import releases from "@/lib/drizzle-releases.json";
import tutorials from "@/lib/drizzle-tutorials.json";

/**
 * Upstream `GetStartedLinks/index.astro`: the "New database / Existing
 * database" switch over every quick-start page, grouped by database.
 */
type StartedItem = {
  name: string;
  path: { new: string; existing: string };
};

const groups = startedItems as { title: string; items: StartedItem[] }[];

export function GetStartedLinks() {
  const [mode, setMode] = useState<"new" | "existing">("new");
  return (
    <div className="not-prose my-6">
      <div className="mb-4 flex gap-2">
        {(["new", "existing"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setMode(value)}
            className={`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
              mode === value
                ? "border-fd-primary bg-fd-primary text-fd-primary-foreground"
                : "bg-fd-secondary hover:bg-fd-accent"
            }`}
          >
            {value === "new" ? "دیتابیس جدید" : "دیتابیس موجود"}
          </button>
        ))}
      </div>
      <div className="grid gap-5">
        {groups.map((group) => (
          <div key={group.title}>
            <Tag>{group.title}</Tag>
            <div className="mt-1 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <a
                  key={item.name}
                  href={item.path[mode]}
                  className="rounded-sm border bg-fd-card px-3 py-2 text-sm font-semibold transition-colors hover:bg-fd-accent"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Upstream `Guides.astro`: every guide from `guides/_map.json`, in order. */
export function Guides() {
  return (
    <div className="not-prose my-6">
      <div className="mb-1 text-lg font-bold">راهنماها</div>
      <p className="mb-3 text-sm text-fd-muted-foreground">
        مجموعه‌ای از نمونه‌کدها و گام‌به‌گام‌های انجام کارهای رایج
      </p>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {(guides as { title: string; href: string }[]).map((guide) => (
          <a
            key={guide.href}
            href={guide.href}
            className="text-sm text-fd-foreground/80 transition-colors hover:text-fd-primary"
          >
            {guide.title}
          </a>
        ))}
      </div>
    </div>
  );
}

/** Upstream `LatestReleases.astro`: release notes, newest first. */
export function LatestReleases() {
  return (
    <div className="not-prose my-6">
      <div className="mb-3 text-lg font-bold">آخرین انتشارها</div>
      <div className="grid gap-2">
        {(releases as { title: string; href: string; date: string }[]).map(
          (release) => (
            <a
              key={release.href}
              href={release.href}
              className="flex items-baseline justify-between gap-3 rounded-sm border bg-fd-card px-3 py-2 transition-colors hover:bg-fd-accent"
            >
              <span className="text-sm font-semibold">{release.title}</span>
              <span className="shrink-0 text-xs text-fd-muted-foreground">
                {release.date}
              </span>
            </a>
          ),
        )}
      </div>
    </div>
  );
}

/** Upstream `Tutorials.astro`: the tutorial index. */
export function Tutorials() {
  return (
    <div className="not-prose my-6 grid gap-2 sm:grid-cols-2">
      {(tutorials as { title: string; href: string }[]).map((tutorial) => (
        <a
          key={tutorial.href}
          href={tutorial.href}
          className="rounded-sm border bg-fd-card px-3 py-2 text-sm font-semibold transition-colors hover:bg-fd-accent"
        >
          {tutorial.title}
        </a>
      ))}
    </div>
  );
}
