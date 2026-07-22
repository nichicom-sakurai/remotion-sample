# 画面パターン追加 Implementation Plan

**Goal:** `base-ui-react-sample` の `src/components/ui/`(shadcn/Base UI 全60プリミティブ)と `src/sections/`(カテゴリ別コンポーネント単体デモ)に加え、実際のシステムで使われるであろう「ページ単位の合成画面」パターンを `src/screens/` に新設し、コンポーネントの組み合わせ方の実例として提示する。

**Architecture:**
既存の `src/sections/`(1コンポーネント/1カテゴリに閉じたデモ)とは責務を分離し、`src/screens/` に「複数コンポーネントを合成した現実的なページ」を配置する。ルーティングライブラリは導入せず、`src/index.tsx` 最上位に「コンポーネント」/「画面パターン」の表示モード切り替え(`ToggleGroup`)を追加し、「画面パターン」モードでは `ScreensGallery` がレジストリ配列から画面一覧をカード表示し、クリックした画面をフルスクリーンで表示する状態ベースの切り替えを行う。認証後レイアウトを共有する画面(ダッシュボード/一覧/フォーム/設定/請求)は共通の `AppShell`(Sidebar+Breadcrumb+ユーザーメニュー+通知+コマンドパレット)でラップし、スタンドアロン画面(認証/状態/オンボーディング)は共通の `ScreenFrame`(戻る導線のみを提供する薄いラッパー)でラップすることで、「ギャラリーに戻る」ナビゲーション責務を2箇所に集約し、8つの画面実装がそれぞれ独自にナビゲーションを実装しない設計とする。

**設計根拠(ルーティング不採用):** 本プロジェクトは shadcn/Base UI コンポーネントの合成方法を示すサンプル/リファレンス実装であり、URL永続化やブラウザ履歴連携などルーティングライブラリが提供する機能は本質的な価値ではない。`react-router` 等を追加すると依存が増え、各画面ファイルを単体でコピー&ペーストして別プロジェクトに移植する際の障壁になる。状態ベースの切り替えはこの「参照実装としてのコピペしやすさ」を優先した判断であり、実プロダクトへ適用する際はルーティングライブラリへの置き換えを前提とする。

**Tech Stack:** Bun + Vite 8 + TypeScript 6(strict) + React 19 + Tailwind CSS v4 + `@base-ui/react` 1.6(shadcn CLI `base: "base"`, style `base-nova`)。テストフレームワークは導入されていないため、各タスクの検証は「Biome(`bun run check:fix`)→ 型チェック(`bunx tsc --noEmit`)→ ビルド(`bun run build`)→ `bun run dev` によるブラウザ実動作確認」に置き換える(TDD のテストファースト工程は本プロジェクトには存在しない)。**加えて、日本語のUI文言以外に新しい英単語(固有名詞・技術用語)を導入したタスクでは `bun run spell` を実行し、未知語があれば `app-words.txt` に追加してからコミットする**(Task 1 で package script 化。個別タスクの記述では省略するが、全タスク共通の手順とする)。

**Design Document:** なし(本計画がそのまま設計判断を兼ねる。ultrathink による画面パターン洗い出しと design-reviewer エージェントによる2巡のレビューを経て確定)。

**Recommended Execution:** Loop (HITL) — 13タスク・中程度の複雑度のため、要所で人間の確認を挟みながら段階的に進める。

---

## 画面パターン一覧(洗い出しの結果)

実際のシステムで頻出する画面を、認証前(スタンドアロン)/認証後(AppShell共有)/その他 に分類して選定した。

| 画面 | 分類 | 主な使用コンポーネント | ギャラリー登録 |
| --- | --- | --- | --- |
| 認証(ログイン/サインアップ/パスワード再設定) | スタンドアロン | Card, Field, Tabs, Input | ✅ |
| ダッシュボード | AppShell | Card, Chart, Table, Progress | ✅ |
| 一覧(+詳細Sheet) | AppShell | Table, Input, Select, Pagination, DropdownMenu, Sheet | ✅ |
| CRUD フォーム(新規作成/編集) | AppShell | Field, Select, Calendar, Textarea | ✅ |
| 設定 | AppShell | Tabs, Field, Switch, AlertDialog | ✅ |
| 状態画面(空/404/403/エラー) | スタンドアロン | Empty, Tabs, Button | ✅ |
| プラン変更/請求 | AppShell | Card, Badge, RadioGroup | ✅ |
| オンボーディングウィザード | スタンドアロン | Progress, Field, Button | ✅ |
| 通知センター | AppShell内蔵(独立画面にしない) | Popover, Item, Badge | — (AppShellのヘッダーに統合) |

