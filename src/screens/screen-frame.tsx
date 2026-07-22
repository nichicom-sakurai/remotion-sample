import { ArrowLeftIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface ScreenFrameProps {
  onBack: () => void;
  children: ReactNode;
}

export function ScreenFrame({ onBack, children }: ScreenFrameProps) {
  return (
    <div className="fixed inset-0 z-20 overflow-y-auto bg-background">
      <Button
        variant="ghost"
        size="sm"
        onClick={onBack}
        className="absolute top-4 left-4 z-10"
      >
        <ArrowLeftIcon data-icon="inline-start" />
        ギャラリーに戻る
      </Button>
      {children}
    </div>
  );
}
