"use client";

import { useState } from "react";
import { Tag } from "./drizzle-mdx";

/**
 * Upstream `GetStartedLinks/index.astro`: the "New database / Existing
 * database" switch over every quick-start page, grouped by database.
 * `items` mirrors upstream `GetStartedLinks/data.ts`; a page pair that does
 * not exist yet simply links to its own route.
 */
type StartedItem = {
  name: string;
  path: { new: string; existing: string };
};

const groups: { title: string; items: StartedItem[] }[] = [
  {
    title: "PostgreSQL",
    items: [
      {
        name: "PostgreSQL",
        path: {
          new: "/drizzle/get-started/postgresql-new",
          existing: "/drizzle/get-started/postgresql-existing",
        },
      },
      {
        name: "Neon",
        path: {
          new: "/drizzle/get-started/neon-new",
          existing: "/drizzle/get-started/neon-existing",
        },
      },
      {
        name: "Vercel Postgres",
        path: {
          new: "/drizzle/get-started/vercel-new",
          existing: "/drizzle/get-started/vercel-existing",
        },
      },
      {
        name: "Supabase",
        path: {
          new: "/drizzle/get-started/supabase-new",
          existing: "/drizzle/get-started/supabase-existing",
        },
      },
      {
        name: "Xata",
        path: {
          new: "/drizzle/get-started/xata-new",
          existing: "/drizzle/get-started/xata-existing",
        },
      },
      {
        name: "PGLite",
        path: {
          new: "/drizzle/get-started/pglite-new",
          existing: "/drizzle/get-started/pglite-existing",
        },
      },
      {
        name: "Nile",
        path: {
          new: "/drizzle/get-started/nile-new",
          existing: "/drizzle/get-started/nile-existing",
        },
      },
      {
        name: "Bun SQL",
        path: {
          new: "/drizzle/get-started/bun-sql-new",
          existing: "/drizzle/get-started/bun-sql-existing",
        },
      },
      {
        name: "Prisma Postgres",
        path: {
          new: "/drizzle/get-started/prisma-postgres-new",
          existing: "/drizzle/get-started/prisma-postgres-existing",
        },
      },
      {
        name: "PlanetScale Postgres",
        path: {
          new: "/drizzle/get-started/planetscale-postgres-new",
          existing: "/drizzle/get-started/planetscale-postgres-existing",
        },
      },
      {
        name: "Gel",
        path: {
          new: "/drizzle/get-started/gel-new",
          existing: "/drizzle/get-started/gel-existing",
        },
      },
      {
        name: "CockroachDB",
        path: {
          new: "/drizzle/get-started/cockroachdb-new",
          existing: "/drizzle/get-started/cockroachdb-existing",
        },
      },
    ],
  },
  {
    title: "MySQL",
    items: [
      {
        name: "MySQL",
        path: {
          new: "/drizzle/get-started/mysql-new",
          existing: "/drizzle/get-started/mysql-existing",
        },
      },
      {
        name: "PlanetScale",
        path: {
          new: "/drizzle/get-started/planetscale-new",
          existing: "/drizzle/get-started/planetscale-existing",
        },
      },
      {
        name: "TiDB",
        path: {
          new: "/drizzle/get-started/tidb-new",
          existing: "/drizzle/get-started/tidb-existing",
        },
      },
      {
        name: "SingleStore",
        path: {
          new: "/drizzle/get-started/singlestore-new",
          existing: "/drizzle/get-started/singlestore-existing",
        },
      },
      {
        name: "AWS Data API",
        path: {
          new: "/drizzle/get-started/aws-data-api-mysql-new",
          existing: "/drizzle/get-started/aws-data-api-mysql-existing",
        },
      },
    ],
  },
  {
    title: "SQLite",
    items: [
      {
        name: "SQLite",
        path: {
          new: "/drizzle/get-started/sqlite-new",
          existing: "/drizzle/get-started/sqlite-existing",
        },
      },
      {
        name: "Bun SQLite",
        path: {
          new: "/drizzle/get-started/bun-sqlite-new",
          existing: "/drizzle/get-started/bun-sqlite-existing",
        },
      },
      {
        name: "Turso",
        path: {
          new: "/drizzle/get-started/turso-new",
          existing: "/drizzle/get-started/turso-existing",
        },
      },
      {
        name: "Cloudflare D1",
        path: {
          new: "/drizzle/get-started/cloudflare-d1-new",
          existing: "/drizzle/get-started/cloudflare-d1-existing",
        },
      },
      {
        name: "Cloudflare Durable Objects",
        path: {
          new: "/drizzle/get-started/cloudflare-do-new",
          existing: "/drizzle/get-started/cloudflare-do-existing",
        },
      },
      {
        name: "Expo SQLite",
        path: {
          new: "/drizzle/get-started/expo-sqlite-new",
          existing: "/drizzle/get-started/expo-sqlite-existing",
        },
      },
      {
        name: "Durable SQLite",
        path: {
          new: "/drizzle/get-started/durable-sqlite-new",
          existing: "/drizzle/get-started/durable-sqlite-existing",
        },
      },
      {
        name: "AWS Data API",
        path: {
          new: "/drizzle/get-started/aws-data-api-sqlite-new",
          existing: "/drizzle/get-started/aws-data-api-sqlite-existing",
        },
      },
    ],
  },
  {
    title: "MSSQL",
    items: [
      {
        name: "MSSQL",
        path: {
          new: "/drizzle/get-started/mssql-new",
          existing: "/drizzle/get-started/mssql-existing",
        },
      },
    ],
  },
  {
    title: "CockroachDB",
    items: [
      {
        name: "CockroachDB",
        path: {
          new: "/drizzle/get-started/cockroachdb-new",
          existing: "/drizzle/get-started/cockroachdb-existing",
        },
      },
    ],
  },
  {
    title: "Gel",
    items: [
      {
        name: "Gel",
        path: {
          new: "/drizzle/get-started/gel-new",
          existing: "/drizzle/get-started/gel-existing",
        },
      },
    ],
  },
  {
    title: "Native SQLite",
    items: [
      {
        name: "Native SQLite",
        path: {
          new: "/drizzle/get-started/native-sqlite-new",
          existing: "/drizzle/get-started/native-sqlite-existing",
        },
      },
      {
        name: "Durable Objects",
        path: {
          new: "/drizzle/get-started/durable-sqlite-new",
          existing: "/drizzle/get-started/durable-sqlite-existing",
        },
      },
    ],
  },
];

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
