import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "../ui/skeleton";
import type { LucideIcon } from "lucide-react";

interface DashoardCardProps {
  title: string;
  description?: string;
  iconColor?: string;
  iconBg?: string;
  icon : LucideIcon;
  isLoading: boolean;
  value: number;
}

function DashoardCard({
  title,
  description,
  iconColor = "text-blue-600",
  iconBg = "bg-blue-50",
  icon : Icon,
  isLoading,
  value,
}: DashoardCardProps) {
  return (
    <Card className="h-35 group overflow-hidden rounded-xl border border-slate-200 border-l-4 border-l-blue-500 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <CardContent className="flex min-h-10 items-center justify-between gap-4 p-5 sm:p-6">
        {/* Card Information */}
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h2 className="mt-2 text-lg font-bold tracking-tight text-slate-900 sm:text-2xl">
            {isLoading ? (
              <Skeleton className="w-8 h-14"/>
            ) : (
              value.toLocaleString()
            )}
          </h2>

          <p className="mt-2 text-xs font-medium text-emerald-600">
            {description || "Product statistics"}
          </p>
        </div>

        {/* Card Icon */}
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${iconBg}`}
        >
          <Icon className={`h-5 w-5 ${iconColor}`} />
        </div>
      </CardContent>
    </Card>
  );
}

export default DashoardCard;
