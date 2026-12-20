import type { Product } from "@/types/products";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltipContent,
  type ChartConfig,
} from "../ui/chart";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

interface ProductChartProps {
  data: Product[];
}

function ProductChart({ data }: ProductChartProps) {
  const monthMap: { [month: string]: number } = {};
  // {["Sep : 16"] : 10}

  for (const product of data) {
    const month = new Date(product.createdAt).toLocaleString("default", {
      month: "short",
      day: "2-digit",
    });
    if (!monthMap[month]) monthMap[month] = 0;
    monthMap[month]++;
  }

  const chartData = Object.entries(monthMap).map(([month, count]) => ({
    month,
    count,
  }));

  const chartConfig = {
    date: {
      label: "Date",
      color: "#2563eb",
    },
    count: {
      label: "Count",
      color: "#60a5fa",
    },
  } satisfies ChartConfig;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Added per Month</CardTitle>
        <CardDescription>See your product count rate with funcy chart.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-80 w-full mt-2">
          <AreaChart data={chartData} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis dataKey={"month"} />
            <YAxis />
            <Tooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Area
              dataKey={"count"}
              type={"monotone"}
              fill="var(--color-count)"
              stroke="#2563eb"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export default ProductChart;
