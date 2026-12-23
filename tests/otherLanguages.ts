/**
 * Pare 3D is English only. Tests that also read another language's sentences get the English ones in their place, so
 * what else they check still runs.
 */
export const otherLanguagesAsEnglish = {
  name: "other-languages-as-english",
  enforce: "pre" as const,
  resolveId(id: string) {
    const code = /(?:^@\/lib|apps\/web\/src\/lib)\/messages\.([a-z]{2}(?:-[a-z]{2})?)$/.exec(id)?.[1];
    return code && code !== "en" ? `\0messages.${code}` : null;
  },
  load(id: string) {
    const code = /^\0messages\.(.+)$/.exec(id)?.[1];
    return code ? `export { MESSAGES_EN as MESSAGES_${code.toUpperCase().replace("-", "_")} } from "@/lib/messages.en";` : null;
  },
};
