import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SCREEN_REGISTRY, type ScreenKey } from "./registry";

function ScreenLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <p className="text-sm text-muted-foreground">読み込み中...</p>
    </div>
  );
}

interface ScreensGalleryProps {
  activeKey: ScreenKey | null;
  onScreenChange: (key: ScreenKey | null) => void;
}

export function ScreensGallery({
  activeKey,
  onScreenChange,
}: ScreensGalleryProps) {
  const activeScreen = SCREEN_REGISTRY.find(
    (screen) => screen.key === activeKey,
  );
  if (activeScreen) {
    const ActiveComponent = activeScreen.component;
    return (
      <Suspense fallback={<ScreenLoadingFallback />}>
        <ActiveComponent
          onBack={() => onScreenChange(null)}
          onNavigate={(key) => onScreenChange(key)}
        />
      </Suspense>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-8">
      <header className="flex flex-col gap-1">
        <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Screen Patterns
        </span>
        <h2 className="text-2xl font-semibold text-foreground">画面パターン</h2>
        <p className="text-sm text-muted-foreground">
          コンポーネントを組み合わせた、実際のシステムで使われる画面の実例です。
        </p>
      </header>

      {SCREEN_REGISTRY.length === 0 ? (
        <p className="text-sm text-muted-foreground">準備中です。</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {SCREEN_REGISTRY.map((screen) => (
            <Card key={screen.key}>
              <CardHeader>
                <CardTitle>{screen.title}</CardTitle>
                <CardDescription>{screen.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button onClick={() => onScreenChange(screen.key)}>開く</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
