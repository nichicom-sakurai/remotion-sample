import { CircleCheckBigIcon, LayoutDashboardIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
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
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { ScreenKey } from "@/screens/registry";
import { ScreenFrame } from "@/screens/screen-frame";

type Industry = "it" | "manufacturing" | "retail" | "finance" | "other";

const INDUSTRY_ITEMS: { label: string; value: Industry | null }[] = [
  { label: "業種を選択してください", value: null },
  { label: "IT・ソフトウェア", value: "it" },
  { label: "製造業", value: "manufacturing" },
  { label: "小売業", value: "retail" },
  { label: "金融・保険", value: "finance" },
  { label: "その他", value: "other" },
];

const TOTAL_STEPS = 3;

export default function OnboardingScreen({
  onBack,
  onNavigate,
}: {
  onBack: () => void;
  onNavigate: (key: ScreenKey) => void;
}) {
  const [step, setStep] = useState(0);
  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState<Industry | null>(null);
  const [inviteEmails, setInviteEmails] = useState("");

  const stepNumber = step + 1;
  const isFirstStep = step === 0;
  const isLastStep = step === TOTAL_STEPS - 1;

  const handleBack = () => {
    setStep((current) => Math.max(0, current - 1));
  };

  const handleNext = () => {
    setStep((current) => Math.min(TOTAL_STEPS - 1, current + 1));
  };

  const handleFinish = () => {
    toast.success("セットアップが完了しました(デモ)");
    onNavigate("dashboard");
  };

  return (
    <ScreenFrame onBack={onBack}>
      <div className="flex min-h-screen items-center justify-center p-6 pt-20">
        <Card className="w-full max-w-xl">
          <CardHeader>
            <CardTitle>オンボーディング</CardTitle>
            <CardDescription>
              アカウントのセットアップを{TOTAL_STEPS}ステップで完了させましょう
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <Progress value={(stepNumber / TOTAL_STEPS) * 100}>
              <ProgressLabel>
                ステップ {stepNumber} / {TOTAL_STEPS}
              </ProgressLabel>
              <ProgressValue />
            </Progress>

            {step === 0 && (
              <FieldSet>
                <FieldLegend variant="label">会社情報</FieldLegend>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="onboarding-company-name">
                      会社名
                    </FieldLabel>
                    <Input
                      id="onboarding-company-name"
                      placeholder="株式会社Example"
                      value={companyName}
                      onChange={(event) => setCompanyName(event.target.value)}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="onboarding-industry">業種</FieldLabel>
                    <Select
                      items={INDUSTRY_ITEMS}
                      value={industry}
                      onValueChange={(value) => setIndustry(value)}
                    >
                      <SelectTrigger
                        id="onboarding-industry"
                        className="w-full"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {INDUSTRY_ITEMS.map((item) => (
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
                </FieldGroup>
              </FieldSet>
            )}

            {step === 1 && (
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="onboarding-invite-emails">
                    招待するメールアドレス
                  </FieldLabel>
                  <Textarea
                    id="onboarding-invite-emails"
                    placeholder="taro@example.com, hanako@example.com"
                    value={inviteEmails}
                    onChange={(event) => setInviteEmails(event.target.value)}
                  />
                  <FieldDescription>
                    複数のメールアドレスはカンマで区切って入力してください
                  </FieldDescription>
                </Field>
              </FieldGroup>
            )}

            {step === 2 && (
              <div className="flex flex-col items-center gap-4 py-8 text-center">
                <CircleCheckBigIcon className="size-12 text-primary" />
                <div className="flex flex-col gap-1">
                  <p className="text-lg font-medium text-foreground">
                    セットアップが完了しました
                  </p>
                  <p className="text-sm text-muted-foreground">
                    会社情報の登録とチームメンバーの招待が完了しました。ダッシュボードから早速ご利用いただけます。
                  </p>
                </div>
                <Button onClick={handleFinish}>
                  <LayoutDashboardIcon data-icon="inline-start" />
                  ダッシュボードへ移動
                </Button>
              </div>
            )}
          </CardContent>
          <CardFooter className="justify-between">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={isFirstStep}
            >
              戻る
            </Button>
            <Button onClick={isLastStep ? handleFinish : handleNext}>
              {isLastStep ? "開始する" : "次へ"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </ScreenFrame>
  );
}