通知センターは実システムでは「常時アクセス可能なオーバーレイ」として実装されることが多く、独立したフルページではなく AppShell のヘッダー(ベルアイコン + Popover)として統合する方が実態に即している。

---

### Task 1: 画面ギャラリー基盤(gallery.tsx + screen-frame.tsx)

**Files:**

- Create: `src/screens/gallery.tsx`
- Create: `src/screens/screen-frame.tsx`
- Modify: `package.json`

**Step 0: cspell を package script 化する**

これ以降のタスクで cspell を都度 ad-hoc 実行するのではなく、CLAUDE.md の「繰り返し行うチェックは package script として追加する」規約に従い、`package.json` にスクリプトを追加する(`cspell.json` の `files` 設定により引数無しで対象ファイルが絞り込まれることを確認済み)。

```json
// package.json の "scripts" に追加
"spell": "cspell --no-progress"
```

以降の全タスクの検証手順では `bunx cspell "..."` ではなく `bun run spell` を使う。

**Step 1: `ScreenFrame` を実装する**

スタンドアロン画面(認証・状態・オンボーディング)が共通で使う「ギャラリーに戻る」導線付きラッパー。AppShell 側は Breadcrumb のルートリンクで戻る導線を持つため、このラッパーは使わない(責務の重複を避ける)。

```tsx
// src/screens/screen-frame.tsx
import { ArrowLeftIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface ScreenFrameProps {
  onBack: () => void;
  children: ReactNode;
}

export function ScreenFrame({ onBack, children }: ScreenFrameProps) {
  return (
    <div className="relative min-h-screen bg-background">
      <Button
        variant="ghost"
        size="sm"
        onClick={onBack}
        className="absolute top-4 left-4 z-10"
      >
        <ArrowLeftIcon data-icon="inline-start" />
        ギャラリーに戻る
      </Button>
      {children}
    </div>
  );
}
```

**Step 2: 画面レジストリとギャラリーグリッドを実装する**

レジストリは空配列から始め、以降のタスクで1画面ずつ `import` と配列要素の追加を行う(タスク7を除き、タスク4/5/6/8/9/10/11/12 が計8画面を登録する)。

```tsx
// src/screens/gallery.tsx
import { useState } from "react";
import type { ComponentType } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export interface ScreenDefinition {
  key: string;
  title: string;
  description: string;
  component: ComponentType<{ onBack: () => void }>;
}

// 以降のタスクで `import XxxScreen from "./xxx-screen"` と
// 配列要素を追加していく(このタスク時点では空)。
export const SCREENS: ScreenDefinition[] = [];

export function ScreensGallery() {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const activeScreen = SCREENS.find((screen) => screen.key === activeKey);
  if (activeScreen) {
    const ActiveComponent = activeScreen.component;
    return <ActiveComponent onBack={() => setActiveKey(null)} />;
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-8">
      <header className="flex flex-col gap-1">
        <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Screen Patterns
        </span>
        <h2 className="text-2xl font-semibold text-foreground">
          画面パターン
        </h2>
        <p className="text-sm text-muted-foreground">
          コンポーネントを組み合わせた、実際のシステムで使われる画面の実例です。
        </p>
      </header>

      {SCREENS.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          準備中です。
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SCREENS.map((screen) => (
            <Card
              key={screen.key}
              className="cursor-pointer transition-colors hover:border-foreground/30"
              onClick={() => setActiveKey(screen.key)}
            >
              <CardHeader>
                <CardTitle>{screen.title}</CardTitle>
                <CardDescription>{screen.description}</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
```

**Step 3: 検証**

```bash
bun run check:fix
bunx tsc --noEmit
```

この時点では `gallery.tsx` はどこからも参照されていないため `bun run build` は既存動作に影響しない。ブラウザ確認は Task 2(index.tsx 統合)で行う。新語(`ScreenFrame` など)が cspell に引っかかる場合は `app-words.txt` に追加する。

**Step 4: Commit**

```bash
git add src/screens/gallery.tsx src/screens/screen-frame.tsx package.json
git commit -m "feat: 画面パターンギャラリーの基盤を追加"
```

---

