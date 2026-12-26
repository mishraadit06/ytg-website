import {
  BadgeCheck,
  Briefcase,
  Building2,
  Calculator,
  FileCheck2,
  FileText,
  Percent,
  Receipt,
  Utensils,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

const iconMap = {
  FileText,
  Receipt,
  FileCheck2,
  Percent,
  Building2,
  Utensils,
  BadgeCheck,
  Briefcase,
  Calculator,
} as const;

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  const Icon = iconMap[name] ?? FileText;
  return <Icon className={className} aria-hidden="true" />;
}
