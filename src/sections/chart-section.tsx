import { useRef } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useChartRepaint } from "@/hooks/use-chart-repaint";

const MONTHLY_SALES = [
  { month: "1月", sales: 4200, target: 4000 },
  { month: "2月", sales: 3800, target: 4000 },
  { month: "3月", sales: 5100, target: 4200 },
  { month: "4月", sales: 4700, target: 4200 },
  { month: "5月", sales: 6200, target: 4500 },
  { month: "6月", sales: 5900, target: 4500 },
];

const chartConfig = {
  sales: {
    label: "売上実績",
    color: "var(--chart-2)",
  },
  target: {
    label: "目標値",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig;

export default function ChartSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Recharts の初回ペイント欠落対策(詳細は useChartRepaint 参照)。
  useChartRepaint(containerRef);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Chart</CardTitle>
        <CardDescription>
          月ごとの売上実績を目標値と比較する棒グラフ
        </CardDescription>
      </CardHeader>
      <CardContent ref={containerRef}>
        <ChartContainer config={chartConfig}>
          <BarChart data={MONTHLY_SALES}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
            <Bar dataKey="target" fill="var(--color-target)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
