export const siteUrl = "https://omidshabab.github.io/ts-lab";

export function isPublished(path: string) {
  return ![
    "/electron/coming-soon",
    "/expo/coming-soon",
    "/drizzle/coming-soon",
    "/turborepo/coming-soon",
  ].includes(path);
}

export function canonical(path: string) {
  return new URL(`${siteUrl}${path.replace(/\/$/, "")}/`).href;
}
