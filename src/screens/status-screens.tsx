import {
  FileQuestionIcon,
  InboxIcon,
  MailIcon,
  PlusIcon,
  RotateCwIcon,
  ServerCrashIcon,
  ShieldAlertIcon,
} from "lucide-react";
import { toast } from "sonner";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScreenFrame } from "@/screens/screen-frame";

export default function StatusScreen({ onBack }: { onBack: () => void }) {
  return (
    <ScreenFrame onBack={onBack}>
      <div className="flex min-h-screen items-center justify-center p-6 pt-20">
        <Card className="w-full max-w-xl">
          <CardHeader>
            <CardTitle>状態画面</CardTitle>
            <CardDescription>
              空状態・404・403・エラーの4バリエーション
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="empty">
              <TabsList className="w-full">
                <TabsTrigger value="empty" className="flex-1">
                  空状態
                </TabsTrigger>
                <TabsTrigger value="not-found" className="flex-1">
                  404
                </TabsTrigger>
                <TabsTrigger value="forbidden" className="flex-1">
                  403
                </TabsTrigger>
                <TabsTrigger value="error" className="flex-1">
                  エラー
                </TabsTrigger>
              </TabsList>

              <TabsContent value="empty">
                <Empty>
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <InboxIcon />
                    </EmptyMedia>
                    <EmptyTitle>データがありません</EmptyTitle>
                    <EmptyDescription>
                      まだ何も登録されていません。最初のデータを作成しましょう。
                    </EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button
                      size="sm"
                      onClick={() =>
                        toast.success("作成画面を開きました(デモ)")
                      }
                    >
                      <PlusIcon data-icon="inline-start" />
                      新規作成
                    </Button>
                  </EmptyContent>
                </Empty>
              </TabsContent>

              <TabsContent value="not-found">
                <Empty>
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <FileQuestionIcon />
                    </EmptyMedia>
                    <EmptyTitle>ページが見つかりません</EmptyTitle>
                    <EmptyDescription>
                      URLが変更または削除された可能性があります。ホームからやり直してください。
                    </EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => toast.success("ホームに戻りました(デモ)")}
                    >
                      ホームへ戻る
                    </Button>
                  </EmptyContent>
                </Empty>
              </TabsContent>

              <TabsContent value="forbidden">
                <Empty>
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <ShieldAlertIcon />
                    </EmptyMedia>
                    <EmptyTitle>権限がありません</EmptyTitle>
                    <EmptyDescription>
                      このページを表示する権限がありません。必要な場合は管理者に問い合わせてください。
                    </EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        toast.success(
                          "管理者への問い合わせを送信しました(デモ)",
                        )
                      }
                    >
                      <MailIcon data-icon="inline-start" />
                      管理者に問い合わせる
                    </Button>
                  </EmptyContent>
                </Empty>
              </TabsContent>

              <TabsContent value="error">
                <Empty>
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <ServerCrashIcon />
                    </EmptyMedia>
                    <EmptyTitle>予期しないエラーが発生しました</EmptyTitle>
                    <EmptyDescription>
                      しばらく時間をおいてから再度お試しください。問題が解決しない場合はサポートまでご連絡ください。
                    </EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button
                      size="sm"
                      onClick={() => toast.success("再試行しました(デモ)")}
                    >
                      <RotateCwIcon data-icon="inline-start" />
                      再試行
                    </Button>
                  </EmptyContent>
                </Empty>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </ScreenFrame>
  );
}
