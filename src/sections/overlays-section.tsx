import {
  CircleHelpIcon,
  CopyIcon,
  DownloadIcon,
  FileTextIcon,
  PencilIcon,
  PenLineIcon,
  PlusIcon,
  Settings2Icon,
  SettingsIcon,
  Share2Icon,
  SlidersHorizontalIcon,
  Trash2Icon,
  UsersIcon,
} from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type Priority = "low" | "medium" | "high";
type SortOrder = "name" | "date" | "size";

export default function OverlaysSection() {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isNotifyOnShare, setIsNotifyOnShare] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [priority, setPriority] = useState<Priority>("medium");
  const [isCompactView, setIsCompactView] = useState(false);
  const [sortOrder, setSortOrder] = useState<SortOrder>("name");

  return (
    <section className="flex flex-col gap-6">
      <header className="flex flex-col gap-1">
        <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Overlays
        </span>
        <h2 className="text-2xl font-semibold text-foreground">オーバーレイ</h2>
        <p className="text-sm text-muted-foreground">
          画面の上に重ねて表示する、モーダルやメニュー系のコンポーネント群です。
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Dialog</CardTitle>
            <CardDescription>
              入力や確認など、フォーカスを要する操作を行うモーダル
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                <PenLineIcon data-icon="inline-start" />
                プロフィールを編集
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>プロフィールを編集</DialogTitle>
                  <DialogDescription>
                    表示名やステータスはチームメンバー全員に公開されます。
                  </DialogDescription>
                </DialogHeader>
                <p className="text-sm text-muted-foreground">
                  実際の画面では、ここに入力フォームが配置されます。
                </p>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>
                    キャンセル
                  </DialogClose>
                  <DialogClose render={<Button />}>保存する</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alert Dialog</CardTitle>
            <CardDescription>
              取り消せない操作の前にユーザーへ最終確認を求める
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
              <AlertDialogTrigger render={<Button variant="destructive" />}>
                <Trash2Icon data-icon="inline-start" />
                アカウントを削除
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>本当に削除しますか?</AlertDialogTitle>
                  <AlertDialogDescription>
                    この操作は取り消せません。アカウントに紐づくデータもすべて削除されます。
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>キャンセル</AlertDialogCancel>
                  <AlertDialogAction
                    variant="destructive"
                    onClick={() => setIsDeleteOpen(false)}
                  >
                    削除する
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sheet</CardTitle>
            <CardDescription>
              一覧を隠さずに操作できる、画面端からのサイドパネル
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Sheet>
              <SheetTrigger render={<Button variant="outline" />}>
                <SlidersHorizontalIcon data-icon="inline-start" />
                絞り込み条件
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>商品を絞り込む</SheetTitle>
                  <SheetDescription>
                    カテゴリや在庫状況を指定して一覧を絞り込みます。
                  </SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-3 px-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="sheet-in-stock">在庫ありのみ表示</Label>
                    <Switch id="sheet-in-stock" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="sheet-on-sale">セール中のみ表示</Label>
                    <Switch id="sheet-on-sale" />
                  </div>
                </div>
                <SheetFooter>
                  <SheetClose render={<Button />}>
                    この条件で絞り込む
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Drawer</CardTitle>
            <CardDescription>
              モバイル操作を想定した、画面下からのシート
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Drawer>
              <DrawerTrigger render={<Button variant="outline" />}>
                <SettingsIcon data-icon="inline-start" />
                アプリ設定
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>アプリ設定</DrawerTitle>
                  <DrawerDescription>
                    通知や効果音など、端末ごとの設定を変更します。
                  </DrawerDescription>
                </DrawerHeader>
                <div className="flex flex-col gap-3 px-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="drawer-notify">プッシュ通知</Label>
                    <Switch id="drawer-notify" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="drawer-sound">効果音</Label>
                    <Switch id="drawer-sound" />
                  </div>
                </div>
                <DrawerFooter>
                  <DrawerClose render={<Button />}>閉じる</DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Popover</CardTitle>
            <CardDescription>
              クリックした要素の近くに小さな補助コンテンツを表示する
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Popover>
              <PopoverTrigger render={<Button variant="outline" />}>
                <Share2Icon data-icon="inline-start" />
                共有
              </PopoverTrigger>
              <PopoverContent>
                <PopoverHeader>
                  <PopoverTitle>このページを共有</PopoverTitle>
                  <PopoverDescription>
                    リンクを知っている人だけが閲覧できます。
                  </PopoverDescription>
                </PopoverHeader>
                <div className="flex items-center justify-between">
                  <Label htmlFor="popover-notify">閲覧をメールで通知</Label>
                  <Switch
                    id="popover-notify"
                    checked={isNotifyOnShare}
                    onCheckedChange={setIsNotifyOnShare}
                  />
                </div>
                <Button size="sm">リンクをコピー</Button>
              </PopoverContent>
            </Popover>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hover Card</CardTitle>
            <CardDescription>
              ホバーするだけで、リンク先の概要をプレビュー表示する
            </CardDescription>
          </CardHeader>
          <CardContent>
            <HoverCard>
              <HoverCardTrigger
                href="#"
                onClick={(event) => event.preventDefault()}
                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                @yuki_sakurai
              </HoverCardTrigger>
              <HoverCardContent>
                <div className="flex items-start gap-3">
                  <Avatar>
                    <AvatarFallback>YS</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium text-foreground">
                      桜井 悠希
                    </p>
                    <p className="text-sm text-muted-foreground">
                      フロントエンドエンジニア。2023年からチームに参加しています。
                    </p>
                  </div>
                </div>
              </HoverCardContent>
            </HoverCard>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tooltip</CardTitle>
            <CardDescription>
              アイコンなど、説明が省略された要素の補足を短く示す
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tooltip>
              <TooltipTrigger render={<Button variant="ghost" size="icon" />}>
                <CircleHelpIcon />
                <span className="sr-only">ヘルプ</span>
              </TooltipTrigger>
              <TooltipContent>
                キーボードショートカット一覧を表示します
              </TooltipContent>
            </Tooltip>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Context Menu</CardTitle>
            <CardDescription>
              対象を右クリックした位置に操作候補を表示する
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContextMenu>
              <ContextMenuTrigger className="flex h-24 w-full items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
                このエリアを右クリック
              </ContextMenuTrigger>
              <ContextMenuContent>
                <ContextMenuGroup>
                  <ContextMenuItem>
                    <CopyIcon />
                    コピー
                  </ContextMenuItem>
                  <ContextMenuItem>
                    <PencilIcon />
                    名前を変更
                  </ContextMenuItem>
                  <ContextMenuItem variant="destructive">
                    <Trash2Icon />
                    削除
                  </ContextMenuItem>
                </ContextMenuGroup>
                <ContextMenuSeparator />
                <ContextMenuCheckboxItem
                  checked={isFavorite}
                  onCheckedChange={setIsFavorite}
                >
                  お気に入りに追加
                </ContextMenuCheckboxItem>
                <ContextMenuSeparator />
                <ContextMenuRadioGroup
                  value={priority}
                  onValueChange={(value) => setPriority(value as Priority)}
                >
                  <ContextMenuLabel>優先度</ContextMenuLabel>
                  <ContextMenuRadioItem value="low">低</ContextMenuRadioItem>
                  <ContextMenuRadioItem value="medium">中</ContextMenuRadioItem>
                  <ContextMenuRadioItem value="high">高</ContextMenuRadioItem>
                </ContextMenuRadioGroup>
              </ContextMenuContent>
            </ContextMenu>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Dropdown Menu</CardTitle>
            <CardDescription>
              ボタンをクリックして表示する、操作候補の一覧
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" />}>
                <Settings2Icon data-icon="inline-start" />
                表示設定
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>表示設定</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <DownloadIcon />
                    エクスポート
                  </DropdownMenuItem>
                  <DropdownMenuItem variant="destructive">
                    <Trash2Icon />
                    すべて削除
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  checked={isCompactView}
                  onCheckedChange={setIsCompactView}
                >
                  コンパクト表示
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup
                  value={sortOrder}
                  onValueChange={(value) => setSortOrder(value as SortOrder)}
                >
                  <DropdownMenuLabel>並び替え</DropdownMenuLabel>
                  <DropdownMenuRadioItem value="name">
                    名前順
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="date">
                    更新日順
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="size">
                    サイズ順
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Command</CardTitle>
            <CardDescription>
              キーボード操作で目的の項目をすばやく検索・実行する
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Command className="rounded-lg border shadow-md">
              <CommandInput placeholder="コマンドを検索..." />
              <CommandList>
                <CommandEmpty>該当する結果がありません。</CommandEmpty>
                <CommandGroup heading="ページ">
                  <CommandItem>
                    <FileTextIcon />
                    ドキュメント
                  </CommandItem>
                  <CommandItem>
                    <UsersIcon />
                    メンバー一覧
                  </CommandItem>
                </CommandGroup>
                <CommandGroup heading="アクション">
                  <CommandItem>
                    <PlusIcon />
                    新規プロジェクト作成
                    <CommandShortcut>⌘N</CommandShortcut>
                  </CommandItem>
                  <CommandItem>
                    <SettingsIcon />
                    設定を開く
                  </CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
