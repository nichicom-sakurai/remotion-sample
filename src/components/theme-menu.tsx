import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const THEME_OPTIONS = [
  {
    icon: MonitorIcon,
    label: "システム",
    value: "system",
  },
  {
    icon: SunIcon,
    label: "ライト",
    value: "light",
  },
  {
    icon: MoonIcon,
    label: "ダーク",
    value: "dark",
  },
] as const;

type ThemeOptionValue = (typeof THEME_OPTIONS)[number]["value"];

function isThemeOptionValue(
  value: string | undefined,
): value is ThemeOptionValue {
  return THEME_OPTIONS.some((option) => option.value === value);
}

export function ThemeMenu() {
  const [isMounted, setIsMounted] = useState(false);
  const { setTheme, theme } = useTheme();
  const selectedTheme = isThemeOptionValue(theme) ? theme : "system";
  const selectedOption =
    THEME_OPTIONS.find((option) => option.value === selectedTheme) ??
    THEME_OPTIONS[0];
  const CurrentIcon = isMounted ? selectedOption.icon : MonitorIcon;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="テーマを切り替え"
            className="text-muted-foreground"
          />
        }
      >
        <CurrentIcon aria-hidden="true" />
        <span className="sr-only">テーマを切り替え</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-36">
        <DropdownMenuGroup>
          <DropdownMenuLabel>テーマ</DropdownMenuLabel>
          {THEME_OPTIONS.map((option) => (
            <DropdownMenuCheckboxItem
              key={option.value}
              checked={selectedTheme === option.value}
              onClick={() => setTheme(option.value)}
            >
              <option.icon aria-hidden="true" />
              {option.label}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
