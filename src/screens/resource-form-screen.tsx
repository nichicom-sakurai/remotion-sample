import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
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
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { MEMBER_ROLES, type MemberRole } from "@/lib/member";
import { AppShell } from "./app-shell";
import type { ScreenKey } from "./registry";

const ROLE_ITEMS: { label: string; value: MemberRole | null }[] = [
  { label: "ロールを選択してください", value: null },
  ...MEMBER_ROLES.map((role) => ({ label: role, value: role })),
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ResourceFormScreen({
  onBack,
  onNavigate,
}: {
  onBack: () => void;
  onNavigate: (key: ScreenKey) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<MemberRole | null>(null);
  const [joinDate, setJoinDate] = useState<Date | undefined>(new Date());
  const [bio, setBio] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isNameInvalid = isSubmitted && name.trim().length === 0;
  const isEmailEmpty = email.trim().length === 0;
  const isEmailFormatInvalid =
    !isEmailEmpty && !EMAIL_PATTERN.test(email.trim());
  const isEmailInvalid = isSubmitted && (isEmailEmpty || isEmailFormatInvalid);

  const handleSave = () => {
    setIsSubmitted(true);
    if (name.trim().length === 0 || isEmailEmpty || isEmailFormatInvalid) {
      return;
    }
    toast.success("メンバーを追加しました(デモ)");
  };

  return (
    <AppShell
      activeNavKey="form"
      breadcrumbs={[
        { label: "メンバー一覧", onSelect: () => onNavigate("list") },
        { label: "新規作成" },
      ]}
      onBack={onBack}
      onNavigate={onNavigate}
    >
      <Card className="mx-auto max-w-2xl">
        <CardHeader>
          <CardTitle>新規メンバー登録</CardTitle>
          <CardDescription>
            チームに追加するメンバーの情報を入力してください
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldSet>
            <FieldLegend variant="label">基本情報</FieldLegend>
            <FieldGroup>
              <Field data-invalid={isNameInvalid}>
                <FieldLabel htmlFor="member-name">氏名</FieldLabel>
                <Input
                  id="member-name"
                  placeholder="山田 太郎"
                  aria-invalid={isNameInvalid}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
                {isNameInvalid && (
                  <FieldError>氏名を入力してください</FieldError>
                )}
              </Field>

              <Field data-invalid={isEmailInvalid}>
                <FieldLabel htmlFor="member-email">メールアドレス</FieldLabel>
                <Input
                  id="member-email"
                  type="email"
                  placeholder="you@example.com"
                  aria-invalid={isEmailInvalid}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                {isEmailInvalid && (
                  <FieldError>
                    {isEmailEmpty
                      ? "メールアドレスを入力してください"
                      : "メールアドレスの形式が正しくありません"}
                  </FieldError>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="member-role">ロール</FieldLabel>
                <Select
                  items={ROLE_ITEMS}
                  value={role}
                  onValueChange={(value) => setRole(value)}
                >
                  <SelectTrigger id="member-role" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {ROLE_ITEMS.map((item) => (
                        <SelectItem
                          key={item.value ?? "placeholder"}
                          value={item.value}
                        >
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel>参加日</FieldLabel>
                <Calendar
                  mode="single"
                  selected={joinDate}
                  onSelect={setJoinDate}
                  className="rounded-lg border"
                />
                <FieldDescription>
                  選択中の参加日:{" "}
                  {joinDate ? joinDate.toLocaleDateString("ja-JP") : "未選択"}
                </FieldDescription>
              </Field>

              <Field>
                <FieldLabel htmlFor="member-bio">自己紹介</FieldLabel>
                <Textarea
                  id="member-bio"
                  placeholder="趣味や得意分野を教えてください"
                  value={bio}
                  onChange={(event) => setBio(event.target.value)}
                />
              </Field>
            </FieldGroup>
          </FieldSet>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline" onClick={onBack}>
            キャンセル
          </Button>
          <Button onClick={handleSave}>保存する</Button>
        </CardFooter>
      </Card>
    </AppShell>
  );
}
