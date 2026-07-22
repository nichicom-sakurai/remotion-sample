import {
  BoldIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, type buttonVariants } from "@/components/ui/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Spinner } from "@/components/ui/spinner";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type ButtonVariant = NonNullable<
  Parameters<typeof buttonVariants>[0]
>["variant"];

const BUTTON_VARIANTS: NonNullable<ButtonVariant>[] = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
];

const BADGE_VARIANTS = [
  "default",
  "secondary",
  "outline",
  "destructive",
] as const;

const DENSITY_OPTIONS = ["compact", "comfortable", "spacious"] as const;
type Density = (typeof DENSITY_OPTIONS)[number];

export default function ActionsSection() {
  const [density, setDensity] = useState<Density>("comfortable");
  const [isSaving, setIsSaving] = useState(false);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Button</CardTitle>
          <CardDescription>variant ごとの見た目を並べています</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {BUTTON_VARIANTS.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
          <Button variant="outline">
            <DownloadIcon data-icon="inline-start" />
            ダウンロード
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Button group</CardTitle>
          <CardDescription>
            関連するアクションをひとつの塊にまとめます
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ButtonGroup>
            <Button variant="outline" size="icon" aria-label="前のページ">
              <ChevronLeftIcon />
            </Button>
            <ButtonGroupText>1 / 12</ButtonGroupText>
            <ButtonGroupSeparator />
            <Button variant="outline" size="icon" aria-label="次のページ">
              <ChevronRightIcon />
            </Button>
          </ButtonGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Toggle</CardTitle>
          <CardDescription>
            単体で on/off を切り替えるボタンです
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Toggle variant="outline" aria-label="太字を切り替え" defaultPressed>
            <BoldIcon />
          </Toggle>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Toggle group</CardTitle>
          <CardDescription>
            選択中の表示密度: <Badge variant="secondary">{density}</Badge>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ToggleGroup
            value={[density]}
            onValueChange={(next) => {
              if (next.length > 0) {
                setDensity(next[0] as Density);
              }
            }}
          >
            {DENSITY_OPTIONS.map((option) => (
              <ToggleGroupItem key={option} value={option}>
                {option}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Badge</CardTitle>
          <CardDescription>
            ステータス表示などに使う小さなラベル
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {BADGE_VARIANTS.map((variant) => (
            <Badge key={variant} variant={variant}>
              {variant}
            </Badge>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Kbd</CardTitle>
          <CardDescription>
            キーボードショートカットの表記に使います
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>コマンドパレットを開く</span>
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>保存する</span>
            <KbdGroup>
              <Kbd>Ctrl</Kbd>
              <Kbd>S</Kbd>
            </KbdGroup>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Spinner</CardTitle>
          <CardDescription>非同期処理中であることを示します</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-4">
          <Spinner />
          <Button
            variant="outline"
            onClick={() => setIsSaving((prev) => !prev)}
          >
            ローディング状態を切り替え
          </Button>
          <Button disabled={isSaving}>
            {isSaving && <Spinner data-icon="inline-start" />}
            {isSaving ? "保存中..." : "保存する"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
