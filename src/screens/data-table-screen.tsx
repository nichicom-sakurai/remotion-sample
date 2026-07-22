import { useState } from "react";
import {
  DataTable,
  type DataTableColumn,
  type DataTableFilter,
  type DataTableState,
} from "@/components/data-table";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { AppShell } from "./app-shell";
import type { ScreenProps } from "./registry";

type PresentationState = "empty" | "error" | "loading" | "ready";
type WorkArea = "コンテンツ" | "品質" | "設計" | "開発";
type WorkStatus = "レビュー待ち" | "進行中" | "準備中" | "完了";

interface ReleaseWorkItem {
  area: WorkArea;
  assignee: string;
  dueDate: string;
  id: string;
  nextStep: string;
  priority: number;
  status: WorkStatus;
  summary: string;
  title: string;
}

const RELEASE_WORK_ITEMS: ReleaseWorkItem[] = [
  {
    area: "設計",
    assignee: "佐藤",
    dueDate: "7月22日",
    id: "release-001",
    nextStep: "レビューコメントを反映する",
    priority: 1,
    status: "レビュー待ち",
    summary: "導線の見直しとアクセシビリティ要件を整理しています。",
    title: "申込導線の最終確認",
  },
  {
    area: "開発",
    assignee: "田中",
    dueDate: "7月23日",
    id: "release-002",
    nextStep: "preview 環境でフォーム送信を確認する",
    priority: 1,
    status: "進行中",
    summary: "フォームの入力補助とエラー表示を実装しています。",
    title: "問い合わせフォームの入力改善",
  },
  {
    area: "コンテンツ",
    assignee: "高橋",
    dueDate: "7月24日",
    id: "release-003",
    nextStep: "見出しと導入文を確定する",
    priority: 2,
    status: "レビュー待ち",
    summary: "資料請求ページのコピーを更新しています。",
    title: "資料請求ページのコピー調整",
  },
  {
    area: "品質",
    assignee: "山本",
    dueDate: "7月24日",
    id: "release-004",
    nextStep: "スマートフォン幅で確認する",
    priority: 2,
    status: "進行中",
    summary: "主要ブラウザで画面とキーボード操作を確認しています。",
    title: "モバイル操作の回帰確認",
  },
  {
    area: "開発",
    assignee: "田中",
    dueDate: "7月25日",
    id: "release-005",
    nextStep: "計測イベントの命名をレビューする",
    priority: 3,
    status: "準備中",
    summary: "コンバージョン計測で使うイベントを定義しています。",
    title: "計測イベントの整理",
  },
  {
    area: "コンテンツ",
    assignee: "高橋",
    dueDate: "7月25日",
    id: "release-006",
    nextStep: "公開用画像を差し替える",
    priority: 3,
    status: "準備中",
    summary: "導入事例のアイキャッチとサムネイルを選定しています。",
    title: "導入事例の公開準備",
  },
  {
    area: "品質",
    assignee: "山本",
    dueDate: "7月26日",
    id: "release-007",
    nextStep: "検出した課題を優先度順に共有する",
    priority: 2,
    status: "進行中",
    summary: "読み上げ順とフォーカス状態を確認しています。",
    title: "支援技術での操作確認",
  },
  {
    area: "設計",
    assignee: "佐藤",
    dueDate: "7月26日",
    id: "release-008",
    nextStep: "レビュー済みの設計を共有する",
    priority: 3,
    status: "完了",
    summary: "問い合わせ後の案内画面を設計済みです。",
    title: "完了画面の情報設計",
  },
  {
    area: "開発",
    assignee: "田中",
    dueDate: "7月28日",
    id: "release-009",
    nextStep: "結果をチームへ共有する",
    priority: 2,
    status: "準備中",
    summary: "表示速度の基準と計測方法を確認しています。",
    title: "ページ速度の基準確認",
  },
  {
    area: "品質",
    assignee: "山本",
    dueDate: "7月29日",
    id: "release-010",
    nextStep: "公開前チェックリストを実行する",
    priority: 1,
    status: "準備中",
    summary: "公開作業に必要な確認項目をまとめています。",
    title: "リリース判定の準備",
  },
  {
    area: "コンテンツ",
    assignee: "高橋",
    dueDate: "7月30日",
    id: "release-011",
    nextStep: "承認済みの文面へ置き換える",
    priority: 3,
    status: "完了",
    summary: "よくある質問の更新候補を確認済みです。",
    title: "FAQ の更新候補整理",
  },
  {
    area: "設計",
    assignee: "佐藤",
    dueDate: "7月31日",
    id: "release-012",
    nextStep: "結果を次の改善計画へ反映する",
    priority: 4,
    status: "準備中",
    summary: "今月の問い合わせ傾向を振り返る準備をしています。",
    title: "問い合わせ傾向のレビュー",
  },
];

const STATUS_BADGE_VARIANT: Record<
  WorkStatus,
  "default" | "destructive" | "outline" | "secondary"
