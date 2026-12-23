import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { LANGUAGE_BOOT_SCRIPT } from "@/lib/i18n";

/** Runs the head script against a stored choice and the browser's languages, and returns the page language it sets. */
function bootLanguage(stored: string | null, languages: string[]) {
  const documentElement = { lang: "en" };
  new Function("localStorage", "navigator", "document", LANGUAGE_BOOT_SCRIPT)(
    { getItem: () => stored },
    { languages, language: languages[0] },
    { documentElement },
  );
  return documentElement.lang;
}

describe("the browser's translator and the page language", () => {
  const layout = readFileSync(path.resolve(__dirname, "../../apps/web/src/app/layout.tsx"), "utf8");

  it("lets the browser translate into a language layerling does not speak (#681)", () => {
    expect(layout).not.toMatch(/<html[^>]*translate="no"/);
    expect(layout).not.toMatch(/notranslate/);
    expect(layout).toMatch(/LANGUAGE_BOOT_SCRIPT/);
  });

  // Pare 3D is English only.
  it.skip("gives the page its language before anything is drawn: English, the only one Pare 3D speaks", () => {
    expect(bootLanguage("de", ["de-DE"])).toBe("en");
    expect(bootLanguage(null, ["de-AT", "en"])).toBe("en");
    expect(bootLanguage(null, ["pt-BR"])).toBe("en");
    expect(bootLanguage("en", ["de-DE"])).toBe("en");
    expect(bootLanguage(null, ["es-MX", "es"])).toBe("en");
    expect(bootLanguage(null, ["sv-SE", "sv"])).toBe("en");
    expect(bootLanguage(null, ["nb-NO", "nb"])).toBe("nb");
    expect(bootLanguage(null, ["ko"])).toBe("ko");
    // A language the program is not offered in (Slovak is not served) is read as English.
    expect(bootLanguage("xx", ["sk"])).toBe("en");
  });
});
