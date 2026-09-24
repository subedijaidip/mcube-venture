import type { LucideIcon } from "lucide-react";
import {
  Blocks,
  Rocket,
  Handshake,
  Globe2,
  ChartNoAxesCombined,
  MessagesSquare,
} from "lucide-react";

export type ServiceIconId =
  | "venture-building"
  | "go-to-market"
  | "venture-deals"
  | "market-entry"
  | "investment-strategy"
  | "mentorship";

const ICONS: Record<ServiceIconId, LucideIcon> = {
  "venture-building": Blocks,
  "go-to-market": Rocket,
  "venture-deals": Handshake,
  "market-entry": Globe2,
  "investment-strategy": ChartNoAxesCombined,
  mentorship: MessagesSquare,
};

type ServiceIconProps = {
  id: ServiceIconId;
  className?: string;
  size?: number;
  strokeWidth?: number;
};

export function ServiceIcon({
  id,
  className = "service-icon",
  size = 22,
  strokeWidth = 1.75,
}: ServiceIconProps) {
  const Icon = ICONS[id];
  return (
    <Icon
      className={className}
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
    />
  );
}