> = {
  レビュー待ち: "outline",
  進行中: "default",
  準備中: "secondary",
  完了: "secondary",
};

const RELEASE_WORK_COLUMNS: DataTableColumn<ReleaseWorkItem>[] = [
  {
    cell: (item) => <span className="font-medium">{item.title}</span>,
    hideInCard: true,
    id: "title",
    label: "作業項目",
    sortValue: (item) => item.title,
  },
  {
    cell: (item) => item.area,
    id: "area",
    label: "領域",
    sortValue: (item) => item.area,
  },
  {
    cell: (item) => item.assignee,
    id: "assignee",
    label: "担当",
    sortValue: (item) => item.assignee,
  },
  {
    cell: (item) => (
      <Badge variant={STATUS_BADGE_VARIANT[item.status]}>{item.status}</Badge>
    ),
    id: "status",
    label: "状態",
    sortValue: (item) => item.status,
  },
  {
    align: "right",
    cell: (item) => item.dueDate,
    id: "due-date",
    label: "期限",
    sortValue: (item) => Number(item.dueDate.replace(/[^0-9]/g, "")),
  },
];

const RELEASE_WORK_FILTERS: DataTableFilter<ReleaseWorkItem>[] = [
  {
    id: "status",
    label: "状態",
    matches: (item, value) => item.status === value,
    options: [
      { label: "すべての状態", value: null },
      { label: "準備中", value: "準備中" },
      { label: "進行中", value: "進行中" },
      { label: "レビュー待ち", value: "レビュー待ち" },
      { label: "完了", value: "完了" },
    ],
  },
  {
    id: "area",
    label: "領域",
    matches: (item, value) => item.area === value,
    options: [
      { label: "すべての領域", value: null },
      { label: "設計", value: "設計" },
      { label: "開発", value: "開発" },
      { label: "コンテンツ", value: "コンテンツ" },
      { label: "品質", value: "品質" },
    ],
  },
];

const PRESENTATION_STATES: {
  label: string;
  value: PresentationState;
}[] = [
  { label: "通常", value: "ready" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" },
];

function getTableState(state: PresentationState): DataTableState {
  if (state === "loading") {
    return { status: "loading" };
  }

  if (state === "error") {
    return {
      description: "ネットワーク接続を確認してから、もう一度読み込みます。",
      status: "error",
      title: "進行状況を読み込めませんでした",
    };
  }

  return { status: "ready" };
}

export default function DataTableScreen({ onBack, onNavigate }: ScreenProps) {
  const [presentationState, setPresentationState] =
    useState<PresentationState>("ready");
  const rows = presentationState === "empty" ? [] : RELEASE_WORK_ITEMS;

  return (
    <AppShell
      activeNavKey="data-table"
      breadcrumbs={[{ label: "汎用データテーブル" }]}
      onBack={onBack}
      onNavigate={onNavigate}
    >
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>リリース進行</CardTitle>
            <CardDescription>
              現場で必要になる検索・選択・詳細確認を、型安全な
              DataTable&lt;T&gt; にまとめた画面パターンです。
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">表示状態</span>
              <ToggleGroup
                onValueChange={(value) => {
                  const nextState = value[0];
                  if (
                    nextState === "ready" ||
                    nextState === "loading" ||
                    nextState === "empty" ||
                    nextState === "error"
                  ) {
                    setPresentationState(nextState);
                  }
                }}
                size="sm"
                value={[presentationState]}
                variant="outline"
              >
                {PRESENTATION_STATES.map((state) => (
                  <ToggleGroupItem key={state.value} value={state.value}>
                    {state.label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <DataTable
              columns={RELEASE_WORK_COLUMNS}
              detail={{
                content: (item) => (
                  <div className="flex flex-col gap-5">
                    <Badge variant={STATUS_BADGE_VARIANT[item.status]}>
                      {item.status}
                    </Badge>
                    <p className="text-sm text-muted-foreground">
                      {item.summary}
                    </p>
                    <dl className="flex flex-col gap-3 text-sm">
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted-foreground">担当</dt>
                        <dd>{item.assignee}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted-foreground">次の対応</dt>
                        <dd className="text-right">{item.nextStep}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted-foreground">優先度</dt>
                        <dd>P{item.priority}</dd>
                      </div>
                    </dl>
                  </div>
                ),
                description: (item) => `${item.area} / 期限 ${item.dueDate}`,
                title: (item) => item.title,
              }}
              emptyDescription="別の状態や領域を選択して、進行中の作業を探してください。"
              filters={RELEASE_WORK_FILTERS}
              getRowId={(item) => item.id}
              getRowLabel={(item) => item.title}
              initialPageSize={5}
              pageSizeOptions={[5, 10, 20]}
              rows={rows}
              search={{
                matches: (item, query) =>
                  [item.title, item.assignee, item.summary]
                    .join(" ")
                    .toLocaleLowerCase()
                    .includes(query),
                placeholder: "作業項目・担当者で検索",
              }}
              state={getTableState(presentationState)}
            />
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
