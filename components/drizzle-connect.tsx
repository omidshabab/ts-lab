import { Callout, CodeTabs } from "./drizzle-mdx";

/**
 * Upstream `@mdx/get-started/postgresql/ConnectNile.mdx`: the connection
 * step of the Nile quick start.
 */
export function ConnectNile() {
  return (
    <>
      <p>
        یه فایل <code>index.ts</code> توی پوشه‌ی <code>src</code> بساز و اتصال رو
        مقداردهی اولیه کن:
      </p>
      <CodeTabs items={["Connection URL", "With config", "With existing pool"]}>
        <pre>
          <code>{`import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres';

const db = drizzle(process.env.NILEDB_URL!);`}</code>
        </pre>
        <pre>
          <code>{`import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres';

const db = drizzle({
  connection: {
    url: process.env.NILEDB_URL!,
    ssl: 'require',
  },
});`}</code>
        </pre>
        <pre>
          <code>{`import 'dotenv/config';
import { drizzle, createPool } from 'drizzle-orm/postgres';

const pool = createPool(process.env.NILEDB_URL!);
const db = drizzle({ client: pool });`}</code>
        </pre>
      </CodeTabs>
      <Callout title="چند‌مستأجری">
        Nile دیتابیس‌های مجازیِ مستأجر می‌ده. وقتی کوئری می‌زنی به Nile، می‌تونی
        کانتکست مستأجر رو ست کنی تا Nile کوئری‌ها رو به دیتابیس مجازیِ همون مستأجر
        بفرسته. همه‌ی کوئری‌هایی که با کانتکست مستأجر فرستاده بشن فقط روی همون
        مستأجر اعمال می‌شن (یعنی <code>select * from table</code> فقط رکوردهای
        همون مستأجر رو برمی‌گردونه). برای اینکه بیشتر در مورد ست‌کردن کانتکست
        مستأجر با Drizzle بدونی،{" "}
        <a href="https://www.thenile.dev/docs/getting-started/languages/drizzle#72-tenantdb">
          <strong>نمونه‌ی رسمی Nile-Drizzle</strong>
        </a>{" "}
        رو ببین.
      </Callout>
    </>
  );
}
