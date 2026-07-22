import { CircleCheckBigIcon, PencilIcon } from "lucide-react";
import { useState } from "react";
import {
  AdvancedDataTable,
  type AdvancedDataTableAction,
} from "@/components/advanced-data-table";
import type { DataTableColumn, DataTableFilter } from "@/components/data-table";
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
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AppShell } from "./app-shell";
import type { ScreenProps } from "./registry";

const WORK_STATUS_OPTIONS = [
  { label: "未着手", value: "未着手" },
  { label: "進行中", value: "進行中" },
  { label: "確認待ち", value: "確認待ち" },
  { label: "完了", value: "完了" },
] as const;

type WorkStatus = (typeof WORK_STATUS_OPTIONS)[number]["value"];
type WorkArea = "設計" | "開発" | "品質" | "コンテンツ";

interface ReviewWorkItem {
  area: WorkArea;
  assignee: string;
  dueDate: string;
  id: string;
  note: string;
  status: WorkStatus;
  title: string;
}

const INITIAL_REVIEW_WORK_ITEMS: ReviewWorkItem[] = [
  {
    area: "設計",
    assignee: "佐藤",
    dueDate: "7月22日",
    id: "review-001",
    note: "申込導線とエラー時の画面遷移を確認します。",
    status: "確認待ち",
    title: "申込導線の最終確認",
  },
  {
    area: "開発",
    assignee: "田中",
    dueDate: "7月23日",
    id: "review-002",
    note: "フォーム送信後の計測イベントを実装中です。",
    status: "進行中",
    title: "問い合わせフォームの入力改善",
  },
  {
    area: "コンテンツ",
    assignee: "高橋",
    dueDate: "7月24日",
    id: "review-003",
    note: "資料請求ページの見出しをレビューへ回します。",
    status: "確認待ち",
    title: "資料請求ページのコピー調整",
  },
  {
    area: "品質",
    assignee: "山本",
    dueDate: "7月24日",
    id: "review-004",
    note: "スマートフォン幅の操作性を確認します。",
    status: "未着手",
    title: "モバイル操作の回帰確認",
  },
  {
    area: "開発",
    assignee: "田中",
    dueDate: "7月25日",
    id: "review-005",
    note: "命名ルールを整理してチームへ共有します。",
    status: "未着手",
    title: "計測イベントの整理",
  },
  {
    area: "コンテンツ",
    assignee: "高橋",
    dueDate: "7月25日",
    id: "review-006",
    note: "公開用の画像候補を最終確認します。",
    status: "進行中",
    title: "導入事例の公開準備",
  },
  {
    area: "品質",
    assignee: "山本",
    dueDate: "7月26日",
    id: "review-007",
    note: "スクリーンリーダーの読み上げ順を確認します。",
    status: "完了",
    title: "支援技術での操作確認",
  },
  {
    area: "設計",
    assignee: "佐藤",
    dueDate: "7月26日",
    id: "review-008",
    note: "レビュー済みの情報設計を共有します。",
    status: "完了",
    title: "完了画面の情報設計",
  },
];

const WORK_STATUS_BADGE_VARIANT: Record<
  WorkStatus,
  "default" | "outline" | "secondary"
> = {
  未着手: "secondary",
  進行中: "default",
  確認待ち: "outline",
  完了: "secondary",
};

const REVIEW_WORK_COLUMNS: DataTableColumn<ReviewWorkItem>[] = [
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
      <Badge variant={WORK_STATUS_BADGE_VARIANT[item.status]}>
        {item.status}
      </Badge>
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

const REVIEW_WORK_FILTERS: DataTableFilter<ReviewWorkItem>[] = [
  {
    id: "status",
    label: "状態",
    matches: (item, value) => item.status === value,
    options: [{ label: "すべての状態", value: null }, ...WORK_STATUS_OPTIONS],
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

function isWorkStatus(value: string | null): value is WorkStatus {
  return WORK_STATUS_OPTIONS.some((option) => option.value === value);
}

export default function AdvancedDataTableScreen({
  onBack,
  onNavigate,
}: ScreenProps) {
  const [items, setItems] = useState(INITIAL_REVIEW_WORK_ITEMS);
  const [dialogItems, setDialogItems] = useState<readonly ReviewWorkItem[]>([]);
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);
  const [nextStatus, setNextStatus] = useState<WorkStatus>("進行中");

  function openStatusDialog(selectedItems: readonly ReviewWorkItem[]) {
    setDialogItems(selectedItems);
    setNextStatus(selectedItems[0]?.status ?? "進行中");
    setIsStatusDialogOpen(true);
  }

  function updateStatus() {
    const selectedItemIds = new Set(dialogItems.map((item) => item.id));
    setItems((current) =>
      current.map((item) =>
        selectedItemIds.has(item.id) ? { ...item, status: nextStatus } : item,
      ),
    );
    setIsStatusDialogOpen(false);
  }

  function markAsComplete(selectedItems: readonly ReviewWorkItem[]) {
    const selectedItemIds = new Set(selectedItems.map((item) => item.id));
    setItems((current) =>
      current.map((item) =>
        selectedItemIds.has(item.id) ? { ...item, status: "完了" } : item,
      ),
    );
  }

  const actions: AdvancedDataTableAction<ReviewWorkItem>[] = [
    {
      icon: PencilIcon,
      id: "change-status",
      label: "ステータスを変更",
      onSelect: openStatusDialog,
    },
    {
      icon: CircleCheckBigIcon,
      id: "mark-complete",
      label: "完了にする",
      onSelect: markAsComplete,
    },
  ];

  return (
    <AppShell
      activeNavKey="advanced-data-table"
      breadcrumbs={[{ label: "選択・一括操作" }]}
      onBack={onBack}
      onNavigate={onNavigate}
    >
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>レビュー作業</CardTitle>
            <CardDescription>
              行をクリックして選択し、Shift
              キーまたはドラッグで同じページ内の範囲を選択できます。右クリックすると、その選択範囲に一括操作を実行できます。
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AdvancedDataTable
              actions={actions}
              columns={REVIEW_WORK_COLUMNS}
              detail={{
                content: (item) => (
                  <dl className="flex flex-col gap-3 text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted-foreground">担当</dt>
                      <dd>{item.assignee}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted-foreground">メモ</dt>
                      <dd className="text-right">{item.note}</dd>
                    </div>
                  </dl>
                ),
                description: (item) => `${item.area} / 期限 ${item.dueDate}`,
                title: (item) => item.title,
              }}
              filters={REVIEW_WORK_FILTERS}
              getRowId={(item) => item.id}
              getRowLabel={(item) => item.title}
              initialPageSize={8}
              pageSizeOptions={[8]}
              rows={items}
              search={{
                matches: (item, query) =>
                  [item.title, item.assignee, item.note]
                    .join(" ")
                    .toLocaleLowerCase()
                    .includes(query),
                placeholder: "作業項目・担当者で検索",
              }}
            />
          </CardContent>
        </Card>
      </div>

      <Dialog onOpenChange={setIsStatusDialogOpen} open={isStatusDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>ステータスを一括変更</DialogTitle>
            <DialogDescription>
              {dialogItems.length}件の作業を同じステータスへ更新します。
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="review-work-status">変更後の状態</FieldLabel>
              <Select
                items={WORK_STATUS_OPTIONS}
                onValueChange={(value) => {
                  if (isWorkStatus(value)) {
                    setNextStatus(value);
                  }
                }}
                value={nextStatus}
              >
                <SelectTrigger id="review-work-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {WORK_STATUS_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              キャンセル
            </DialogClose>
            <Button onClick={updateStatus}>更新する</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}