### Task 2: index.tsx へのモード切り替え統合

**Files:**

- Modify: `src/index.tsx`

**Step 1: 表示モード切り替えを追加する**

現在の `App` コンポーネントは既存の Tabs カタログをそのまま返している。これを `mode` state で「コンポーネント」/「画面パターン」に出し分ける形に変更する。既存の Tabs カタログ部分(`CATEGORIES`・`Tabs`)はそのまま維持し、`ScreensGallery` を並行して呼び出せるようにする。

```tsx
// src/index.tsx の変更差分(抜粋)
import { useState } from "react"; // 既存の import { StrictMode } from "react" に追加
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ScreensGallery } from "@/screens/gallery";

type ViewMode = "components" | "screens";

function App() {
  const [mode, setMode] = useState<ViewMode>("components");

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        <div className="flex justify-center border-b p-4">
          <ToggleGroup
            value={[mode]}
            onValueChange={(next) => {
              if (next.length > 0) {
                setMode(next[0] as ViewMode);
              }
            }}
          >
            <ToggleGroupItem value="components">コンポーネント</ToggleGroupItem>
            <ToggleGroupItem value="screens">画面パターン</ToggleGroupItem>
          </ToggleGroup>
        </div>

        {mode === "components" ? (
          <main className="p-8">
            {/* 既存の max-w-6xl コンテナ + header + Tabs カタログをそのまま維持 */}
          </main>
        ) : (
          <ScreensGallery />
        )}
      </div>
      <Toaster />
    </TooltipProvider>
  );
}
```

`TooltipProvider` と `Toaster` は両モード共通の最上位に維持するため、Task 4 以降の画面が `Tooltip`/`toast` をそのまま使える。

**Step 2: 検証**

```bash
bun run check:fix
bunx tsc --noEmit
bun run build
```

`bun run dev` を起動し、ブラウザで「画面パターン」トグルをクリックして「準備中です。」が表示されること、「コンポーネント」に戻すと既存の9タブカタログが引き続き動作することを確認する(AGENTS.md の UI 変更時ブラウザ確認規約)。

**Step 3: Commit**

```bash
git add src/index.tsx
git commit -m "feat: コンポーネント/画面パターンの表示モード切り替えを追加"
```

---

### Task 3: App Shell レイアウト

**Files:**

- Create: `src/screens/app-shell.tsx`

Sidebar・Breadcrumb・ユーザーメニュー・通知・コマンドパレットは互いに強く結合した「1つの認証後レイアウト」を構成する要素であり、Task 6/7 で行ったような機能分割(一覧と詳細)とは性質が異なる——単体では意味を持たないレイアウト部品の集合体であるため、1タスクにまとめる。

**Step 1: 実装する**

