import {
  CreditCardIcon,
  FileTextIcon,
  LayoutDashboardIcon,
  ListChecksIcon,
  ListFilterIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react";
import type { ComponentType } from "react";
import { lazy } from "react";

export const SCREEN_KEYS = [
  "auth",
  "dashboard",
  "list",
  "data-table",
  "advanced-data-table",
  "form",
  "settings",
  "status",
  "billing",
  "onboarding",
  "member-detail",
] as const;

export type ScreenKey = (typeof SCREEN_KEYS)[number];

export interface ScreenProps {
  onBack: () => void;
  onNavigate: (key: ScreenKey) => void;
}

interface ScreenEntry {
  key: ScreenKey;
  title: string;
  description: string;
  component: ComponentType<ScreenProps>;
  navLabel?: string;
  navIcon?: typeof LayoutDashboardIcon;
}

const AuthScreen = lazy(() => import("./auth-screen"));
const BillingScreen = lazy(() => import("./billing-screen"));
const DashboardScreen = lazy(() => import("./dashboard-screen"));
const DataTableScreen = lazy(() => import("./data-table-screen"));
const AdvancedDataTableScreen = lazy(
  () => import("./advanced-data-table-screen"),
);
const ListDetailScreen = lazy(() => import("./list-detail-screen"));
const MemberDetailScreen = lazy(() => import("./member-detail-screen"));
const OnboardingScreen = lazy(() => import("./onboarding-screen"));
const ResourceFormScreen = lazy(() => import("./resource-form-screen"));
const SettingsScreen = lazy(() => import("./settings-screen"));
const StatusScreen = lazy(() => import("./status-screens"));

// 新しい画面パターンを追加する際は、ここに1エントリ追加するだけでよい
// (ギャラリーカードと AppShell サイドバーの両方がこの配列から導出される)。
export const SCREEN_REGISTRY: ScreenEntry[] = [
  {
    key: "auth",
    title: "認証",
    description: "ログイン・サインアップ・パスワード再設定",
    component: AuthScreen,
  },
  {
    key: "dashboard",
    title: "ダッシュボード",
    description: "統計カード・月次推移チャート・最近のアクティビティ",
    component: DashboardScreen,
    navLabel: "ダッシュボード",
    navIcon: LayoutDashboardIcon,
  },
  {
    key: "list",
    title: "メンバー一覧",
    description: "検索・絞り込み・ページングを備えた一覧画面",
    component: ListDetailScreen,
    navLabel: "メンバー一覧",
    navIcon: UsersIcon,
  },
  {
    key: "data-table",
    title: "汎用データテーブル",
    description:
      "検索・フィルタ・ソート・選択・詳細 Sheet を備えた再利用可能な一覧パターン",
    component: DataTableScreen,
    navLabel: "データテーブル",
    navIcon: ListFilterIcon,
  },
  {
    key: "advanced-data-table",
    title: "選択・一括操作",
    description:
      "範囲選択・右クリックメニュー・一括更新を備えた高度なデータテーブルパターン",
    component: AdvancedDataTableScreen,
    navLabel: "選択・一括操作",
    navIcon: ListChecksIcon,
  },
  {
    key: "form",
    title: "新規作成フォーム",
    description: "バリデーション付きのCRUDフォーム画面",
    component: ResourceFormScreen,
    navLabel: "新規作成",
    navIcon: FileTextIcon,
  },
  {
    key: "settings",
    title: "設定",
    description: "タブ切り替え式のアカウント設定画面",
    component: SettingsScreen,
    navLabel: "設定",
    navIcon: SettingsIcon,
  },
  {
    key: "status",
    title: "状態画面",
    description: "空状態・404・403・エラーの4バリエーション",
    component: StatusScreen,
  },
  {
    key: "billing",
    title: "プラン/請求",
    description: "現在のプラン確認とプラン変更のアプリ内画面",
    component: BillingScreen,
    navLabel: "プラン/請求",
    navIcon: CreditCardIcon,
  },
  {
    key: "onboarding",
    title: "オンボーディング",
    description: "複数ステップのセットアップウィザード",
    component: OnboardingScreen,
  },
  {
    key: "member-detail",
    title: "メンバー詳細(拡張)",
    description:
      "プロフィール・KPI・タブ・関連情報・活動履歴を1画面にまとめた高密度レイアウト",
    component: MemberDetailScreen,
  },
];

export const APP_SHELL_NAV_ITEMS = SCREEN_REGISTRY.filter(
  (
    screen,
  ): screen is ScreenEntry & {
    navLabel: string;
    navIcon: typeof LayoutDashboardIcon;
  } => screen.navLabel !== undefined && screen.navIcon !== undefined,
);
