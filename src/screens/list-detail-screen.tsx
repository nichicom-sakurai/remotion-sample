import {
  EyeIcon,
  MoreHorizontalIcon,
  PencilIcon,
  SearchIcon,
  Trash2Icon,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MEMBER_ROLES, type MemberRole } from "@/lib/member";
import { AppShell } from "./app-shell";
import type { ScreenKey } from "./registry";

type MemberStatus = "有効" | "招待中" | "無効";

interface TeamMember {
  id: string;
  name: string;
  initial: string;
  email: string;
  role: MemberRole;
  status: MemberStatus;
  joinDate: string;
  projects: string[];
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "1",
    name: "田中 太郎",
    initial: "田",
    email: "tanaka.taro@example.com",
    role: "管理者",
    status: "有効",
    joinDate: "2021-04-01",
    projects: ["社内ポータルリニューアル", "採用サイト刷新"],
  },
  {
    id: "2",
    name: "佐藤 花子",
    initial: "佐",
    email: "sato.hanako@example.com",
    role: "編集者",
    status: "有効",
    joinDate: "2022-07-19",
    projects: ["顧客管理システム", "請求書自動発行"],
  },
  {
    id: "3",
    name: "鈴木 一郎",
    initial: "鈴",
    email: "suzuki.ichiro@example.com",
    role: "閲覧者",
    status: "招待中",
    joinDate: "2024-01-10",
    projects: [],
  },
  {
    id: "4",
    name: "高橋 美咲",
    initial: "高",
    email: "takahashi.misaki@example.com",
    role: "編集者",
    status: "有効",
    joinDate: "2020-10-05",
    projects: [
      "社内ポータルリニューアル",
      "モバイルアプリ開発",
      "ヘルプセンター多言語化",
    ],
  },
  {
    id: "5",
    name: "伊藤 健二",
    initial: "伊",
    email: "ito.kenji@example.com",
    role: "閲覧者",
    status: "無効",
    joinDate: "2019-06-01",
    projects: [],
  },
  {
    id: "6",
    name: "渡辺 直子",
    initial: "渡",
    email: "watanabe.naoko@example.com",
    role: "管理者",
    status: "有効",
    joinDate: "2018-09-15",
    projects: ["顧客管理システム", "採用サイト刷新"],
  },
  {
    id: "7",
    name: "山本 大輔",
    initial: "山",
    email: "yamamoto.daisuke@example.com",
    role: "編集者",
    status: "招待中",
    joinDate: "2023-11-20",
    projects: ["モバイルアプリ開発"],
  },
  {
    id: "8",
    name: "中村 由美",
    initial: "中",
    email: "nakamura.yumi@example.com",
    role: "閲覧者",
    status: "有効",
    joinDate: "2022-02-14",
    projects: ["請求書自動発行", "ヘルプセンター多言語化"],
  },
];

const ROLE_FILTER_ITEMS: { label: string; value: MemberRole | null }[] = [
  { label: "すべてのロール", value: null },
  ...MEMBER_ROLES.map((role) => ({ label: role, value: role })),
];

const STATUS_BADGE_VARIANT: Record<
  MemberStatus,
  "secondary" | "outline" | "destructive"
> = {
  有効: "secondary",
  招待中: "outline",
  無効: "destructive",
};

const PAGE_SIZE = 3;