```tsx
// src/screens/app-shell.tsx
"use client";

import {
  BellIcon,
  CreditCardIcon,
  FileTextIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react";
import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export type AppShellNavKey =
  | "dashboard"
  | "list"
  | "form"
  | "settings"
  | "billing";

const NAV_ITEMS: { key: AppShellNavKey; label: string; icon: typeof LayoutDashboardIcon }[] = [
  { key: "dashboard", label: "ダッシュボード", icon: LayoutDashboardIcon },
  { key: "list", label: "メンバー一覧", icon: UsersIcon },
  { key: "form", label: "新規作成", icon: FileTextIcon },
  { key: "settings", label: "設定", icon: SettingsIcon },
  { key: "billing", label: "プラン/請求", icon: CreditCardIcon },
];

const NOTIFICATIONS = [
  { title: "新しいコメント", description: "田中さんがタスクにコメントしました", time: "5分前" },
  { title: "承認依頼", description: "経費申請の承認待ちです", time: "1時間前" },
  { title: "メンテナンス予告", description: "明日2:00〜4:00に予定", time: "昨日" },
];

interface AppShellProps {
  activeNavKey: AppShellNavKey;
  /** 「ギャラリー」に続くパンくずの区間。1画面につき1本の Breadcrumb のみ描画するため、
   *  ページ本文側で別途 Breadcrumb を描画してはならない(例: ["メンバー一覧", "新規作成"])。 */
  breadcrumbs: string[];
  onBack: () => void;
  children: ReactNode;
}

export function AppShell({ activeNavKey, breadcrumbs, onBack, children }: AppShellProps) {
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <span className="px-2 text-sm font-semibold">Acme 管理画面</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>メニュー</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {NAV_ITEMS.map((item) => (
                  <SidebarMenuItem key={item.key}>
                    <SidebarMenuButton isActive={item.key === activeNavKey}>
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex w-full items-center gap-2 rounded-lg p-2 text-left hover:bg-accent">
              <Avatar className="size-7">
                <AvatarFallback>YS</AvatarFallback>
              </Avatar>
              <span className="text-sm">桜井 悠希</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>マイアカウント</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <SettingsIcon />
                  設定
                </DropdownMenuItem>
                <DropdownMenuItem variant="destructive">
                  <LogOutIcon />
                  ログアウト
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <header className="flex items-center justify-between gap-4 border-b p-3">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink
                    href="#"
                    onClick={(event) => {
                      event.preventDefault();
                      onBack();
                    }}
                  >
                    ギャラリー
                  </BreadcrumbLink>
                </BreadcrumbItem>
                {breadcrumbs.map((segment, index) => {
                  const isLast = index === breadcrumbs.length - 1;
                  return (
                    <Fragment key={segment}>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        {isLast ? (
                          <BreadcrumbPage>{segment}</BreadcrumbPage>
                        ) : (
                          <BreadcrumbLink
                            href="#"
                            onClick={(event) => event.preventDefault()}
                          >
                            {segment}
                          </BreadcrumbLink>
                        )}
                      </BreadcrumbItem>
                    </Fragment>
                  );
                })}
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsCommandOpen(true)}
              className="text-muted-foreground"
            >
              画面を検索...
              <KbdGroup className="ml-4">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </Button>

            <Popover>
              <PopoverTrigger render={<Button variant="ghost" size="icon" />}>
                <BellIcon />
                <span className="sr-only">通知</span>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <ItemGroup>
                  {NOTIFICATIONS.map((notification) => (
                    <Item key={notification.title}>
                      <ItemContent>
                        <ItemTitle>{notification.title}</ItemTitle>
                        <ItemDescription>{notification.description}</ItemDescription>
                      </ItemContent>
                      <Badge variant="secondary">{notification.time}</Badge>
                    </Item>
                  ))}
                </ItemGroup>
              </PopoverContent>
            </Popover>
          </div>
        </header>

        <div className="flex-1 p-6">{children}</div>
      </SidebarInset>

      <CommandDialog open={isCommandOpen} onOpenChange={setIsCommandOpen}>
        <Command>
          <CommandList>
            <CommandEmpty>該当する画面がありません。</CommandEmpty>
            <CommandGroup heading="画面へ移動">
              {NAV_ITEMS.map((item) => (
                <CommandItem key={item.key} onSelect={() => setIsCommandOpen(false)}>
                  <item.icon />
                  {item.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </SidebarProvider>
  );
}
```

`CommandDialog` の `open`/`onOpenChange` は `src/components/ui/command.tsx` の実際のシグネチャと一致することを確認済み。実装前に念のため同ファイルを再確認し、バージョン差異があればそれに合わせる。

**Step 2: 検証**

```bash
bun run check:fix
bunx tsc --noEmit
```

`AppShell` はまだどの画面からも呼ばれないため、この時点では単独の型チェックのみで良い(ブラウザ確認は Task 5 以降、実際に画面へ組み込んだ時点で行う)。

**Step 3: Commit**

```bash
git add src/screens/app-shell.tsx
git commit -m "feat: 認証後レイアウト用の AppShell を追加"
```

---

### Task 4: 認証画面

**Files:**

- Create: `src/screens/auth-screen.tsx`
- Modify: `src/screens/gallery.tsx`

**Step 1: 実装する**

`ScreenFrame` + 中央寄せ `Card` + 内部 `Tabs`(ログイン/サインアップ/パスワード再設定)。`Field`/`FieldGroup`/`FieldLabel` を用いたフォームレイアウトは `src/sections/forms-section.tsx` の既存パターンを踏襲する。

- ログインタブ: メールアドレス + パスワードの `Field`、「ログイン状態を保持する」`Checkbox`、送信 `Button`
- サインアップタブ: 氏名 + メールアドレス + パスワード + 確認用パスワードの `Field`
- パスワード再設定タブ: メールアドレスの `Field` のみ + 送信後は `Alert` で「再設定メールを送信しました」を表示(`useState` で送信済みフラグを管理)

**Step 2: `gallery.tsx` に登録する**

