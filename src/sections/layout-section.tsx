"use client";

import {
  ChevronsUpDownIcon,
  FolderIcon,
  HomeIcon,
  LanguagesIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react";
import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { DirectionProvider } from "@/components/ui/direction";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sidebar,
  SidebarContent,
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
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const carouselSlides = [
  { title: "登山", description: "稜線を歩き山頂からの景色を楽しむ" },
  { title: "海辺", description: "波音を聞きながら砂浜を散歩する" },
  { title: "都市", description: "高層ビル群の夜景を見渡す" },
  { title: "森林", description: "木漏れ日の中の小径を歩く" },
];

const announcementItems = [
  "メンテナンスは7月10日の深夜に予定されています。",
  "新しいダッシュボードデザインを公開しました。",
  "APIのレート制限が1分あたり120リクエストに変更されました。",
  "モバイルアプリでダークモードに対応しました。",
  "請求書のダウンロード機能を追加しました。",
  "サポートチャットの平均応答時間を短縮しました。",
];

const sidebarMenuItems = [
  { title: "ホーム", icon: HomeIcon },
  { title: "プロジェクト", icon: FolderIcon },
  { title: "メンバー", icon: UsersIcon },
  { title: "設定", icon: SettingsIcon },
];

export default function LayoutSection() {
  const [direction, setDirection] = React.useState<"ltr" | "rtl">("ltr");

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Accordion</CardTitle>
          <CardDescription>
            よくある質問を折りたたみ形式で整理する。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion defaultValue={["shipping"]}>
            <AccordionItem value="shipping">
              <AccordionTrigger>
                配送にはどれくらい時間がかかりますか?
              </AccordionTrigger>
              <AccordionContent>
                通常は注文確定から2〜3営業日以内に発送されます。
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="return">
              <AccordionTrigger>返品はできますか?</AccordionTrigger>
              <AccordionContent>
                未開封の商品であれば到着後30日以内に返品を受け付けます。
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="payment">
              <AccordionTrigger>支払い方法を教えてください</AccordionTrigger>
              <AccordionContent>
                クレジットカード、銀行振込、代金引換に対応しています。
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Collapsible</CardTitle>
          <CardDescription>
            リリースノートの詳細を開閉して確認する。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Collapsible defaultOpen className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium">v2.4.0 の変更点</span>
              <CollapsibleTrigger
                render={<Button variant="ghost" size="icon-sm" />}
              >
                <ChevronsUpDownIcon />
                <span className="sr-only">変更点の表示を切り替える</span>
              </CollapsibleTrigger>
            </div>
            <div className="rounded-lg border px-3 py-2 text-sm">
              ダッシュボードの初期読み込み速度を改善しました。
            </div>
            <CollapsibleContent className="flex flex-col gap-2">
              <div className="rounded-lg border px-3 py-2 text-sm">
                通知設定にサイレント時間帯を追加しました。
              </div>
              <div className="rounded-lg border px-3 py-2 text-sm">
                CSVエクスポート時の文字化けを修正しました。
              </div>
            </CollapsibleContent>
          </Collapsible>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>ScrollArea</CardTitle>
          <CardDescription>
            お知らせを一覧化しカスタムスクロールバーで表示する。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-48 rounded-lg border">
            <ul className="flex flex-col gap-3 p-4">
              {announcementItems.map((item) => (
                <li key={item} className="text-sm text-muted-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </ScrollArea>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>DirectionProvider</CardTitle>
          <CardDescription>
            テキスト方向(LTR / RTL)を切り替えて表示を確認する。
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm">RTL レイアウトを有効にする</span>
            <Switch
              checked={direction === "rtl"}
              onCheckedChange={(checked) =>
                setDirection(checked ? "rtl" : "ltr")
              }
            />
          </div>
          <div dir={direction}>
            <DirectionProvider direction={direction}>
              <div
                className={cn(
                  "flex items-center gap-2 rounded-lg border p-3 text-sm",
                  direction === "rtl" && "flex-row-reverse text-right",
                )}
              >
                <LanguagesIcon className="size-4 shrink-0 text-muted-foreground" />
                <span>
                  方向の切り替えに合わせてアイコンの位置も反転します。
                </span>
              </div>
            </DirectionProvider>
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Resizable</CardTitle>
          <CardDescription>
            ドラッグ操作でパネル幅を調整できるレイアウト。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResizablePanelGroup
            orientation="horizontal"
            className="min-h-[220px] rounded-lg border"
          >
            <ResizablePanel defaultSize={30} minSize={20}>
              <div className="flex h-full items-center justify-center p-4 text-center text-sm text-muted-foreground">
                ナビゲーション
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={70} minSize={30}>
              <div className="flex h-full items-center justify-center p-4 text-center text-sm text-muted-foreground">
                メインコンテンツ
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Carousel</CardTitle>
          <CardDescription>
            矢印ボタンやキーボードの左右キーで切り替えられるスライドショー。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Carousel className="mx-auto w-full max-w-sm sm:max-w-md">
            <CarouselContent>
              {carouselSlides.map((slide) => (
                <CarouselItem key={slide.title}>
                  <div className="flex aspect-video flex-col items-center justify-center gap-1 rounded-lg border bg-muted/50 p-4 text-center">
                    <span className="text-xl font-semibold">{slide.title}</span>
                    <span className="text-sm text-muted-foreground">
                      {slide.description}
                    </span>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Sidebar</CardTitle>
          <CardDescription>
            折りたたみ可能なサイドナビゲーションを備えたレイアウト。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative isolate h-[420px] w-full overflow-hidden rounded-lg border">
            <SidebarProvider className="h-full min-h-0">
              <Sidebar collapsible="offcanvas" className="absolute h-full">
                <SidebarHeader>
                  <span className="px-2 text-sm font-semibold">
                    Acme 管理画面
                  </span>
                </SidebarHeader>
                <SidebarContent>
                  <SidebarGroup>
                    <SidebarGroupLabel>メニュー</SidebarGroupLabel>
                    <SidebarGroupContent>
                      <SidebarMenu>
                        {sidebarMenuItems.map((item) => (
                          <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton>
                              <item.icon />
                              <span>{item.title}</span>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        ))}
                      </SidebarMenu>
                    </SidebarGroupContent>
                  </SidebarGroup>
                </SidebarContent>
              </Sidebar>
              <SidebarInset>
                <header className="flex items-center gap-2 border-b p-3">
                  <SidebarTrigger />
                  <span className="text-sm font-medium">ダッシュボード</span>
                </header>
                <div className="flex flex-1 items-center justify-center p-4 text-center text-sm text-muted-foreground">
                  左上のボタンでサイドバーの表示・非表示を切り替えられます。
                </div>
              </SidebarInset>
            </SidebarProvider>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
