import { describe, expect, it } from "vitest";
import { escapeHTML } from "../../src/utils/html.js";

describe("escapeHTML", () => {
  it("escapes text that would otherwise become markup or an attribute", () => {
    expect(escapeHTML(`<img src=x onerror='run()'>&`)).toBe(
      "&lt;img src=x onerror=&#39;run()&#39;&gt;&amp;",
    );
  });
});
