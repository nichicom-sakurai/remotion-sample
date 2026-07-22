import {
  InboxIcon,
  MailCheckIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

const SAMPLE_TASKS = [
  "デザインレビュー",
  "API 仕様の確認",
  "リリースノート作成",
];

export default function FeedbackSection() {
  const [showMaintenanceAlert, setShowMaintenanceAlert] = useState(true);
  const [tasks, setTasks] = useState<string[]>(SAMPLE_TASKS);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Alert</CardTitle>
          <CardDescription>状況に応じて表示する通知バナー</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {showMaintenanceAlert && (
            <Alert>
              <MailCheckIcon />
              <AlertTitle>メンテナンス予定</AlertTitle>
              <AlertDescription>
                7月10日 2:00〜4:00にサーバーメンテナンスを行います。
              </AlertDescription>
              <AlertAction>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => setShowMaintenanceAlert(false)}
                >
                  <XIcon />
                  <span className="sr-only">閉じる</span>
                </Button>
              </AlertAction>
            </Alert>
          )}
          <Alert variant="destructive">
            <TriangleAlertIcon />
            <AlertTitle>同期に失敗しました</AlertTitle>
            <AlertDescription>
              ネットワーク接続を確認してから再度お試しください。
            </AlertDescription>
          </Alert>
          {!showMaintenanceAlert && (
            <Button
              variant="outline"
              size="sm"
              className="self-start"
              onClick={() => setShowMaintenanceAlert(true)}
            >
              メンテナンス通知を再表示
            </Button>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Empty</CardTitle>
          <CardDescription>データが無い状態の見せ方</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {tasks.length > 0 ? (
            <ul className="flex flex-col gap-2 text-sm">
              {tasks.map((task) => (
                <li key={task} className="rounded-lg border px-3 py-2">
                  {task}
                </li>
              ))}
            </ul>
          ) : (
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <InboxIcon />
                </EmptyMedia>
                <EmptyTitle>タスクはありません</EmptyTitle>
                <EmptyDescription>
                  すべてのタスクが完了しました。お疲れさまでした。
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button size="sm" onClick={() => setTasks(SAMPLE_TASKS)}>
                  サンプルタスクを追加
                </Button>
              </EmptyContent>
            </Empty>
          )}
          {tasks.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              className="self-start"
              onClick={() => setTasks([])}
            >
              すべて完了にする
            </Button>
          )}
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Toast</CardTitle>
          <CardDescription>sonner による一時的な通知</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => toast("下書きを保存しました")}
          >
            下書きを保存
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.success("公開が完了しました")}
          >
            記事を公開
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error("画像のアップロードに失敗しました", {
                description: "5MB 以下のファイルを選択してください",
              })
            }
          >
            画像をアップロード
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast("コメントを削除しました", {
                action: {
                  label: "元に戻す",
                  onClick: () => toast.success("復元しました"),
                },
              })
            }
          >
            コメントを削除
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