```tsx
// src/screens/gallery.tsx への追加
import AuthScreen from "./auth-screen";

export const SCREENS: ScreenDefinition[] = [
  {
    key: "auth",
    title: "認証",
    description: "ログイン・サインアップ・パスワード再設定",
    component: AuthScreen,
  },
];
```

**Step 3: 検証**

```bash
bun run check:fix
bunx tsc --noEmit
bun run build
```

`bun run dev` で「画面パターン」→「認証」カードを開き、3タブの切り替え・戻るボタンの動作をブラウザで確認する。新語があれば `app-words.txt` に追加し `bun run spell` を実行する。

**Step 4: Commit**

```bash
git add src/screens/auth-screen.tsx src/screens/gallery.tsx
git commit -m "feat: 認証画面パターンを追加"
```

---

### Task 5: ダッシュボード画面

**Files:**

- Create: `src/screens/dashboard-screen.tsx`
- Modify: `src/screens/gallery.tsx`

**Step 1: 実装する**

`AppShell activeNavKey="dashboard" breadcrumbs={["ダッシュボード"]}` でラップし、内部に以下を配置する:

- 統計カード3〜4枚のグリッド(`src/sections/data-display-section.tsx` の Progress カードや `actions-section.tsx` の構成を参考に、`Card` + 数値 + 前月比 `Badge`)
- `src/sections/chart-section.tsx` と同じ `ChartContainer`+`BarChart` 構成の月次推移チャート。`ScreensGallery` も Tabs と同様「クリックで新規マウント」する状態切り替えのため、`chart-section.tsx` で実際に発生した「初回マウント時に `fill="var(--color-x)"` のペイントが欠落する」不具合が同一メカニズムで再発する可能性がある。同ファイルの `ResizeObserver` 強制リフロー対策(該当箇所を参照)を予防的に踏襲し、Step 3 のブラウザ確認で実際に描画されることを必ず目視確認する
- 「最近のアクティビティ」`Table`(直近5件、ユーザー名+操作+日時)

```tsx
export default function DashboardScreen({ onBack }: { onBack: () => void }) {
  return (
    <AppShell activeNavKey="dashboard" breadcrumbs={["ダッシュボード"]} onBack={onBack}>
      {/* 統計カード + Chart + Table */}
    </AppShell>
  );
}
```

**Step 2: `gallery.tsx` に登録する**(Task 4 と同じ形式で `import DashboardScreen from "./dashboard-screen";` と配列要素を追加)

**Step 3: 検証**

`bun run check:fix` → `bunx tsc --noEmit` → `bun run build` → `bun run dev` でブラウザ確認。**特に Chart が初回表示で描画されるか(空白のままにならないか)を必ず目視確認する**(`src/sections/chart-section.tsx` 実装時に発覚した既知の回帰ポイント)。

**Step 4: Commit**

```bash
git add src/screens/dashboard-screen.tsx src/screens/gallery.tsx
git commit -m "feat: ダッシュボード画面パターンを追加"
```

---

### Task 6: 一覧画面(チームメンバー管理)

**Files:**

- Create: `src/screens/list-detail-screen.tsx`
- Modify: `src/screens/gallery.tsx`

**Step 1: 実装する**

`AppShell activeNavKey="list" breadcrumbs={["メンバー一覧"]}` でラップし、以下を配置する(詳細 Sheet は Task 7 で追加するため、このタスクでは一覧表示のみ):

- 検索 `Input`(`InputGroup` + 検索アイコン)+ ロール絞り込み `Select`
- `Table`(氏名 `Avatar`+名前、メール、ロール `Badge`、ステータス `Badge`、行末に `DropdownMenu`(編集/削除))
- `Pagination`(`src/sections/navigation-section.tsx` と同じ構成)

サンプルデータは5〜8件程度のチームメンバー配列を用意する。

**Step 2: `gallery.tsx` に登録する**

**Step 3: 検証**

`bun run check:fix` → `bunx tsc --noEmit` → `bun run build` → `bun run dev` でブラウザ確認(検索・絞り込み・ページ送り・行メニューの開閉)。

**Step 4: Commit**

```bash
git add src/screens/list-detail-screen.tsx src/screens/gallery.tsx
git commit -m "feat: メンバー一覧画面パターンを追加"
```

---

### Task 7: 詳細 Sheet 統合

**Files:**

- Modify: `src/screens/list-detail-screen.tsx`(新規ファイルなし、Task 6 の画面に追記する)

