import { TrendingUp, LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  iconTone?: "default" | "success";
  topLabel?: string;
  topLabelTone?: "neutral" | "success" | "badge-success";
  variant?: "default" | "primary";
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  iconTone = "default",
  topLabel,
  topLabelTone = "success",
  variant = "default",
}: StatCardProps) {
  return (
    <Card
      className={cn(
        "w-full gap-0 rounded-xl px-5 py-5 ring-0 transition-all",
        variant === "primary"
          ? "border border-transparent bg-primary-1 text-white shadow-(--shadow-stat-card-primary)"
          : "border border-primary-3 bg-secondary-1 text-text-1 shadow-(--shadow-stat-card)",
      )}
    >
      <div className="mb-6 flex items-start justify-between">
        <span
          className={cn(
            "flex size-10 items-center justify-center rounded-xl",
            variant === "primary"
              ? "bg-white/20 text-white"
              : iconTone === "success"
                ? "bg-accent-3 text-accent-1"
                : "bg-primary-3 text-primary-2",
          )}
        >
          <Icon className="h-4.5 w-5" strokeWidth={2.1} />
        </span>

        {variant === "primary" ? (
          <TrendingUp className="size-5 text-white/55" strokeWidth={1.8} />
        ) : topLabel ? (
          <span
            className={cn(
              "text-sm font-semibold",
              topLabelTone === "badge-success"
                ? "rounded-full bg-accent-1 px-3 py-1 text-[12px] uppercase tracking-[0.08em] text-white"
                : topLabelTone === "success"
                  ? "text-accent-1"
                  : "text-text-2",
            )}
          >
            {topLabel}
          </span>
        ) : null}
      </div>

      <p
        className={cn(
          "text-[14px] font-medium leading-5",
          variant === "primary" ? "text-white/75" : "text-text-1",
        )}
      >
        {title}
      </p>

      <h3 className="mt-2 text-[30px] font-bold leading-none tracking-[-0.02em]">
        {variant === "primary" ? `$${value}` : value}
      </h3>
    </Card>
  );
}
