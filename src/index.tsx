import { ThemeProvider } from "next-themes";
import { lazy, StrictMode, Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ThemeMenu } from "@/components/theme-menu";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ScreensGallery } from "@/screens/gallery";
import { SCREEN_KEYS, type ScreenKey } from "@/screens/registry";
import "./index.css";

const ActionsSection = lazy(() => import("@/sections/actions-section"));
const ChartSection = lazy(() => import("@/sections/chart-section"));
const ChatSection = lazy(() => import("@/sections/chat-section"));
const DataDisplaySection = lazy(
  () => import("@/sections/data-display-section"),
);
const FeedbackSection = lazy(() => import("@/sections/feedback-section"));
const FormsSection = lazy(() => import("@/sections/forms-section"));
const LayoutSection = lazy(() => import("@/sections/layout-section"));
const NavigationSection = lazy(() => import("@/sections/navigation-section"));
const OverlaysSection = lazy(() => import("@/sections/overlays-section"));

const CATEGORIES = [
  { value: "actions", label: "アクション", component: ActionsSection },
  { value: "forms", label: "フォーム", component: FormsSection },
  { value: "overlays", label: "オーバーレイ", component: OverlaysSection },
  {
    value: "navigation",
    label: "ナビゲーション",
    component: NavigationSection,
  },
  { value: "layout", label: "レイアウト", component: LayoutSection },
  { value: "data-display", label: "データ表示", component: DataDisplaySection },
  { value: "feedback", label: "フィードバック", component: FeedbackSection },
  { value: "chat", label: "チャット", component: ChatSection },
  { value: "chart", label: "チャート", component: ChartSection },
] as const;

type Category = (typeof CATEGORIES)[number];
type CategoryValue = Category["value"];
type ViewMode = "components" | "screens";
type AppRoute =
  | { mode: "components"; category: CategoryValue }
  | { mode: "screens"; screenKey: ScreenKey | null };

const DEFAULT_CATEGORY: CategoryValue = "actions";

function isCategoryValue(value: unknown): value is CategoryValue {
  return (
    typeof value === "string" &&
    CATEGORIES.some((category) => category.value === value)
  );
}

function isScreenKey(value: unknown): value is ScreenKey {
  return (
    typeof value === "string" &&
    (SCREEN_KEYS as readonly string[]).includes(value)
  );
}

function parseAppRoute(pathname: string): AppRoute | null {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return { mode: "components", category: DEFAULT_CATEGORY };
  }

  if (segments[0] === "components") {
    if (segments.length === 1) {
      return { mode: "components", category: DEFAULT_CATEGORY };
    }

    if (segments.length === 2 && isCategoryValue(segments[1])) {
      return { mode: "components", category: segments[1] };
    }
  }

  if (segments[0] === "screens") {
    if (segments.length === 1) {
      return { mode: "screens", screenKey: null };
    }

    if (segments.length === 2 && isScreenKey(segments[1])) {
      return { mode: "screens", screenKey: segments[1] };
    }
  }

  return null;
}

function routeToPath(route: AppRoute) {
  if (route.mode === "components") {
    return `/components/${route.category}`;
  }

  return route.screenKey === null ? "/screens" : `/screens/${route.screenKey}`;
}

function getRouteFromLocation() {
  return (
    parseAppRoute(window.location.pathname) ?? {
      mode: "components",
      category: DEFAULT_CATEGORY,
    }
  );
}

function CategoryContent({
  activeCategory,
  category,
}: {
  activeCategory: CategoryValue;
  category: Category;
}) {
  const Component = category.component;

  useEffect(() => {
    if (category.value !== activeCategory) {
      return;
    }

    const resetScroll = () => window.scrollTo(0, 0);
    resetScroll();

    const frameId = window.requestAnimationFrame(resetScroll);
    const timeoutId = window.setTimeout(resetScroll, 0);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
    };
  }, [activeCategory, category.value]);

  return <Component />;
}

