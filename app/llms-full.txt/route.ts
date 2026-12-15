import { docsLlms } from "@/lib/source";

// Dynamic on purpose: rendering every page's processed markdown at build
// time was one of the things pushing the Vercel build over its memory limit.
export const dynamic = "force-dynamic";

export async function GET() {
  return new Response(await docsLlms.full());
}
