import {
  CircleCheckBigIcon,
  ClockIcon,
  ImageIcon,
  Loader2Icon,
} from "lucide-react";
import * as React from "react";
import {
  AdvancedDataTable,
  type AdvancedDataTableAction,
} from "@/components/advanced-data-table";
import {
  DataTable,
  type DataTableColumn,
  type DataTableFilter,
} from "@/components/data-table";
import { FilterToolbar } from "@/components/filter-toolbar";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

const orders = [
  {
    id: "ORD-1042",
    customer: "田中 花子",
    status: "発送済み",
    amount: "¥12,800",
  },
  { id: "ORD-1043", customer: "佐藤 健太", status: "処理中", amount: "¥4,200" },
  {
    id: "ORD-1044",
    customer: "鈴木 美咲",
    status: "保留中",
    amount: "¥28,500",
  },
];

const orderStatusVariant: Record<string, "default" | "secondary" | "outline"> =
  {
    発送済み: "default",
    処理中: "secondary",
    保留中: "outline",
  };

type Order = (typeof orders)[number];

const ORDER_STATUS_FILTER_OPTIONS = [
  { label: "すべての状態", value: null },
  { label: "発送済み", value: "発送済み" },
  { label: "処理中", value: "処理中" },
  { label: "保留中", value: "保留中" },
];

const orderDataTableColumns: DataTableColumn<Order>[] = [
  {
    cell: (order) => <span className="font-medium">{order.id}</span>,
    hideInCard: true,
    id: "id",
    label: "注文番号",
    sortValue: (order) => order.id,
  },
  {
    cell: (order) => order.customer,
    id: "customer",
    label: "顧客名",
    sortValue: (order) => order.customer,
  },
  {
    cell: (order) => (
      <Badge variant={orderStatusVariant[order.status]}>{order.status}</Badge>
    ),
    id: "status",
    label: "状態",
    sortValue: (order) => order.status,
  },
  {
    align: "right",
    cell: (order) => order.amount,
    id: "amount",
    label: "金額",
    sortValue: (order) => Number(order.amount.replace(/[^0-9]/g, "")),
  },
];

const orderDataTableFilters: DataTableFilter<Order>[] = [
  {
    id: "status",
    label: "状態",
    matches: (order, value) => order.status === value,
    options: ORDER_STATUS_FILTER_OPTIONS,
  },
];

const teamMembers = [
  { name: "田中 花子", initials: "TH" },
  { name: "佐藤 健太", initials: "SK" },
  { name: "鈴木 美咲", initials: "SM" },
  { name: "山本 大輔", initials: "YD" },
];

const progressMetrics = [
  { label: "ストレージ使用量", value: 68 },
  { label: "月間タスク進捗", value: 42 },
];

const deploymentSteps = [
  {
    icon: CircleCheckBigIcon,
    title: "ビルドの完了",
    description: "依存関係の解決とバンドル生成が完了しました。",
    status: "完了",
  },
  {
    icon: Loader2Icon,
    title: "テストの実行",
    description: "ユニットテストとE2Eテストを実行しています。",
    status: "実行中",
  },
  {
    icon: ClockIcon,
    title: "本番環境への反映",
    description: "承認後に自動でデプロイされます。",
    status: "待機中",
  },
];

