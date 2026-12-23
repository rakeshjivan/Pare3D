import { describe, expect, it } from "vitest";
import { ERROR_RULES, localizedError } from "@/lib/userErrors";
import { MESSAGES_EN } from "@/lib/messages.en";

describe("error messages for people", () => {
  it("explains that the browser ran out of memory (#383)", () => {
    for (const raw of ["Array buffer allocation failed", "RangeError: Invalid array length", "Out of memory"]) {
      expect(localizedError(raw)).toBe(MESSAGES_EN["error.outOfMemory"]);
    }
  });

  it("shows known texts from the message table, and others as they are", () => {
    expect(localizedError("The stored CAD feature could not be restored as a valid solid")).toBe(MESSAGES_EN["error.storedBodyRestore"]);
    expect(localizedError("Something unexpected could not be written")).toBe("Something unexpected could not be written");
  });

  it("has a text for every rule", () => {
    for (const rule of ERROR_RULES) expect(MESSAGES_EN[rule.key], rule.key).toBeTruthy();
  });

  // Pare 3D is English only.
  it.skip("says the Hollow and Offset messages and names a kernel exception in the person's language (occt-wasm 5.24.1)", () => {
    setLanguage("de");
    expect(localizedError("The walls cannot be this thick for this body. Choose a thinner wall.")).toBe(MESSAGES_DE["shell.errorTooThick"]);
    expect(localizedError("shell: shellWithJoin: operation failed, the depth is too large for this solid")).toBe(MESSAGES_DE["shell.errorTooThick"]);
    expect(localizedError("This body cannot be hollowed with any wall thickness.")).toBe(MESSAGES_DE["shell.errorCannotHollow"]);
    expect(localizedError("This body cannot be grown or shrunk by this distance. Choose a smaller distance.")).toBe(MESSAGES_DE["offset.errorFailed"]);
    for (const raw of ["makeBox: Standard_DomainError", "fillet: StdFail_NotDone"]) {
      const text = localizedError(raw);
      expect(text).toContain(raw);
      expect(text).not.toBe(raw);
    }
    // Worded twice, as the Hollow, Offset and edge panels do, it is wrapped once.
    expect(localizedError(localizedError("draftPrism: Standard_DomainError"))).toBe(localizedError("draftPrism: Standard_DomainError"));
    setLanguage("en");
    expect(localizedError("makeCylinder: Standard_ConstructionError")).toBe("Something went wrong: makeCylinder: Standard_ConstructionError");
    expect(localizedError(localizedError("cut: StdFail_NotDone"))).toBe("Something went wrong: cut: StdFail_NotDone");
  });

  // Pare 3D is English only.
  it.skip("leaves a message of the person's language alone once its numbers are filled in (Issue #1562)", async () => {
    // Plain ASCII with "is" and "of": taken for English and wrapped as an unknown error, in the panel twice.
    await setLanguage("nl", false);
    const dense = t("offset.errorMeshTooDense", { count: "5.548", limit: "3.000" });
    expect(dense).not.toContain("{count}");
    expect(localizedError(dense)).toBe(dense);
    expect(localizedError(localizedError(dense))).toBe(dense);
    // A raw English text still gets the Dutch sentence round it.
    expect(localizedError("The kernel could not build the body.")).not.toBe("The kernel could not build the body.");
  });
});
