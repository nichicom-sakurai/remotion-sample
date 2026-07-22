import { SearchIcon } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
} from "@/components/ui/combobox";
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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const COUNTRY_ITEMS = [
  { label: "国を選択", value: null },
  { label: "日本", value: "jp" },
  { label: "アメリカ", value: "us" },
  { label: "フランス", value: "fr" },
];

const FRAMEWORK_ITEMS = ["Next.js", "Remix", "Astro", "SvelteKit", "Nuxt.js"];

export default function FormsSection() {
  const [username, setUsername] = useState("");
  const [volume, setVolume] = useState(50);
  const [date, setDate] = useState<Date | undefined>(new Date());

  const isUsernameInvalid = username.length > 0 && username.length < 3;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Input</CardTitle>
          <CardDescription>1行のテキストを入力します</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="email">メールアドレス</FieldLabel>
              <Input id="email" type="email" placeholder="you@example.com" />
              <FieldDescription>連絡先として使用します</FieldDescription>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Textarea</CardTitle>
          <CardDescription>複数行のテキストを入力します</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="message">お問い合わせ内容</FieldLabel>
              <Textarea id="message" placeholder="内容を入力してください" />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Field</CardTitle>
          <CardDescription>
            フォームのレイアウトとバリデーション状態を統一します
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldSet>
            <FieldLegend variant="label">アカウント情報</FieldLegend>
            <FieldDescription>
              ログインに使用する情報を入力してください
            </FieldDescription>
            <FieldGroup>
              <Field data-invalid={isUsernameInvalid}>
                <FieldLabel htmlFor="field-username">ユーザー名</FieldLabel>
                <Input
                  id="field-username"
                  aria-invalid={isUsernameInvalid}
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                />
                {isUsernameInvalid ? (
                  <FieldError>
                    ユーザー名は3文字以上で入力してください
                  </FieldError>
                ) : (
                  <FieldDescription>
                    3文字以上で入力してください
                  </FieldDescription>
                )}
              </Field>
              <FieldSeparator>または</FieldSeparator>
              <Field data-disabled>
                <FieldLabel htmlFor="field-guest">
                  ゲストとして続ける
                </FieldLabel>
                <Input id="field-guest" disabled placeholder="準備中" />
              </Field>
            </FieldGroup>
          </FieldSet>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Checkbox</CardTitle>
          <CardDescription>複数選択が可能な項目です</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldSet>
            <FieldLegend variant="label">利用規約</FieldLegend>
            <FieldGroup className="gap-3">
              <Field orientation="horizontal">
                <Checkbox id="agree-terms" defaultChecked />
                <FieldLabel htmlFor="agree-terms" className="font-normal">
                  利用規約に同意する
                </FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="agree-newsletter" />
                <FieldLabel htmlFor="agree-newsletter" className="font-normal">
                  お知らせメールを受け取る
                </FieldLabel>
              </Field>
            </FieldGroup>
          </FieldSet>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Radio group</CardTitle>
          <CardDescription>単一選択が可能な項目です</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldSet>
            <FieldLegend variant="label">プラン</FieldLegend>
            <RadioGroup defaultValue="pro">
              <Field orientation="horizontal">
                <RadioGroupItem value="free" id="plan-free" />
                <FieldLabel htmlFor="plan-free" className="font-normal">
                  Free
                </FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <RadioGroupItem value="pro" id="plan-pro" />
                <FieldLabel htmlFor="plan-pro" className="font-normal">
                  Pro
                </FieldLabel>
              </Field>
              <Field orientation="horizontal">
                <RadioGroupItem value="enterprise" id="plan-enterprise" />
                <FieldLabel htmlFor="plan-enterprise" className="font-normal">
                  Enterprise
                </FieldLabel>
              </Field>
            </RadioGroup>
          </FieldSet>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Switch</CardTitle>
          <CardDescription>設定のオン/オフを切り替えます</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="notifications">通知を受け取る</FieldLabel>
                <FieldDescription>
                  新着メッセージをメールで通知します
                </FieldDescription>
              </FieldContent>
              <Switch id="notifications" defaultChecked />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Slider</CardTitle>
          <CardDescription>範囲内の値を選択します</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="volume">
                音量 <Badge variant="secondary">{volume}</Badge>
              </FieldLabel>
              <Slider
                id="volume"
                value={volume}
                onValueChange={(value) => setVolume(value as number)}
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Input OTP</CardTitle>
          <CardDescription>認証コードなどの入力に使います</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="otp">認証コード</FieldLabel>
              <InputOTP id="otp" maxLength={6}>
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup>
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Input group</CardTitle>
          <CardDescription>
            入力欄にアイコンやボタンを組み合わせます
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="search">キーワード検索</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <SearchIcon />
                </InputGroupAddon>
                <InputGroupInput id="search" placeholder="キーワードを入力" />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton>検索</InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
            </Field>
            <Field>
              <FieldLabel htmlFor="domain">サブドメイン</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <InputGroupText>https://</InputGroupText>
                </InputGroupAddon>
                <InputGroupInput id="domain" placeholder="my-app" />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>.example.com</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Native select</CardTitle>
          <CardDescription>ブラウザ標準の選択メニューです</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="region">拠点</FieldLabel>
              <NativeSelect id="region" defaultValue="tokyo">
                <NativeSelectOptGroup label="関東">
                  <NativeSelectOption value="tokyo">東京</NativeSelectOption>
                  <NativeSelectOption value="yokohama">横浜</NativeSelectOption>
                </NativeSelectOptGroup>
                <NativeSelectOptGroup label="関西">
                  <NativeSelectOption value="osaka">大阪</NativeSelectOption>
                  <NativeSelectOption value="kyoto">京都</NativeSelectOption>
                </NativeSelectOptGroup>
              </NativeSelect>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Select</CardTitle>
          <CardDescription>候補から1つを選ぶドロップダウンです</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="country">国</FieldLabel>
              <Select items={COUNTRY_ITEMS}>
                <SelectTrigger id="country">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {COUNTRY_ITEMS.map((item) => (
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
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Combobox</CardTitle>
          <CardDescription>入力しながら候補を絞り込みます</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="framework">フレームワーク</FieldLabel>
              <Combobox items={FRAMEWORK_ITEMS} defaultValue="Next.js">
                <ComboboxInput
                  id="framework"
                  placeholder="フレームワークを検索"
                />
                <ComboboxContent>
                  <ComboboxEmpty>見つかりませんでした</ComboboxEmpty>
                  <ComboboxList>
                    <ComboboxGroup>
                      <ComboboxLabel>フレームワーク</ComboboxLabel>
                      {FRAMEWORK_ITEMS.map((item) => (
                        <ComboboxItem key={item} value={item}>
                          {item}
                        </ComboboxItem>
                      ))}
                    </ComboboxGroup>
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Calendar</CardTitle>
          <CardDescription>
            選択中の日付:{" "}
            <Badge variant="secondary">
              {date ? date.toLocaleDateString("ja-JP") : "未選択"}
            </Badge>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-lg border"
          />
        </CardContent>
      </Card>
    </div>
  );
}
