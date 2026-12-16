import Link from "fumadocs-core/link";
import { buttonVariants } from "fumadocs-ui/components/ui/button";

// Shared by the route-level not-found (dev) and the static export's
// global-not-found (GitHub Pages serves this one for every unknown path).
export function NotFoundContent() {
  return (
    <div className="flex flex-col items-center justify-center text-center gap-4 p-8 [grid-area:main]">
      <h1 className="text-4xl font-mono">404</h1>
      <h2 className="text-2xl">پیداش نکردیم</h2>
      <p className="text-fd-muted-foreground max-w-md">
        این صفحه وجود نداره، حذف شده یا اسمش عوض شده. از سایدبار صفحه‌ای انتخاب کن
        یا برگرد خونه.
      </p>
      <Link
        href="/mastra/get-started"
        className={buttonVariants({ variant: "secondary" })}
      >
        برگرد خونه
      </Link>
    </div>
  );
}
