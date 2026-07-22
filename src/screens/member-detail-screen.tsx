import {
  Building2Icon,
  MailIcon,
  PhoneIcon,
  RocketIcon,
  ShieldCheckIcon,
  ShieldIcon,
  TrendingDownIcon,
  TrendingUpIcon,
  UserPlusIcon,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { MemberRole } from "@/lib/member";
import { AppShell } from "./app-shell";
import type { ScreenKey } from "./registry";

// "YYYY-MM-DD" のみを new Date() に渡すと UTC 深夜として解釈され、
// UTCより遅れたタイムゾーンでは表示日が1日ずれるため、時刻を明示してローカル時刻として解釈させる。
function formatJapaneseDate(dateOnly: string): string {
  return new Date(`${dateOnly}T00:00:00`).toLocaleDateString("ja-JP");
}

type ProfileStatus = "在籍中" | "休職中";

interface MemberProfile {
  name: string;
  initial: string;
  role: MemberRole;
  status: ProfileStatus;
  email: string;
  phone: string;
  department: string;
  location: string;
  joinDate: string;
}

const PROFILE: MemberProfile = {
  name: "小林 誠",
  initial: "小",
  role: "管理者",
  status: "在籍中",
  email: "kobayashi.makoto@example.com",
  phone: "090-1234-5678",
  department: "プロダクト開発部",
  location: "東京本社",
  joinDate: "2019-04-01",
};

const PROFILE_STATUS_BADGE_VARIANT: Record<
  ProfileStatus,
  "secondary" | "outline"
> = {
  在籍中: "secondary",
  休職中: "outline",
};

interface KpiTile {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
}

const KPI_TILES: KpiTile[] = [
  { label: "担当案件数", value: "12件", change: "+2件", trend: "up" },
  { label: "完了タスク数", value: "184件", change: "+18件", trend: "up" },
  { label: "月間稼働時間", value: "162h", change: "-6h", trend: "down" },
  { label: "評価スコア", value: "4.6 / 5.0", change: "+0.2", trend: "up" },
];

type ProjectStatus = "進行中" | "完了";

interface AssignedProject {
  name: string;
  roleInProject: string;
  period: string;
  status: ProjectStatus;
}

const ASSIGNED_PROJECTS: AssignedProject[] = [
  {
    name: "社内ポータルリニューアル",
    roleInProject: "テックリード",
    period: "2025-04〜継続中",
    status: "進行中",
  },
  {
    name: "モバイルアプリ開発",
    roleInProject: "アーキテクト",
    period: "2025-06〜継続中",
    status: "進行中",
  },
  {
    name: "採用サイト刷新",
    roleInProject: "レビュー担当",
    period: "2024-11〜2025-03",
    status: "完了",
  },
  {
    name: "ヘルプセンター多言語化",
    roleInProject: "アドバイザー",
    period: "2023-09〜2024-02",
    status: "完了",
  },
];

const PROJECT_STATUS_BADGE_VARIANT: Record<
  ProjectStatus,
  "default" | "outline"
> = {
  進行中: "default",
  完了: "outline",
};

interface AuditLogEntry {
  action: string;
  target: string;
  timestamp: string;
}

const AUDIT_LOG: AuditLogEntry[] = [
  {
    action: "ログイン",
    target: "東京本社オフィス",
    timestamp: "2026-07-06 09:02",
  },
  {
    action: "権限変更を承認",
    target: "鈴木 一郎",
    timestamp: "2026-07-04 15:40",
  },
  {
    action: "請求書をダウンロード",
    target: "2026年6月分",
    timestamp: "2026-07-02 11:15",
  },
  {
    action: "ログイン",
    target: "リモート(VPN)",
    timestamp: "2026-06-29 08:47",
  },
];

interface Permission {
  label: string;
  granted: boolean;
}

const PERMISSIONS: Permission[] = [
  { label: "管理者コンソールへのアクセス", granted: true },
  { label: "メンバーの招待・削除", granted: true },
  { label: "請求情報の閲覧", granted: true },
  { label: "課金プランの変更", granted: false },
];

interface NoteEntry {
  author: string;
  date: string;
  text: string;
}

const NOTES: NoteEntry[] = [
  {
    author: "佐藤 花子",
    date: "2026-06-20",
    text: "モバイルアプリ開発の技術選定を一任。週次で進捗を確認予定。",
  },
  {
    author: "田中 太郎",
    date: "2025-04-02",
    text: "テックリードへ昇進。評価面談は良好な結果。",
  },
];

interface TimelineEntry {
  date: string;
  description: string;
  icon: typeof UserPlusIcon;
}

const TIMELINE: TimelineEntry[] = [
  {
    date: "2026-06-01",
    description: "「モバイルアプリ開発」にアーキテクトとして参加",
    icon: RocketIcon,
  },
  {
    date: "2025-04-01",
    description: "テックリードに昇進",
    icon: TrendingUpIcon,
  },
  {
    date: "2023-10-01",
    description: "プロダクト開発部に異動",
    icon: Building2Icon,
  },
  {
    date: "2019-04-01",
    description: "入社",
    icon: UserPlusIcon,
  },
];

export default function MemberDetailScreen({
  onBack,
  onNavigate,
}: {
  onBack: () => void;
  onNavigate: (key: ScreenKey) => void;
}) {
  return (
    <AppShell
      activeNavKey="member-detail"
      breadcrumbs={[{ label: "メンバー詳細(拡張)" }]}
      onBack={onBack}
      onNavigate={onNavigate}
    >
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <div className="flex flex-col gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar size="lg">
                    <AvatarFallback>{PROFILE.initial}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-0.5">
                    <CardTitle>{PROFILE.name}</CardTitle>
                    <CardDescription>{PROFILE.department}</CardDescription>
                  </div>
                </div>
                <CardAction className="flex flex-col items-end gap-1.5">
                  <Badge variant="outline">{PROFILE.role}</Badge>
                  <Badge variant={PROFILE_STATUS_BADGE_VARIANT[PROFILE.status]}>
                    {PROFILE.status}
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardContent>
                <Separator className="mb-4" />
                <dl className="flex flex-col gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <MailIcon className="size-4 shrink-0 text-muted-foreground" />
                    <dt className="sr-only">メールアドレス</dt>
                    <dd className="text-foreground">{PROFILE.email}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <PhoneIcon className="size-4 shrink-0 text-muted-foreground" />
                    <dt className="sr-only">電話番号</dt>
                    <dd className="text-foreground">{PROFILE.phone}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2Icon className="size-4 shrink-0 text-muted-foreground" />
                    <dt className="sr-only">所属・入社日</dt>
                    <dd className="text-foreground">
                      {PROFILE.location} ・ 入社日{" "}
                      {formatJapaneseDate(PROFILE.joinDate)}
                    </dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>担当プロジェクト</CardTitle>
                <CardDescription>
                  現在および過去の参加プロジェクト
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="whitespace-normal">
                        プロジェクト名
                      </TableHead>
                      <TableHead>役割</TableHead>
                      <TableHead className="whitespace-normal">期間</TableHead>
                      <TableHead>ステータス</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ASSIGNED_PROJECTS.map((project) => (
                      <TableRow key={project.name}>
                        <TableCell className="whitespace-normal font-medium">
                          {project.name}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {project.roleInProject}
                        </TableCell>
                        <TableCell className="whitespace-normal text-muted-foreground">
                          {project.period}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              PROJECT_STATUS_BADGE_VARIANT[project.status]
                            }
                          >
                            {project.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              {KPI_TILES.map((tile) => (
                <Card key={tile.label}>
                  <CardHeader>
                    <CardDescription>{tile.label}</CardDescription>
                    <CardTitle className="text-2xl font-semibold tabular-nums">
                      {tile.value}
                    </CardTitle>
                    <CardAction>
                      <Badge variant="secondary">
                        {tile.trend === "up" ? (
                          <TrendingUpIcon data-icon="inline-start" />
                        ) : (
                          <TrendingDownIcon data-icon="inline-start" />
                        )}
                        {tile.change}
                      </Badge>
                    </CardAction>
                  </CardHeader>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>詳細情報</CardTitle>
                <CardDescription>
                  操作ログ・権限・メモをタブで切り替えて確認できます
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="activity">
                  <TabsList className="w-full">
                    <TabsTrigger value="activity" className="flex-1">
                      活動ログ
                    </TabsTrigger>
                    <TabsTrigger value="permissions" className="flex-1">
                      権限
                    </TabsTrigger>
                    <TabsTrigger value="notes" className="flex-1">
                      メモ
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="activity">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>操作</TableHead>
                          <TableHead>対象</TableHead>
                          <TableHead className="text-right">日時</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {AUDIT_LOG.map((entry) => (
                          <TableRow key={`${entry.action}-${entry.timestamp}`}>
                            <TableCell className="font-medium">
                              {entry.action}
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {entry.target}
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground">
                              {entry.timestamp}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TabsContent>

                  <TabsContent value="permissions">
                    <ItemGroup>
                      {PERMISSIONS.map((permission) => (
                        <Item key={permission.label} variant="outline">
                          <ItemMedia variant="icon">
                            {permission.granted ? (
                              <ShieldCheckIcon className="text-foreground" />
                            ) : (
                              <ShieldIcon className="text-muted-foreground" />
                            )}
                          </ItemMedia>
                          <ItemContent>
                            <ItemTitle>{permission.label}</ItemTitle>
                          </ItemContent>
                          <Badge
                            variant={
                              permission.granted ? "secondary" : "outline"
                            }
                          >
                            {permission.granted ? "許可" : "制限"}
                          </Badge>
                        </Item>
                      ))}
                    </ItemGroup>
                  </TabsContent>

                  <TabsContent value="notes">
                    <div className="flex flex-col gap-3">
                      {NOTES.map((note) => (
                        <div
                          key={`${note.author}-${note.date}`}
                          className="rounded-lg border px-3 py-2 text-sm"
                        >
                          <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                            <span>{note.author}</span>
                            <span>{formatJapaneseDate(note.date)}</span>
                          </div>
                          <p className="text-foreground">{note.text}</p>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>活動履歴</CardTitle>
            <CardDescription>入社からの主な出来事の時系列</CardDescription>
          </CardHeader>
          <CardContent>
            <ItemGroup>
              {TIMELINE.map((entry) => (
                <Item key={`${entry.date}-${entry.description}`}>
                  <ItemMedia variant="icon">
                    <entry.icon />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>{entry.description}</ItemTitle>
                    <ItemDescription>
                      {formatJapaneseDate(entry.date)}
                    </ItemDescription>
                  </ItemContent>
                </Item>
              ))}
            </ItemGroup>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
