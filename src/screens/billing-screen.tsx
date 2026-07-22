import { useState } from "react";
import { toast } from "sonner";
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
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { AppShell } from "./app-shell";
import type { ScreenKey } from "./registry";

interface Plan {
  id: "starter" | "pro" | "enterprise";
  name: string;
  description: string;
  price: number;
  badge?: string;
  features: string[];
}

type PlanId = Plan["id"];

const PLANS: Plan[] = [
  {
    id: "starter",
    name: "スタータープラン",
    description: "個人利用や小規模チーム向けの基本プラン。",
    price: 980,
    features: ["プロジェクト数:5件まで", "ストレージ:10GB", "メールサポート"],
  },
  {
    id: "pro",
    name: "プロプラン",
    description: "成長中のチームに向けた標準プラン。",
    price: 2980,
    badge: "人気",
    features: [
      "プロジェクト数:無制限",
      "ストレージ:100GB",
      "優先メールサポート",
      "チーム権限管理",
    ],
  },
  {
    id: "enterprise",
    name: "エンタープライズプラン",
    description: "大規模組織向けの高度なプラン。",
    price: 9800,
    features: [
      "プロジェクト数:無制限",
      "ストレージ:1TB",
      "専任サポート担当者",
      "SSO・監査ログ",
    ],
  },
];

const INITIAL_PLAN_ID: PlanId = "starter";
const NEXT_BILLING_DATE = new Date("2026-08-05");

export default function BillingScreen({
  onBack,
  onNavigate,
}: {
  onBack: () => void;
  onNavigate: (key: ScreenKey) => void;
}) {
  const [currentPlanId, setCurrentPlanId] = useState<PlanId>(INITIAL_PLAN_ID);
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>(INITIAL_PLAN_ID);

  const currentPlan =
    PLANS.find((plan) => plan.id === currentPlanId) ?? PLANS[0];
  const selectedPlan =
    PLANS.find((plan) => plan.id === selectedPlanId) ?? PLANS[0];
  const isPlanUnchanged = selectedPlanId === currentPlanId;

  const handleChangePlan = () => {
    setCurrentPlanId(selectedPlanId);
    toast.success(`${selectedPlan.name}に変更しました(デモ)`);
  };

  return (
    <AppShell
      activeNavKey="billing"
      breadcrumbs={[{ label: "プラン/請求" }]}
      onBack={onBack}
      onNavigate={onNavigate}
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>現在のプラン</CardTitle>
            <CardDescription>
              契約中のプランと次回請求の情報です
            </CardDescription>
            <CardAction>
              <Badge>{currentPlan.name}</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-sm text-muted-foreground">次回請求日</span>
              <span className="text-sm font-medium">
                {NEXT_BILLING_DATE.toLocaleDateString("ja-JP")}
              </span>
            </div>
            <div className="flex flex-col gap-1 sm:items-end">
              <span className="text-sm text-muted-foreground">請求金額</span>
              <span className="flex items-baseline gap-1">
                <span className="text-2xl font-semibold">
                  ¥{currentPlan.price.toLocaleString()}
                </span>
                <span className="text-sm text-muted-foreground">/ 月</span>
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>プランを選択</CardTitle>
            <CardDescription>
              変更したいプランを選び、「プランを変更する」を押してください
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <FieldSet>
              <FieldLegend variant="label">プランを選択</FieldLegend>
              <RadioGroup
                value={selectedPlanId}
                onValueChange={(value) => setSelectedPlanId(value)}
                className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8"
              >
                {PLANS.map((plan) => {
                  const inputId = `plan-${plan.id}`;
                  const isSelected = selectedPlanId === plan.id;
                  return (
                    <Card
                      key={plan.id}
                      className={cn(
                        "transition-shadow",
                        isSelected
                          ? "ring-2 ring-primary"
                          : "hover:ring-foreground/20",
                      )}
                    >
                      <CardHeader>
                        <Field orientation="horizontal" className="gap-2">
                          <RadioGroupItem value={plan.id} id={inputId} />
                          <FieldLabel
                            htmlFor={inputId}
                            className="text-base font-medium"
                          >
                            {plan.name}
                          </FieldLabel>
                        </Field>
                        <CardDescription>{plan.description}</CardDescription>
                        {plan.id === currentPlanId ? (
                          <CardAction>
                            <Badge variant="outline">現在のプラン</Badge>
                          </CardAction>
                        ) : plan.badge ? (
                          <CardAction>
                            <Badge>{plan.badge}</Badge>
                          </CardAction>
                        ) : null}
                      </CardHeader>
                      <CardContent className="flex flex-col gap-2">
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-semibold">
                            ¥{plan.price.toLocaleString()}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            / 月
                          </span>
                        </div>
                        <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
                          {plan.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  );
                })}
              </RadioGroup>
            </FieldSet>
          </CardContent>
          <CardFooter className="justify-end gap-3">
            {isPlanUnchanged ? (
              <span className="text-sm text-muted-foreground">
                選択中のプランは現在のプランと同じです
              </span>
            ) : (
              <span className="text-sm text-muted-foreground">
                {selectedPlan.name}に変更します
              </span>
            )}
            <Button disabled={isPlanUnchanged} onClick={handleChangePlan}>
              プランを変更する
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>請求先情報</CardTitle>
            <CardDescription>
              登録されているお支払い方法です。カード情報の変更・実際の決済連携はこのサンプルの対象外です。
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FieldSet>
              <FieldLegend variant="label">お支払い方法</FieldLegend>
              <FieldGroup>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldLabel>登録カード</FieldLabel>
                    <FieldDescription>
                      Visa •••• •••• •••• 4242(有効期限 12/28)
                    </FieldDescription>
                  </FieldContent>
                  <Badge variant="outline">有効</Badge>
                </Field>
              </FieldGroup>
            </FieldSet>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