**Step 1: 実装する**

行クリック(または `DropdownMenu` の「詳細を表示」)で `Sheet` を開き、選択したメンバーの詳細(`Avatar`+氏名+メール+ロール+参加日+担当プロジェクト一覧)を表示する。`useState<Member | null>` で選択中メンバーを管理し、`Sheet open={selected !== null} onOpenChange={...}` とする。

**Step 2: 検証**

`bun run check:fix` → `bunx tsc --noEmit` → `bun run build` → `bun run dev` で行クリック→Sheet表示→閉じる、を実際にブラウザで確認する。

**Step 3: Commit**

```bash
git add src/screens/list-detail-screen.tsx
git commit -m "feat: メンバー一覧画面に詳細 Sheet を統合"
```

---

### Task 8: CRUD フォーム画面

**Files:**

- Create: `src/screens/resource-form-screen.tsx`
- Modify: `src/screens/gallery.tsx`

**Step 1: 実装する**

`AppShell activeNavKey="form" breadcrumbs={["メンバー一覧", "新規作成"]}` でラップする(パンくずは AppShell が一本化して描画するため、ページ本文側で別途 `Breadcrumb` を描画しない)。本文には `FieldSet`/`FieldGroup` によるフォーム(氏名・メール・ロール `Select`・参加日 `Calendar`・自己紹介 `Textarea`)+ バリデーション状態(必須項目未入力で `data-invalid`/`FieldError` 表示、`src/sections/forms-section.tsx` の `Field` パターンを踏襲)+ フッターに `保存する`/`キャンセル` `Button` を配置する。

**Step 2: `gallery.tsx` に登録する**

**Step 3: 検証**

`bun run check:fix` → `bunx tsc --noEmit` → `bun run build` → `bun run dev` で未入力送信時のバリデーション表示、正常入力時の遷移をブラウザで確認する。

**Step 4: Commit**

```bash
git add src/screens/resource-form-screen.tsx src/screens/gallery.tsx
git commit -m "feat: CRUD フォーム画面パターンを追加"
```

---

### Task 9: 設定画面

**Files:**

- Create: `src/screens/settings-screen.tsx`
- Modify: `src/screens/gallery.tsx`

**Step 1: 実装する**

`AppShell activeNavKey="settings" breadcrumbs={["設定"]}` でラップし、内部 `Tabs`(プロフィール/通知/セキュリティ/危険な操作)で切り替える:

- プロフィール: `Field` によるアバター(`Avatar`)+氏名+自己紹介
- 通知: `Switch` を並べた通知設定一覧(`src/sections/overlays-section.tsx` の Sheet 内 Switch パターンを参考に)
- セキュリティ: パスワード変更 `Field`、二段階認証 `Switch`
- 危険な操作: `AlertDialog` によるアカウント削除確認(`src/sections/overlays-section.tsx` の Alert Dialog パターンを踏襲)

**Step 2: `gallery.tsx` に登録する**

**Step 3: 検証**

`bun run check:fix` → `bunx tsc --noEmit` → `bun run build` → `bun run dev` で4タブの切り替えと削除確認ダイアログの開閉をブラウザで確認する。

**Step 4: Commit**

```bash
git add src/screens/settings-screen.tsx src/screens/gallery.tsx
git commit -m "feat: 設定画面パターンを追加"
```

---

### Task 10: 状態画面(空/404/403/エラー)

**Files:**

- Create: `src/screens/status-screens.tsx`
- Modify: `src/screens/gallery.tsx`

**Step 1: 実装する**

`ScreenFrame` でラップし、内部 `Tabs` で4バリエーションを切り替える(それぞれ `Empty`+`EmptyHeader`+`EmptyMedia`+`EmptyTitle`+`EmptyDescription`+`EmptyContent` の組み合わせ、`src/sections/feedback-section.tsx` の Empty パターンを踏襲):

- 空状態: 「データがありません」+ 作成を促す `Button`
- 404: 「ページが見つかりません」+ ホームへ戻る `Button`
- 403: 「権限がありません」+ 管理者への問い合わせ導線
- エラー(500相当): 「予期しないエラーが発生しました」+ 再試行 `Button`

**Step 2: `gallery.tsx` に登録する**

**Step 3: 検証**

`bun run check:fix` → `bunx tsc --noEmit` → `bun run build` → `bun run dev` で4タブすべてをブラウザで確認する。

