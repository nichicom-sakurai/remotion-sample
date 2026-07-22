import { Trash2Icon, UploadIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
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
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { AppShell } from "./app-shell";
import type { ScreenKey } from "./registry";

export default function SettingsScreen({
  onBack,
  onNavigate,
}: {
  onBack: () => void;
  onNavigate: (key: ScreenKey) => void;
}) {
  const [name, setName] = useState("桜井 悠希");
  const [bio, setBio] = useState("");
  const [isTwoFactorEnabled, setIsTwoFactorEnabled] = useState(false);
  const [isDeleteAccountOpen, setIsDeleteAccountOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordConfirm, setNewPasswordConfirm] = useState("");
  const [isPasswordSubmitted, setIsPasswordSubmitted] = useState(false);

  const isPasswordMismatch =
    isPasswordSubmitted &&
    newPassword.length > 0 &&
    newPassword !== newPasswordConfirm;

  const handleSaveSecurity = () => {
    setIsPasswordSubmitted(true);
    if (newPassword.length > 0 && newPassword !== newPasswordConfirm) {
      return;
    }
    toast.success("セキュリティ設定を保存しました(デモ)");
    setCurrentPassword("");
    setNewPassword("");
    setNewPasswordConfirm("");
    setIsPasswordSubmitted(false);
  };

  return (
    <AppShell
      activeNavKey="settings"
      breadcrumbs={[{ label: "設定" }]}
      onBack={onBack}
      onNavigate={onNavigate}
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <Tabs defaultValue="profile">
          <TabsList className="w-full">
            <TabsTrigger value="profile" className="flex-1">
              プロフィール
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex-1">
              通知
            </TabsTrigger>
            <TabsTrigger value="security" className="flex-1">
              セキュリティ
            </TabsTrigger>
            <TabsTrigger value="danger" className="flex-1">
              危険な操作
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>プロフィール</CardTitle>
                <CardDescription>
                  公開プロフィールに表示される情報を編集します
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field orientation="horizontal">
                    <Avatar className="size-16">
                      <AvatarFallback>YS</AvatarFallback>
                    </Avatar>
                    <FieldContent>
                      <FieldLabel>プロフィール画像</FieldLabel>
                      <FieldDescription>
                        JPG・PNG形式、2MBまでの画像を利用できます
                      </FieldDescription>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-fit"
                        onClick={() =>
                          toast.success("プロフィール画像を更新しました(デモ)")
                        }
                      >
                        <UploadIcon data-icon="inline-start" />
                        画像を変更
                      </Button>
                    </FieldContent>
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="profile-name">氏名</FieldLabel>
                    <Input
                      id="profile-name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="profile-bio">自己紹介</FieldLabel>
                    <Textarea
                      id="profile-bio"
                      placeholder="趣味や得意分野を教えてください"
                      value={bio}
                      onChange={(event) => setBio(event.target.value)}
                    />
                  </Field>
                </FieldGroup>
              </CardContent>
              <CardFooter className="justify-end">
                <Button
                  onClick={() =>
                    toast.success("プロフィールを保存しました(デモ)")
                  }
                >
                  保存する
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>通知設定</CardTitle>
                <CardDescription>
                  通知の受け取り方をカテゴリごとに設定します
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldGroup>
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldLabel htmlFor="notify-email">メール通知</FieldLabel>
                      <FieldDescription>
                        重要なお知らせをメールで受け取ります
                      </FieldDescription>
                    </FieldContent>
                    <Switch id="notify-email" defaultChecked />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldLabel htmlFor="notify-comment">
                        コメント通知
                      </FieldLabel>
                      <FieldDescription>
                        自分の投稿にコメントがついたら通知します
                      </FieldDescription>
                    </FieldContent>
                    <Switch id="notify-comment" defaultChecked />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldLabel htmlFor="notify-mention">
                        メンション通知
                      </FieldLabel>
                      <FieldDescription>
                        自分がメンションされたら通知します
                      </FieldDescription>
                    </FieldContent>
                    <Switch id="notify-mention" defaultChecked />
                  </Field>
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldLabel htmlFor="notify-marketing">
                        お知らせメール
                      </FieldLabel>
                      <FieldDescription>
                        新機能やキャンペーンの情報を受け取ります
                      </FieldDescription>
                    </FieldContent>
                    <Switch id="notify-marketing" />
                  </Field>
                </FieldGroup>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle>セキュリティ</CardTitle>
                <CardDescription>
                  パスワードと二段階認証を管理します
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldSet>
                  <FieldLegend variant="label">パスワードを変更</FieldLegend>
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="current-password">
                        現在のパスワード
                      </FieldLabel>
                      <Input
                        id="current-password"
                        type="password"
                        autoComplete="current-password"
                        value={currentPassword}
                        onChange={(event) =>
                          setCurrentPassword(event.target.value)
                        }
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="new-password">
                        新しいパスワード
                      </FieldLabel>
                      <Input
                        id="new-password"
                        type="password"
                        autoComplete="new-password"
                        value={newPassword}
                        onChange={(event) => setNewPassword(event.target.value)}
                      />
                    </Field>
                    <Field data-invalid={isPasswordMismatch}>
                      <FieldLabel htmlFor="new-password-confirm">
                        新しいパスワード(確認用)
                      </FieldLabel>
                      <Input
                        id="new-password-confirm"
                        type="password"
                        autoComplete="new-password"
                        aria-invalid={isPasswordMismatch}
                        value={newPasswordConfirm}
                        onChange={(event) =>
                          setNewPasswordConfirm(event.target.value)
                        }
                      />
                      {isPasswordMismatch && (
                        <FieldError>
                          新しいパスワードと確認用パスワードが一致しません
                        </FieldError>
                      )}
                    </Field>
                  </FieldGroup>

                  <FieldSeparator />

                  <FieldGroup>
                    <Field orientation="horizontal">
                      <FieldContent>
                        <FieldLabel htmlFor="two-factor">二段階認証</FieldLabel>
                        <FieldDescription>
                          ログイン時に認証コードの入力を必須にします
                        </FieldDescription>
                      </FieldContent>
                      <Switch
                        id="two-factor"
                        checked={isTwoFactorEnabled}
                        onCheckedChange={setIsTwoFactorEnabled}
                      />
                    </Field>
                  </FieldGroup>
                </FieldSet>
              </CardContent>
              <CardFooter className="justify-end">
                <Button onClick={handleSaveSecurity}>保存する</Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="danger">
            <Card className="border-destructive/50">
              <CardHeader>
                <CardTitle>危険な操作</CardTitle>
                <CardDescription>
                  これらの操作は取り消せません。内容を確認のうえ慎重に行ってください。
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldLabel>アカウントを削除</FieldLabel>
                    <FieldDescription>
                      アカウントと、それに紐づくすべてのデータが完全に削除されます
                    </FieldDescription>
                  </FieldContent>
                  <AlertDialog
                    open={isDeleteAccountOpen}
                    onOpenChange={setIsDeleteAccountOpen}
                  >
                    <AlertDialogTrigger
                      render={<Button variant="destructive" />}
                    >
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
                          onClick={() => {
                            setIsDeleteAccountOpen(false);
                            toast.success("アカウントを削除しました(デモ)");
                          }}
                        >
                          削除する
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </Field>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}
