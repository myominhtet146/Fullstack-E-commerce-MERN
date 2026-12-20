import type { Product } from "@/types/products";
import type { ChartConfig } from "../ui/chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "../ui/chart";
import { PieChart, Pie, Cell } from "recharts";

interface CategoryChartProps {
  data: Product[];
}

function CategoryChart({ data }: CategoryChartProps) {
  const categoryCount = data.reduce<Record<string, number>>(
    (result, product) => {
      const category = product.category.trim();

      result[category] = (result[category] || 0) + 1;

      return result;
    },
    {},
  );

  const colors = ["#1411bb", "#4340dd", "#6664ed", "#8583ec", "#9f9de1"];

  const chartData = Object.entries(categoryCount).map(
    ([category, count], index) => ({
      category,
      categoryKey: `category${index}`,
      count,
      fill: colors[index % colors.length],
    }),
  );

  const chartConfig = chartData.reduce<ChartConfig>((config, item, index) => {
    config[item.categoryKey] = {
      label: item.category,
      color: colors[index % colors.length],
    };

    return config;
  }, {});

  return (
    <Card>
      <CardHeader>
        <CardTitle>Products by Category</CardTitle>
        <CardDescription>
          {" "}
          Distribution of products across categories
        </CardDescription>
      </CardHeader>
      <CardContent>
        {chartData.length === 0 ? (
          <div className="flex h-62.5 items-center justify-center text-sm text-muted-foreground">
            No category data available.
          </div>
        ) : (
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square max-h-62.5"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent nameKey="categoryKey" />}
              />

              <Pie
                data={chartData}
                dataKey="count"
                nameKey="categoryKey"
                stroke="0"
              >
                {chartData.map((item) => (
                  <Cell key={item.categoryKey} fill={item.fill} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
        )}

        <div className=" grid grid-cols-2 gap-2">
          {chartData.map((item) => (
            <div key={item.categoryKey} className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-sm"
                style={{ backgroundColor: item.fill }}
              />

              <span className="truncate text-sm text-slate-600">
                {item.category}
              </span>

              <span className="ml-auto text-sm font-semibold text-slate-900">
                {item.count}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default CategoryChart;
