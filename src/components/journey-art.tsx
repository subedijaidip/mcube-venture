import type { LucideIcon } from "lucide-react";
import {
  Handshake,
  MessageCircle,
  Presentation,
  Target,
  Rocket,
  Lightbulb,
  TrendingUp,
  Coins,
} from "lucide-react";

export type JourneyArtId = "onboarding" | "strategy" | "build" | "growth";

const ART: Record<JourneyArtId, [LucideIcon, LucideIcon]> = {
  onboarding: [Handshake, MessageCircle],
  strategy: [Presentation, Target],
  build: [Rocket, Lightbulb],
  growth: [TrendingUp, Coins],
};

export function JourneyArt({ id }: { id: JourneyArtId }) {
  const [Main, Accent] = ART[id];
  return (
    <span className="journey-art" aria-hidden="true">
      <span className="journey-art-blob" />
      <Main className="journey-art-main" size={58} strokeWidth={1.25} />
      <span className="journey-art-badge">
        <Accent size={18} strokeWidth={1.6} />
      </span>
    </span>
  );
}
