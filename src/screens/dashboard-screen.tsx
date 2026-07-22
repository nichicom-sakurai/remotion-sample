import { TrendingDownIcon, TrendingUpIcon } from "lucide-react";
import { useRef } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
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
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useChartRepaint } from "@/hooks/use-chart-repaint";
import { AppShell } from "./app-shell";
import type { ScreenKey } from "./registry";

interface StatCard {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
}

const STATS: StatCard[] = [
  { label: "新規登録ユーザー", value: "1,248", change: "+12.5%", trend: "up" },
  { label: "月間売上", value: "¥4,820,000", change: "+8.2%", trend: "up" },
  {
    label: "アクティブセッション",
    value: "3,096",
    change: "+3.1%",
    trend: "up",
  },
  { label: "解約率", value: "2.4%", change: "-0.6pt", trend: "down" },
];

const MONTHLY_ACTIVITY = [
  { month: "1月", signups: 320, churn: 48 },
  { month: "2月", signups: 288, churn: 52 },
  { month: "3月", signups: 410, churn: 39 },
  { month: "4月", signups: 365, churn: 44 },
  { month: "5月", signups: 498, churn: 36 },
  { month: "6月", signups: 456, churn: 41 },
];

const chartConfig = {
  signups: {
    label: "新規登録数",
    color: "var(--chart-2)",
  },
  churn: {
    label: "解約数",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig;

interface RecentActivity {
  user: string;
  action: string;
  timestamp: string;
}

const RECENT_ACTIVITIES: RecentActivity[] = [
  { user: "田中 花子", action: "新規登録", timestamp: "2026-07-05 09:12" },
  {
    user: "佐藤 健太",
    action: "プランをアップグレード",
    timestamp: "2026-07-04 18:45",
  },
  {
    user: "鈴木 美咲",
    action: "請求書をダウンロード",
    timestamp: "2026-07-04 14:20",
  },
  {
    user: "山本 大輔",
    action: "パスワードを変更",
    timestamp: "2026-07-03 11:05",
  },
  {
    user: "高橋 陽子",
    action: "メンバーを招待",
    timestamp: "2026-07-02 16:38",
  },
];

export default function DashboardScreen({
  onBack,
  onNavigate,
}: {
  onBack: () => void;
  onNavigate: (key: ScreenKey) => void;
}) {
  const chartContainerRef = useRef<HTMLDivElement>(null);

  // Recharts の初回ペイント欠落対策(詳細は useChartRepaint 参照)。
  useChartRepaint(chartContainerRef);

  return (
    <AppShell
      activeNavKey="dashboard"
      breadcrumbs={[{ label: "ダッシュボード" }]}
      onBack={onBack}
      onNavigate={onNavigate}
    >
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {STATS.map((stat) => (
            <Card key={stat.label}>
              <CardHeader>
                <CardDescription>{stat.label}</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums">
                  {stat.value}
                </CardTitle>
                <CardAction>
                  <Badge variant="secondary">
                    {stat.trend === "up" ? (
                      <TrendingUpIcon data-icon="inline-start" />
                    ) : (
                      <TrendingDownIcon data-icon="inline-start" />
                    )}
                    {stat.change}
                  </Badge>
                </CardAction>
              </CardHeader>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>月次推移</CardTitle>
            <CardDescription>
              直近6か月の新規登録数と解約数の推移
            </CardDescription>
          </CardHeader>
          <CardContent ref={chartContainerRef}>
            <ChartContainer config={chartConfig}>
              <BarChart data={MONTHLY_ACTIVITY}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="signups" fill="var(--color-signups)" radius={4} />
                <Bar dataKey="churn" fill="var(--color-churn)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>最近のアクティビティ</CardTitle>
            <CardDescription>直近のユーザー操作履歴</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableCaption>直近5件の操作履歴です。</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>ユーザー名</TableHead>
                  <TableHead>操作</TableHead>
                  <TableHead className="text-right">日時</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {RECENT_ACTIVITIES.map((activity) => (
                  <TableRow key={`${activity.user}-${activity.timestamp}`}>
                    <TableCell className="font-medium">
                      {activity.user}
                    </TableCell>
                    <TableCell>{activity.action}</TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {activity.timestamp}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
