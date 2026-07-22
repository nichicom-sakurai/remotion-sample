import { BellIcon, LogOutIcon, SettingsIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Fragment, useEffect, useState } from "react";
import { ThemeMenu } from "@/components/theme-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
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
import { APP_SHELL_NAV_ITEMS, type ScreenKey } from "./registry";

const NOTIFICATIONS = [
  {
    title: "新しいコメント",
    description: "田中さんがタスクにコメントしました",
    time: "5分前",
  },
  {
    title: "承認依頼",
    description: "経費申請の承認待ちです",
    time: "1時間前",
  },
  {
    title: "メンテナンス予告",
    description: "明日2:00〜4:00に予定",
    time: "昨日",
  },
];

export interface AppShellBreadcrumbSegment {
  label: string;
  /** 未指定、または末尾セグメントの場合は非活性テキストとして描画される。 */
  onSelect?: () => void;
}

interface AppShellProps {
  activeNavKey: ScreenKey;
  /** 「ギャラリー」に続くパンくずの区間。1画面につき1本の Breadcrumb のみ描画するため、
   *  ページ本文側で別途 Breadcrumb を描画してはならない
   *  (例: [{ label: "メンバー一覧", onSelect: () => onNavigate("list") }, { label: "新規作成" }])。 */
  breadcrumbs: AppShellBreadcrumbSegment[];
  onBack: () => void;
  onNavigate?: (key: ScreenKey) => void;
  children: ReactNode;
}

export function AppShell({
  activeNavKey,
  breadcrumbs,
  onBack,
  onNavigate,
  children,
}: AppShellProps) {
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  // ⌘K(Mac)/ Ctrl+K(Windows/Linux)でコマンドパレットを開くグローバルショートカット。
  // macOSのCocoaテキスト編集キーバインドでは Ctrl+K が「行末まで削除」に割り当てられているため、
  // 編集可能要素(input/textarea/select/contentEditable)にフォーカスがある場合、
  // Ctrl+K はネイティブ動作に委ね、アプリのショートカットとしては発火させない。
  // Cmd+K(metaKey)はどこでも安全なアプリショートカットとして扱う。
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k") {
        return;
      }

      if (event.ctrlKey && !event.metaKey) {
        const target = event.target;
        const isEditableElement =
          target instanceof HTMLElement &&
          (target instanceof HTMLInputElement ||
            target instanceof HTMLTextAreaElement ||
            target instanceof HTMLSelectElement ||
            target.isContentEditable);
        if (isEditableElement) {
          return;
        }
      }

      if (event.metaKey || event.ctrlKey) {
        event.preventDefault();
        setIsCommandOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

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
                {APP_SHELL_NAV_ITEMS.map((item) => (
                  <SidebarMenuItem key={item.key}>
                    <SidebarMenuButton
                      isActive={item.key === activeNavKey}
                      onClick={() => onNavigate?.(item.key)}
                    >
                      <item.navIcon />
                      <span>{item.navLabel}</span>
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
                  const isSelectable = !isLast && segment.onSelect;
                  return (
                    <Fragment key={segment.label}>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        {isSelectable ? (
                          <BreadcrumbLink
                            href="#"
                            onClick={(event) => {
                              event.preventDefault();
                              segment.onSelect?.();
                            }}
                          >
                            {segment.label}
                          </BreadcrumbLink>
                        ) : (
                          <BreadcrumbPage>{segment.label}</BreadcrumbPage>
                        )}
                      </BreadcrumbItem>
                    </Fragment>
                  );
                })}
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex items-center gap-2">
            <ThemeMenu />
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
                        <ItemDescription>
                          {notification.description}
                        </ItemDescription>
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
              {APP_SHELL_NAV_ITEMS.map((item) => (
                <CommandItem
                  key={item.key}
                  onSelect={() => {
                    onNavigate?.(item.key);
                    setIsCommandOpen(false);
                  }}
                >
                  <item.navIcon />
                  {item.navLabel}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </SidebarProvider>
  );
}
