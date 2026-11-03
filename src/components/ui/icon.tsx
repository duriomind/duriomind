import * as React from "react";
import {
  Globe,
  Terminal,
  Cpu,
  HeartPulse,
  Wrench,
  Store,
  Briefcase,
  ArrowRight,
  CheckSquare,
  CheckCircle2,
  CheckCircle,
  Users,
  LayoutGrid,
  Quote,
  ShieldCheck,
  Menu,
  X,
  Plus,
  Radio,
  FileCode2,
  Send,
  Sparkles,
  Layers,
  ChevronDown,
  MailCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: string;
  className?: string;
  size?: number;
}

const iconMap: Record<string, LucideIcon> = {
  web: Globe,
  terminal: Terminal,
  psychology: Cpu,
  ai: Sparkles,
  local_hospital: HeartPulse,
  home_repair_service: Wrench,
  storefront: Store,
  business_center: Briefcase,
  arrow_forward: ArrowRight,
  check_box: CheckSquare,
  check_circle: CheckCircle2,
  handshake: Users,
  view_quilt: LayoutGrid,
  format_quote: Quote,
  verified_user: ShieldCheck,
  menu: Menu,
  close: X,
  add: Plus,
  radio: Radio,
  code: FileCode2,
  send: Send,
  layers: Layers,
  expand_more: ChevronDown,
  mark_email_read: MailCheck,
};

export function Icon({ name, className, size = 18, ...props }: IconProps) {
  const IconComponent = iconMap[name.toLowerCase()];

  if (IconComponent) {
    return <IconComponent className={cn("shrink-0", className)} size={size} {...props} />;
  }

  // Fallback to Material Symbols ligature if not in Lucide map
  return (
    <span
      className={cn("material-symbols-outlined shrink-0 select-none", className)}
      style={{ fontSize: `${size}px` }}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
