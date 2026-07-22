import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

function readSource(fileName: string) {
  return readFileSync(join(import.meta.dir, fileName), "utf8");
}

describe("theme menu", () => {
  test("offers system, light, and dark preferences", () => {
    const source = readSource("theme-menu.tsx");
    const requiredTerms = [
      "useTheme",
      "DropdownMenuCheckboxItem",
      "システム",
      "ライト",
      "ダーク",
      "テーマを切り替え",
    ];

    for (const term of requiredTerms) {
      expect(source).toContain(term);
    }
  });

  test("installs the class-based provider and exposes the menu in both galleries", () => {
    const indexSource = readFileSync(
      join(import.meta.dir, "../index.tsx"),
      "utf8",
    );
    const appShellSource = readSource("../screens/app-shell.tsx");
    const providerTerms = [
      "ThemeProvider",
      'attribute="class"',
      'defaultTheme="system"',
      "enableSystem",
      'storageKey="base-ui-react-sample-theme"',
    ];

    for (const term of providerTerms) {
      expect(indexSource).toContain(term);
    }

    expect(indexSource).toContain("<ThemeMenu />");
    expect(appShellSource).toContain("<ThemeMenu />");
  });
});