function App() {
  const [route, setRoute] = useState<AppRoute>(() => getRouteFromLocation());
  const [lastCategory, setLastCategory] = useState<CategoryValue>(() =>
    route.mode === "components" ? route.category : DEFAULT_CATEGORY,
  );
  const activeCategory =
    route.mode === "components" ? route.category : lastCategory;

  useEffect(() => {
    const normalizedPath = routeToPath(getRouteFromLocation());
    if (window.location.pathname !== normalizedPath) {
      window.history.replaceState(null, "", normalizedPath);
    }

    const handlePopState = () => {
      setRoute(getRouteFromLocation());
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (route.mode === "components") {
      setLastCategory(route.category);
    }
  }, [route]);

  function navigateToRoute(nextRoute: AppRoute) {
    const nextPath = routeToPath(nextRoute);

    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, "", nextPath);
    }

    setRoute(nextRoute);
  }

  function handleModeChange(value: unknown) {
    if (
      !Array.isArray(value) ||
      (value[0] !== "components" && value[0] !== "screens")
    ) {
      return;
    }

    const nextMode = value[0] as ViewMode;
    if (nextMode === route.mode) {
      return;
    }

    navigateToRoute(
      nextMode === "components"
        ? { mode: "components", category: lastCategory }
        : { mode: "screens", screenKey: null },
    );
  }

  function handleCategoryChange(value: unknown) {
    if (
      !isCategoryValue(value) ||
      (route.mode === "components" && value === route.category)
    ) {
      return;
    }

    navigateToRoute({ mode: "components", category: value });
  }

  function handleScreenChange(screenKey: ScreenKey | null) {
    navigateToRoute({ mode: "screens", screenKey });
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        <header className="grid grid-cols-[1fr_auto_1fr] items-center border-b p-4">
          <div aria-hidden="true" />
          <ToggleGroup value={[route.mode]} onValueChange={handleModeChange}>
            <ToggleGroupItem value="components">コンポーネント</ToggleGroupItem>
            <ToggleGroupItem value="screens">画面パターン</ToggleGroupItem>
          </ToggleGroup>
          {route.mode === "components" || route.screenKey === null ? (
            <div className="justify-self-end">
              <ThemeMenu />
            </div>
          ) : (
            <div aria-hidden="true" />
          )}
        </header>

        {route.mode === "components" ? (
          <main className="p-8">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
              <header className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  Base UI React Sample
                </span>
                <h1 className="text-2xl font-semibold text-foreground">
                  Component showcase
                </h1>
                <p className="text-sm text-muted-foreground">
                  @base-ui/react を shadcn CLI
                  経由でラップした全コンポーネントのサンプルです。
                </p>
              </header>

              <Tabs value={activeCategory} onValueChange={handleCategoryChange}>
                <TabsList className="flex h-auto flex-wrap justify-start gap-1 group-data-horizontal/tabs:h-auto">
                  {CATEGORIES.map((category) => (
                    <TabsTrigger key={category.value} value={category.value}>
                      {category.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
                <Suspense
                  fallback={
                    <p className="p-4 text-sm text-muted-foreground">
                      読み込み中...
                    </p>
                  }
                >
                  {CATEGORIES.map((category) => (
                    <TabsContent key={category.value} value={category.value}>
                      <CategoryContent
                        activeCategory={activeCategory}
                        category={category}
                      />
                    </TabsContent>
                  ))}
                </Suspense>
              </Tabs>
            </div>
          </main>
        ) : (
          <ScreensGallery
            activeKey={route.screenKey}
            onScreenChange={handleScreenChange}
          />
        )}
      </div>
      <Toaster />
    </TooltipProvider>
  );
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("root element not found");
}

createRoot(rootElement).render(
  <StrictMode>
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      storageKey="base-ui-react-sample-theme"
    >
      <App />
    </ThemeProvider>
  </StrictMode>,
);
