/** Shared link lists closing the Drizzle getting-started guides. */
import { Flex, LinksList } from "./drizzle-mdx";

const postgres = [
  {
    title: "مدیریت اسکیما",
    links: [
      ["اسکیمای Drizzle", "/drizzle/sql-schema-declaration"],
      ["انواع داده در PostgreSQL", "/drizzle/column-types"],
      ["ایندکس‌ها و قیدها", "/drizzle/indexes-constraints"],
      ["Viewهای دیتابیس", "/drizzle/views"],
      ["Schemaهای دیتابیس", "/drizzle/schemas"],
      ["Sequenceها", "/drizzle/sequences"],
      ["افزونه‌ها", "/drizzle/extensions"],
    ] as [string, string][],
  },
  {
    title: "کوئری‌گیری داده",
    links: [
      ["کوئری‌های رابطه‌ای", "/drizzle/rqb"],
      ["Select", "/drizzle/select"],
      ["Insert", "/drizzle/insert"],
      ["Update", "/drizzle/update"],
      ["Delete", "/drizzle/delete"],
      ["فیلترها", "/drizzle/operators"],
      ["Joinها", "/drizzle/joins"],
      ["عملگر sql``", "/drizzle/sql"],
    ] as [string, string][],
  },
];

const mysql = [
  {
    title: "مدیریت اسکیما",
    links: [
      ["اسکیمای Drizzle", "/drizzle/mysql/sql-schema-declaration"],
      ["انواع داده در MySQL", "/drizzle/mysql/column-types"],
      ["ایندکس‌ها و قیدها", "/drizzle/mysql/indexes-constraints"],
      ["Viewهای دیتابیس", "/drizzle/mysql/views"],
      ["Schemaهای دیتابیس", "/drizzle/mysql/schemas"],
    ] as [string, string][],
  },
  {
    title: "کوئری‌گیری داده",
    links: [
      ["کوئری‌های رابطه‌ای", "/drizzle/mysql/rqb"],
      ["Select", "/drizzle/mysql/select"],
      ["Insert", "/drizzle/mysql/insert"],
      ["Update", "/drizzle/mysql/update"],
      ["Delete", "/drizzle/mysql/delete"],
      ["فیلترها", "/drizzle/mysql/operators"],
      ["Joinها", "/drizzle/mysql/joins"],
      ["عملگر sql``", "/drizzle/mysql/sql"],
    ] as [string, string][],
  },
];

const sqlite = [
  {
    title: "مدیریت اسکیما",
    links: [
      ["اسکیمای Drizzle", "/drizzle/sqlite/sql-schema-declaration"],
      ["انواع داده در SQLite", "/drizzle/sqlite/column-types"],
      ["ایندکس‌ها و قیدها", "/drizzle/sqlite/indexes-constraints"],
      ["Viewهای دیتابیس", "/drizzle/sqlite/views"],
    ] as [string, string][],
  },
  {
    title: "کوئری‌گیری داده",
    links: [
      ["کوئری‌های رابطه‌ای", "/drizzle/sqlite/rqb"],
      ["Select", "/drizzle/sqlite/select"],
      ["Insert", "/drizzle/sqlite/insert"],
      ["Update", "/drizzle/sqlite/update"],
      ["Delete", "/drizzle/sqlite/delete"],
      ["فیلترها", "/drizzle/sqlite/operators"],
      ["Joinها", "/drizzle/sqlite/joins"],
      ["عملگر sql``", "/drizzle/sqlite/sql"],
    ] as [string, string][],
  },
];

const mssql = [
  {
    title: "مدیریت اسکیما",
    links: [
      ["اسکیمای Drizzle", "/drizzle/mssql/sql-schema-declaration"],
      ["انواع داده در MSSQL", "/drizzle/mssql/column-types"],
      ["ایندکس‌ها و قیدها", "/drizzle/mssql/indexes-constraints"],
      ["روابط Drizzle", "/drizzle/mssql/relations"],
    ] as [string, string][],
  },
  {
    title: "کوئری‌گیری داده",
    links: [
      ["Select", "/drizzle/mssql/select"],
      ["Insert", "/drizzle/mssql/insert"],
      ["Update", "/drizzle/mssql/update"],
      ["Delete", "/drizzle/mssql/delete"],
      ["فیلترها", "/drizzle/mssql/operators"],
      ["Joinها", "/drizzle/mssql/joins"],
      ["عملگر sql``", "/drizzle/mssql/sql"],
    ] as [string, string][],
  },
];

const cockroach = [
  {
    title: "مدیریت اسکیما",
    links: [
      ["اسکیمای Drizzle", "/drizzle/cockroach/sql-schema-declaration"],
      ["انواع داده در CockroachDB", "/drizzle/cockroach/column-types"],
      ["ایندکس‌ها و قیدها", "/drizzle/cockroach/indexes-constraints"],
      ["Sequenceها", "/drizzle/cockroach/sequences"],
      ["Viewهای دیتابیس", "/drizzle/cockroach/views"],
      ["Schemaهای دیتابیس", "/drizzle/cockroach/schemas"],
      ["روابط Drizzle", "/drizzle/cockroach/relations"],
    ] as [string, string][],
  },
  {
    title: "کوئری‌گیری داده",
    links: [
      ["کوئری‌های رابطه‌ای", "/drizzle/cockroach/rqb"],
      ["Select", "/drizzle/cockroach/select"],
      ["Insert", "/drizzle/cockroach/insert"],
      ["Update", "/drizzle/cockroach/update"],
      ["Delete", "/drizzle/cockroach/delete"],
      ["فیلترها", "/drizzle/cockroach/operators"],
      ["Joinها", "/drizzle/cockroach/joins"],
      ["عملگر sql``", "/drizzle/cockroach/sql"],
    ] as [string, string][],
  },
];

function WhatsNext({ groups }: { groups: typeof postgres }) {
  return (
    <Flex>
      {groups.map((group) => (
        <LinksList key={group.title} title={group.title} links={group.links} />
      ))}
    </Flex>
  );
}

export function WhatsNextSQLite() {
  return <WhatsNext groups={sqlite} />;
}

export function WhatsNextMySQL() {
  return <WhatsNext groups={mysql} />;
}

export function WhatsNextMSSQL() {
  return <WhatsNext groups={mssql} />;
}

export function WhatsNextCockroach() {
  return <WhatsNext groups={cockroach} />;
}