export default function ListDetailScreen({
  onBack,
  onNavigate,
}: {
  onBack: () => void;
  onNavigate: (key: ScreenKey) => void;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<MemberRole | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  // Sheet の開閉アニメーション制御用の state。閉じる操作(Escape・外側クリック・
  // 閉じるボタンなど)はまずこれを false にしてアニメーションを開始させるだけに
  // とどめ、selectedMember は onOpenChangeComplete でアニメーション完了後にのみ
  // null へリセットする。こうすることで、閉じるアニメーション中も
  // SheetContent 内のコンテンツ(氏名・メール等)を表示し続けられる。
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const filteredMembers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return TEAM_MEMBERS.filter((member) => {
      const matchesQuery =
        query.length === 0 ||
        member.name.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query);
      const matchesRole = roleFilter === null || member.role === roleFilter;
      return matchesQuery && matchesRole;
    });
  }, [searchQuery, roleFilter]);

  // 検索・絞り込みで件数が変わり現在のページが範囲外になった場合は、
  // 取りうる最大ページ数へクランプして描画時に補正する(副作用は使わない)。
  const totalPages = Math.max(1, Math.ceil(filteredMembers.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pagedMembers = filteredMembers.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  return (
    <AppShell
      activeNavKey="list"
      breadcrumbs={[{ label: "メンバー一覧" }]}
      onBack={onBack}
      onNavigate={onNavigate}
    >
      <Card>
        <CardHeader>
          <CardTitle>メンバー一覧</CardTitle>
          <CardDescription>
            チームに参加しているメンバーを検索・絞り込みできます
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <InputGroup className="sm:max-w-xs">
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput
                placeholder="名前またはメールで検索"
                aria-label="メンバーを検索"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </InputGroup>

            <Select
              items={ROLE_FILTER_ITEMS}
              value={roleFilter}
              onValueChange={(value) => setRoleFilter(value)}
            >
              <SelectTrigger aria-label="ロールで絞り込み" className="sm:w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {ROLE_FILTER_ITEMS.map((item) => (
                    <SelectItem key={item.value ?? "all"} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>氏名</TableHead>
                <TableHead>メール</TableHead>
                <TableHead>ロール</TableHead>
                <TableHead>ステータス</TableHead>
                <TableHead className="w-12">
                  <span className="sr-only">操作</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pagedMembers.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center text-muted-foreground"
                  >
                    該当するメンバーが見つかりません
                  </TableCell>
                </TableRow>
              ) : (
                pagedMembers.map((member) => (
                  <TableRow key={member.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar size="sm">
                          <AvatarFallback>{member.initial}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{member.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {member.email}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{member.role}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={STATUS_BADGE_VARIANT[member.status]}>
                        {member.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={<Button variant="ghost" size="icon" />}
                        >
                          <MoreHorizontalIcon />
                          <span className="sr-only">
                            {member.name}の操作メニュー
                          </span>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuGroup>
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedMember(member);
                                setIsSheetOpen(true);
                              }}
                            >
                              <EyeIcon />
                              詳細を表示
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <PencilIcon />
                              編集
                            </DropdownMenuItem>
                            <DropdownMenuItem variant="destructive">
                              <Trash2Icon />
                              削除
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  text="前へ"
                  onClick={(event) => {
                    event.preventDefault();
                    setCurrentPage(Math.max(1, safePage - 1));
                  }}
                />
              </PaginationItem>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <PaginationItem key={page}>
                    <PaginationLink
                      href="#"
                      isActive={page === safePage}
                      onClick={(event) => {
                        event.preventDefault();
                        setCurrentPage(page);
                      }}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ),
              )}
              <PaginationItem>
                <PaginationNext
                  href="#"
                  text="次へ"
                  onClick={(event) => {
                    event.preventDefault();
                    setCurrentPage(Math.min(totalPages, safePage + 1));
                  }}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </CardContent>
      </Card>

      <Sheet
        open={isSheetOpen}
        onOpenChange={(open) => setIsSheetOpen(open)}
        onOpenChangeComplete={(open) => {
          if (!open) {
            setSelectedMember(null);
          }
        }}
      >
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>メンバー詳細</SheetTitle>
            <SheetDescription>
              選択したメンバーのプロフィールと担当プロジェクトを確認できます。
            </SheetDescription>
          </SheetHeader>
          {selectedMember && (
            <div className="flex flex-col gap-6 px-4">
              <div className="flex items-center gap-3">
                <Avatar size="lg">
                  <AvatarFallback>{selectedMember.initial}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-0.5">
                  <span className="font-medium text-foreground">
                    {selectedMember.name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {selectedMember.email}
                  </span>
                </div>
              </div>

              <dl className="flex flex-col gap-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">ロール</dt>
                  <dd>
                    <Badge variant="outline">{selectedMember.role}</Badge>
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">参加日</dt>
                  <dd className="text-foreground">
                    {new Date(selectedMember.joinDate).toLocaleDateString(
                      "ja-JP",
                    )}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium text-foreground">
                  担当プロジェクト
                </span>
                {selectedMember.projects.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    担当中のプロジェクトはありません
                  </p>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {selectedMember.projects.map((project) => (
                      <li
                        key={project}
                        className="rounded-lg border px-3 py-2 text-sm text-foreground"
                      >
                        {project}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
          <SheetFooter>
            <SheetClose render={<Button variant="outline" />}>
              閉じる
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </AppShell>
  );
}
