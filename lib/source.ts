import { llms, loader } from "fumadocs-core/source";
import { noIconsPlugin } from "./icons";
import { docsContentRoute, docsImageRoute, docsRoute } from "./shared";
import { i18n } from "./i18n";
import { defineDocs } from "fumadocs-mdx/macro";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";

const docs = defineDocs({
  dir: "content/docs/core",
  docs: {
    schema: pageSchema,
    // Load each page's MDX on demand. Eagerly importing every page made the
    // static export hold all ~1950 compiled documents in one worker and OOM.
    async: true,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: docsRoute,
  i18n,
  source: docs.toFumadocsSource(),
  plugins: [noIconsPlugin()],
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText("processed")}`,
});