export default function DataDisplaySection() {
  const [advancedOrders, setAdvancedOrders] = React.useState<Order[]>(orders);
  const [toolbarQuery, setToolbarQuery] = React.useState("");
  const [toolbarStatus, setToolbarStatus] = React.useState<string | null>(null);
  const filteredToolbarOrders = orders.filter((order) => {
    const matchesQuery = [order.id, order.customer]
      .join(" ")
      .toLocaleLowerCase()
      .includes(toolbarQuery.toLocaleLowerCase());
    const matchesStatus =
      toolbarStatus === null || order.status === toolbarStatus;

    return matchesQuery && matchesStatus;
  });
  const advancedOrderActions: AdvancedDataTableAction<Order>[] = [
    {
      icon: CircleCheckBigIcon,
      id: "mark-shipped",
      label: "発送済みにする",
      onSelect: (selectedOrders) => {
        const selectedOrderIds = new Set(
          selectedOrders.map((order) => order.id),
        );
        setAdvancedOrders((current) =>
          current.map((order) =>
            selectedOrderIds.has(order.id)
              ? { ...order, status: "発送済み" }
              : order,
          ),
        );
      },
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Table</CardTitle>
          <CardDescription>
            直近の注文を一覧表示し、状態をバッジで示す。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableCaption>直近3件の注文履歴です。</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>注文番号</TableHead>
                <TableHead>顧客名</TableHead>
                <TableHead>ステータス</TableHead>
                <TableHead className="text-right">金額</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>
                    <Badge variant={orderStatusVariant[order.status]}>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{order.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>FilterToolbar</CardTitle>
          <CardDescription>
            一覧やカード表示の検索・絞り込みを、DataTable から独立して使える。
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <FilterToolbar
            filters={[
              {
                id: "status",
                label: "状態",
                onValueChange: setToolbarStatus,
                options: ORDER_STATUS_FILTER_OPTIONS,
                value: toolbarStatus,
              },
            ]}
            search={{
              label: "注文番号・顧客名で検索",
              onValueChange: setToolbarQuery,
              placeholder: "注文番号・顧客名で検索",
              value: toolbarQuery,
            }}
          />
          <p className="text-sm text-muted-foreground">
            {filteredToolbarOrders.length}件の注文が条件に一致しています。
          </p>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>DataTable&lt;T&gt;</CardTitle>
          <CardDescription>
            データ型、列、検索条件、詳細表示を渡して、一覧操作をまとめて提供する。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            columns={orderDataTableColumns}
            detail={{
              content: (order) => (
                <dl className="flex flex-col gap-3 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted-foreground">顧客名</dt>
                    <dd>{order.customer}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted-foreground">金額</dt>
                    <dd>{order.amount}</dd>
                  </div>
                </dl>
              ),
              description: "選択した注文の基本情報を確認します。",
              title: (order) => order.id,
            }}
            filters={orderDataTableFilters}
            getRowId={(order) => order.id}
            getRowLabel={(order) => order.id}
            initialPageSize={3}
            pageSizeOptions={[3]}
            rows={orders}
            search={{
              matches: (order, query) =>
                [order.id, order.customer]
                  .join(" ")
                  .toLowerCase()
                  .includes(query),
              placeholder: "注文番号・顧客名で検索",
            }}
          />
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>AdvancedDataTable&lt;T&gt;</CardTitle>
          <CardDescription>
            行クリック・Shift
            キー・ドラッグ・右クリックで選択し、コマンドバーまたは ContextMenu
            から一括操作を実行する。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdvancedDataTable
            actions={advancedOrderActions}
            columns={orderDataTableColumns}
            filters={orderDataTableFilters}
            getRowId={(order) => order.id}
            getRowLabel={(order) => order.id}
            initialPageSize={3}
            pageSizeOptions={[3]}
            rows={advancedOrders}
            search={{
              matches: (order, query) =>
                [order.id, order.customer]
                  .join(" ")
                  .toLowerCase()
                  .includes(query),
              placeholder: "注文番号・顧客名で検索",
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Avatar</CardTitle>
          <CardDescription>
            チームメンバーをイニシャルのフォールバックで表示する。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-3">
            {teamMembers.map((member) => (
              <li key={member.name} className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{member.initials}</AvatarFallback>
                </Avatar>
                <span className="text-sm">{member.name}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Separator</CardTitle>
          <CardDescription>
            横方向・縦方向の区切り線でコンテンツを整理する。
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium">配送先住所</span>
            <span className="text-sm text-muted-foreground">
              東京都千代田区丸の内1-1-1
            </span>
          </div>
          <Separator />
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium">請求先住所</span>
            <span className="text-sm text-muted-foreground">
              配送先住所と同じ
            </span>
          </div>
          <Separator />
          <div className="flex h-5 items-center gap-3 text-sm text-muted-foreground">
            <span>ホーム</span>
            <Separator orientation="vertical" />
            <span>設定</span>
            <Separator orientation="vertical" />
            <span>プロフィール</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AspectRatio</CardTitle>
          <CardDescription>
            画像やメディアの縦横比を一定に保つ。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AspectRatio
            ratio={16 / 9}
            className="flex items-center justify-center gap-2 rounded-lg border bg-muted/50 text-muted-foreground"
          >
            <ImageIcon className="size-5" />
            <span className="text-sm">16:9 のプレースホルダー</span>
          </AspectRatio>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Progress</CardTitle>
          <CardDescription>
            現在の使用状況や進捗率を数値付きで示す。
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          {progressMetrics.map((metric) => (
            <Progress key={metric.label} value={metric.value}>
              <ProgressLabel>{metric.label}</ProgressLabel>
              <ProgressValue />
            </Progress>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Skeleton</CardTitle>
          <CardDescription>
            データ取得中のローディングプレースホルダー。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Item</CardTitle>
          <CardDescription>
            デプロイの進行状況をリスト形式で表示する。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ItemGroup>
            {deploymentSteps.map((step, index) => (
              <React.Fragment key={step.title}>
                <Item>
                  <ItemMedia variant="icon">
                    <step.icon
                      className={cn(
                        "size-4",
                        step.status === "実行中" && "animate-spin",
                      )}
                    />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>{step.title}</ItemTitle>
                    <ItemDescription>{step.description}</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Badge variant="secondary">{step.status}</Badge>
                  </ItemActions>
                </Item>
                {index < deploymentSteps.length - 1 && <ItemSeparator />}
              </React.Fragment>
            ))}
          </ItemGroup>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>スタータープラン</CardTitle>
          <CardDescription>
            個人利用や小規模チーム向けの基本プラン。
          </CardDescription>
          <CardAction>
            <Badge>人気</Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-semibold">¥980</span>
            <span className="text-sm text-muted-foreground">/ 月</span>
          </div>
          <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
            <li>プロジェクト数:5件まで</li>
            <li>ストレージ:10GB</li>
            <li>メールサポート</li>
          </ul>
        </CardContent>
        <CardFooter>
          <Button className="w-full">このプランを選択</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