**Step 4: Commit**

```bash
git add src/screens/status-screens.tsx src/screens/gallery.tsx
git commit -m "feat: 状態画面パターン(空/404/403/エラー)を追加"
```

---

### Task 11: プラン変更/請求画面

**Files:**

- Create: `src/screens/billing-screen.tsx`
- Modify: `src/screens/gallery.tsx`

**Step 1: 実装する**

`AppShell activeNavKey="billing" breadcrumbs={["プラン/請求"]}` でラップし、以下を配置する(マーケティング用LPではなく、ログイン後にプランを変更するアプリ内画面として実装する):

- 現在のプラン表示 `Card`(プラン名 `Badge`+次回請求日+金額)
- 3プラン比較(`RadioGroup` でプラン選択、各プランを `Card` で表示、`src/sections/data-display-section.tsx` の「スタータープラン」カードを3枚構成に拡張)
- 請求先情報 `Field`(カード番号下4桁の表示のみ、実際の決済連携はスコープ外と明記)

**Step 2: `gallery.tsx` に登録する**

**Step 3: 検証**

`bun run check:fix` → `bunx tsc --noEmit` → `bun run build` → `bun run dev` でプラン選択の切り替えをブラウザで確認する。

**Step 4: Commit**

```bash
git add src/screens/billing-screen.tsx src/screens/gallery.tsx
git commit -m "feat: プラン変更/請求画面パターンを追加"
```

---

### Task 12: オンボーディングウィザード画面

**Files:**

- Create: `src/screens/onboarding-screen.tsx`
- Modify: `src/screens/gallery.tsx`

**Step 1: 実装する**

`ScreenFrame` でラップし、`useState<number>` でステップ(3ステップ: ①会社情報 ②チーム招待 ③完了)を管理する。上部に `Progress`(現在ステップ/全ステップ)、各ステップは `FieldGroup` によるフォーム(①会社名・業種 `Select`、②招待メールアドレスをカンマ区切りで入力する `Textarea` 1つ(`FieldDescription` で「複数のメールアドレスはカンマで区切って入力してください」と説明)、③完了メッセージ+ダッシュボードへの導線)、フッターに「戻る」/「次へ」`Button`(最終ステップは「開始する」に変化)。

**Step 2: `gallery.tsx` に登録する**

**Step 3: 検証**

`bun run check:fix` → `bunx tsc --noEmit` → `bun run build` → `bun run dev` で3ステップの前後移動と`Progress`表示の更新をブラウザで確認する。

**Step 4: Commit**

```bash
git add src/screens/onboarding-screen.tsx src/screens/gallery.tsx
git commit -m "feat: オンボーディングウィザード画面パターンを追加"
```

---

### Task 13: 最終統合・検証

**Files:**

- (新規/変更なし。全体検証のみ)

**Step 1: 静的検証**

```bash
bun run check
bunx tsc --noEmit
bun run build
```

**Step 2: cspell 最終確認**

```bash
bun run spell
```

未知語が残っていれば `app-words.txt` に追加する。

**Step 3: ブラウザでの横断確認**

`bun run dev` を起動し、以下を1セッションで通しで確認する(個別タスクでの確認は各画面単体の疎通確認、本タスクは画面間遷移を含む回帰確認という位置付けで冗長ではない):

1. 「画面パターン」トグルに切り替え、8枚のカードが表示されることを確認
2. 各カードを開き、AppShell 系5画面(ダッシュボード/一覧/フォーム/設定/請求)で Sidebar のナビゲーション表示・Breadcrumb の「ギャラリー」リンク・通知 Popover・コマンドパレット(⌘K)が機能することを確認
3. スタンドアロン3画面(認証/状態/オンボーディング)で `ScreenFrame` の「ギャラリーに戻る」ボタンが機能することを確認
4. ダッシュボード画面の Chart が初回表示で正しく描画されること(空白バグの再発が無いこと)を確認
5. 「コンポーネント」トグルに戻し、既存の9タブカタログが引き続き正常に動作することを確認(既存機能のデグレが無いことの確認)
6. ブラウザの DevTools コンソールにエラーが出ていないことを確認

**Step 4: Commit**

このタスクはコード変更を伴わないため、コミットは不要(検証のみ)。もし cspell 辞書の追加漏れが見つかった場合のみ:

```bash
git add app-words.txt
git commit -m "chore: 画面パターン追加に伴う cspell 辞書更新"
```
