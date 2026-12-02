import { describe, expect, it } from "vitest";
import { formatLongDate } from "@/lib/i18n/format-date";

describe("formatLongDate", () => {
  it("writes the date as each language does", () => {
    expect(formatLongDate("2026-10-17", "fr")).toBe("17 octobre 2026");
    expect(formatLongDate("2026-10-17", "en")).toBe("17 October 2026");
    expect(formatLongDate("2026-10-17", "es")).toBe("17 de octubre de 2026");
  });
});
