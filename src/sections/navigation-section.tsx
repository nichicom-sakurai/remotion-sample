import { useState } from "react";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TOTAL_PAGES = 5;
const ZOOM_LEVELS = ["100", "125", "150"] as const;
type ZoomLevel = (typeof ZOOM_LEVELS)[number];

export default function NavigationSection() {
  const [currentPage, setCurrentPage] = useState(1);
  const [showSidebar, setShowSidebar] = useState(true);
  const [zoomLevel, setZoomLevel] = useState<ZoomLevel>("100");

  return (
    <section className="flex flex-col gap-6">
      <header className="flex flex-col gap-1">
        <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Navigation
        </span>
        <h2 className="text-2xl font-semibold text-foreground">
          ナビゲーション
        </h2>
        <p className="text-sm text-muted-foreground">
          画面内や画面間の移動を助ける、階層表示や切り替え系のコンポーネント群です。
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Tabs</CardTitle>
            <CardDescription>
              同じ階層にある複数のコンテンツを切り替えて表示する
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">概要</TabsTrigger>
                <TabsTrigger value="analytics">分析</TabsTrigger>
                <TabsTrigger value="settings">設定</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <p className="text-sm text-muted-foreground">
                  プロジェクト全体の進捗をひと目で確認できます。
                </p>
              </TabsContent>
              <TabsContent value="analytics">
                <p className="text-sm text-muted-foreground">
                  閲覧数やコンバージョン率などの指標を表示します。
                </p>
              </TabsContent>
              <TabsContent value="settings">
                <p className="text-sm text-muted-foreground">
                  通知や権限など、プロジェクト固有の設定を変更します。
                </p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Breadcrumb</CardTitle>
            <CardDescription>
              現在地までの階層をたどり、上位ページへ戻れるようにする
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink
                    href="#"
                    onClick={(event) => event.preventDefault()}
                  >
                    ホーム
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink
                    href="#"
                    onClick={(event) => event.preventDefault()}
                  >
                    プロジェクト
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbEllipsis />
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>資料一覧</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pagination</CardTitle>
            <CardDescription>
              長い一覧をページ単位に分割し、目的のページへ移動する
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    text="前へ"
                    onClick={(event) => {
                      event.preventDefault();
                      setCurrentPage((page) => Math.max(1, page - 1));
                    }}
                  />
                </PaginationItem>
                {Array.from(
                  { length: TOTAL_PAGES },
                  (_, index) => index + 1,
                ).map((page) => (
                  <PaginationItem key={page}>
                    <PaginationLink
                      href="#"
                      isActive={page === currentPage}
                      onClick={(event) => {
                        event.preventDefault();
                        setCurrentPage(page);
                      }}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext
                    href="#"
                    text="次へ"
                    onClick={(event) => {
                      event.preventDefault();
                      setCurrentPage((page) => Math.min(TOTAL_PAGES, page + 1));
                    }}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Navigation Menu</CardTitle>
            <CardDescription>
              サイト全体の主要な導線を、階層メニューでまとめる
            </CardDescription>
          </CardHeader>
          <CardContent>
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>プロダクト</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-64 gap-1">
                      <li>
                        <NavigationMenuLink
                          href="#"
                          onClick={(event) => event.preventDefault()}
                        >
                          ダッシュボード
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink
                          href="#"
                          onClick={(event) => event.preventDefault()}
                        >
                          レポート
                        </NavigationMenuLink>
                      </li>
                      <li>
                        <NavigationMenuLink
                          href="#"
                          onClick={(event) => event.preventDefault()}
                        >
                          自動化
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    href="#"
                    onClick={(event) => event.preventDefault()}
                    className={navigationMenuTriggerStyle()}
                  >
                    料金
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink
                    href="#"
                    onClick={(event) => event.preventDefault()}
                    className={navigationMenuTriggerStyle()}
                  >
                    ドキュメント
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Menubar</CardTitle>
            <CardDescription>
              デスクトップアプリのような、常時表示のメニューバー
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Menubar>
              <MenubarMenu>
                <MenubarTrigger>ファイル</MenubarTrigger>
                <MenubarContent>
                  <MenubarGroup>
                    <MenubarItem>
                      新規作成
                      <MenubarShortcut>⌘N</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>開く...</MenubarItem>
                  </MenubarGroup>
                  <MenubarSeparator />
                  <MenubarItem variant="destructive">終了</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger>編集</MenubarTrigger>
                <MenubarContent>
                  <MenubarGroup>
                    <MenubarItem>
                      元に戻す
                      <MenubarShortcut>⌘Z</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>やり直す</MenubarItem>
                  </MenubarGroup>
                </MenubarContent>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger>表示</MenubarTrigger>
                <MenubarContent>
                  <MenubarCheckboxItem
                    checked={showSidebar}
                    onCheckedChange={setShowSidebar}
                  >
                    サイドバーを表示
                  </MenubarCheckboxItem>
                  <MenubarSeparator />
                  <MenubarRadioGroup
                    value={zoomLevel}
                    onValueChange={(value) => setZoomLevel(value as ZoomLevel)}
                  >
                    <MenubarLabel>ズーム</MenubarLabel>
                    <MenubarRadioItem value="100">100%</MenubarRadioItem>
                    <MenubarRadioItem value="125">125%</MenubarRadioItem>
                    <MenubarRadioItem value="150">150%</MenubarRadioItem>
                  </MenubarRadioGroup>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
