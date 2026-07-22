import { useState } from "react";
import { toast } from "sonner";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScreenFrame } from "@/screens/screen-frame";

export default function AuthScreen({ onBack }: { onBack: () => void }) {
  const [isResetSent, setIsResetSent] = useState(false);

  return (
    <ScreenFrame onBack={onBack}>
      <div className="flex min-h-screen items-center justify-center p-6 pt-20">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>アカウント</CardTitle>
            <CardDescription>
              ログイン、新規登録、パスワードの再設定を行います
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login">
              <TabsList className="w-full">
                <TabsTrigger value="login" className="flex-1">
                  ログイン
                </TabsTrigger>
                <TabsTrigger value="signup" className="flex-1">
                  サインアップ
                </TabsTrigger>
                <TabsTrigger value="reset" className="flex-1">
                  パスワード再設定
                </TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="login-email">
                      メールアドレス
                    </FieldLabel>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="username"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="login-password">パスワード</FieldLabel>
                    <Input
                      id="login-password"
                      type="password"
                      autoComplete="current-password"
                    />
                  </Field>
                  <Field orientation="horizontal">
                    <Checkbox id="login-remember" />
                    <FieldLabel
                      htmlFor="login-remember"
                      className="font-normal"
                    >
                      ログイン状態を保持する
                    </FieldLabel>
                  </Field>
                  <Button
                    className="w-full"
                    onClick={() => toast.success("ログインしました(デモ)")}
                  >
                    ログイン
                  </Button>
                </FieldGroup>
              </TabsContent>

              <TabsContent value="signup">
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="signup-name">氏名</FieldLabel>
                    <Input
                      id="signup-name"
                      placeholder="山田 太郎"
                      autoComplete="name"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="signup-email">
                      メールアドレス
                    </FieldLabel>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="signup-password">
                      パスワード
                    </FieldLabel>
                    <Input
                      id="signup-password"
                      type="password"
                      autoComplete="new-password"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="signup-password-confirm">
                      パスワード(確認用)
                    </FieldLabel>
                    <Input
                      id="signup-password-confirm"
                      type="password"
                      autoComplete="new-password"
                    />
                  </Field>
                  <Button
                    className="w-full"
                    onClick={() =>
                      toast.success("アカウントを作成しました(デモ)")
                    }
                  >
                    アカウントを作成
                  </Button>
                </FieldGroup>
              </TabsContent>

              <TabsContent value="reset">
                {isResetSent ? (
                  <Alert>
                    <AlertTitle>再設定メールを送信しました</AlertTitle>
                    <AlertDescription>
                      メール内のリンクからパスワードを再設定してください。
                    </AlertDescription>
                  </Alert>
                ) : (
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="reset-email">
                        メールアドレス
                      </FieldLabel>
                      <Input
                        id="reset-email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                    </Field>
                    <Button
                      className="w-full"
                      onClick={() => setIsResetSent(true)}
                    >
                      再設定メールを送信
                    </Button>
                  </FieldGroup>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </ScreenFrame>
  );
}
