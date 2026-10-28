import type { ServiceFloat } from "@/lib/service-pages";

function FloatCards({ items }: { items: ServiceFloat[] }) {
  return (
    <ul className="svc-floats" aria-hidden="true">
      {items.map((card, i) => (
        <li key={card.label} className={`svc-float svc-float-${i + 1}`}>
          <span className="svc-float-label">{card.label}</span>
          <strong className={card.accent ? "up" : undefined}>{card.value}</strong>
          <small>{card.sub}</small>
        </li>
      ))}
    </ul>
  );
}

export function FunnelVisual({ floats }: { floats: ServiceFloat[] }) {
  return (
    <div className="svc-visual" aria-hidden="true">
      <svg className="svc-visual-svg" viewBox="0 0 500 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="vd-bar1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#497cff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#497cff" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="vd-bar2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#497cff" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#497cff" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="vd-bar3" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c9ff45" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#c9ff45" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="vd-bar4" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c9ff45" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#c9ff45" stopOpacity="0.55" />
          </linearGradient>
          <radialGradient id="vd-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c9ff45" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#c9ff45" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
          <line x1="0" y1="100" x2="500" y2="100" />
          <line x1="0" y1="200" x2="500" y2="200" />
          <line x1="0" y1="300" x2="500" y2="300" />
          <line x1="0" y1="400" x2="500" y2="400" />
        </g>
        <text x="60" y="80" fill="rgba(255,255,255,0.4)" fontSize="10" fontWeight="600" letterSpacing="0.14em">
          FUNDRAISING FUNNEL
        </text>
        <rect x="60" y="110" width="380" height="60" rx="8" fill="url(#vd-bar1)" />
        <text x="80" y="137" fill="#fff" fontSize="12" fontWeight="700">
          IDENTIFIED
        </text>
        <text x="80" y="155" fill="rgba(255,255,255,0.7)" fontSize="10">
          Target list of investors
        </text>
        <text x="420" y="145" fill="#fff" fontSize="16" fontWeight="700" textAnchor="end">
          100
        </text>
        <path d="M 250 170 L 250 195" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
        <rect x="100" y="200" width="300" height="60" rx="8" fill="url(#vd-bar2)" />
        <text x="120" y="227" fill="#fff" fontSize="12" fontWeight="700">
          FIRST MEETINGS
        </text>
        <text x="120" y="245" fill="rgba(255,255,255,0.65)" fontSize="10">
          After initial outreach
        </text>
        <text x="380" y="235" fill="#fff" fontSize="16" fontWeight="700" textAnchor="end">
          30
        </text>
        <path d="M 250 260 L 250 285" stroke="rgba(201,255,69,0.3)" strokeWidth="2" />
        <rect x="140" y="290" width="220" height="60" rx="8" fill="url(#vd-bar3)" />
        <text x="160" y="317" fill="#07152f" fontSize="12" fontWeight="700">
          DILIGENCE
        </text>
        <text x="160" y="335" fill="rgba(7,21,47,0.7)" fontSize="10">
          Deep conversations
        </text>
        <text x="340" y="325" fill="#07152f" fontSize="16" fontWeight="700" textAnchor="end">
          10
        </text>
        <path d="M 250 350 L 250 375" stroke="rgba(201,255,69,0.5)" strokeWidth="2" />
        <rect x="170" y="380" width="160" height="60" rx="8" fill="url(#vd-bar4)" />
        <text x="190" y="407" fill="#07152f" fontSize="12" fontWeight="700">
          TERM SHEETS
        </text>
        <text x="190" y="425" fill="rgba(7,21,47,0.7)" fontSize="10">
          Serious interest
        </text>
        <text x="310" y="415" fill="#07152f" fontSize="16" fontWeight="700" textAnchor="end">
          3
        </text>
        <circle cx="250" cy="490" r="24" fill="url(#vd-glow)" />
        <circle cx="250" cy="490" r="14" fill="#c9ff45" />
        <text x="250" y="494" fill="#07152f" fontSize="11" fontWeight="800" textAnchor="middle">
          1
        </text>
        <text
          x="250"
          y="535"
          fill="rgba(255,255,255,0.5)"
          fontSize="10"
          fontWeight="700"
          letterSpacing="0.14em"
          textAnchor="middle"
        >
          CLOSED ROUND
        </text>
      </svg>
      <FloatCards items={floats} />
    </div>
  );
}

export function PortfolioVisual({ floats }: { floats: ServiceFloat[] }) {
  return (
    <div className="svc-visual" aria-hidden="true">
      <svg className="svc-visual-svg" viewBox="0 0 500 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="is-alloc1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c9ff45" />
            <stop offset="100%" stopColor="#a8d636" />
          </linearGradient>
          <linearGradient id="is-alloc2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#497cff" />
            <stop offset="100%" stopColor="#2f5ed4" />
          </linearGradient>
          <linearGradient id="is-alloc3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4A6B8A" />
            <stop offset="100%" stopColor="#2D4462" />
          </linearGradient>
          <linearGradient id="is-alloc4" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#718096" />
            <stop offset="100%" stopColor="#4A5568" />
          </linearGradient>
          <radialGradient id="is-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c9ff45" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#c9ff45" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
          <line x1="0" y1="100" x2="500" y2="100" />
          <line x1="0" y1="200" x2="500" y2="200" />
          <line x1="0" y1="300" x2="500" y2="300" />
          <line x1="0" y1="400" x2="500" y2="400" />
          <line x1="0" y1="500" x2="500" y2="500" />
        </g>
        <text x="40" y="40" fill="rgba(255,255,255,0.4)" fontSize="10" fontWeight="600" letterSpacing="0.14em">
          PORTFOLIO THESIS · NEPAL
        </text>
        <text x="40" y="90" fill="rgba(255,255,255,0.7)" fontSize="11" fontWeight="600">
          Consumer tech
        </text>
        <rect x="40" y="100" width="380" height="34" rx="6" fill="rgba(201,255,69,0.15)" />
        <rect x="40" y="100" width="285" height="34" rx="6" fill="url(#is-alloc1)" />
        <text x="410" y="122" fill="#c9ff45" fontSize="12" fontWeight="700" textAnchor="end">
          45%
        </text>
        <text x="40" y="175" fill="rgba(255,255,255,0.7)" fontSize="11" fontWeight="600">
          Healthtech
        </text>
        <rect x="40" y="185" width="380" height="34" rx="6" fill="rgba(73,124,255,0.15)" />
        <rect x="40" y="185" width="228" height="34" rx="6" fill="url(#is-alloc2)" />
        <text x="410" y="207" fill="#7ea0ff" fontSize="12" fontWeight="700" textAnchor="end">
          30%
        </text>
        <text x="40" y="260" fill="rgba(255,255,255,0.7)" fontSize="11" fontWeight="600">
          Fintech
        </text>
        <rect x="40" y="270" width="380" height="34" rx="6" fill="rgba(74,107,138,0.2)" />
        <rect x="40" y="270" width="152" height="34" rx="6" fill="url(#is-alloc3)" />
        <text x="410" y="292" fill="#8DA4BC" fontSize="12" fontWeight="700" textAnchor="end">
          15%
        </text>
        <text x="40" y="345" fill="rgba(255,255,255,0.7)" fontSize="11" fontWeight="600">
          Others
        </text>
        <rect x="40" y="355" width="380" height="34" rx="6" fill="rgba(113,128,150,0.15)" />
        <rect x="40" y="355" width="76" height="34" rx="6" fill="url(#is-alloc4)" />
        <text x="410" y="377" fill="#A0AEC0" fontSize="12" fontWeight="700" textAnchor="end">
          10%
        </text>
        <line x1="40" y1="420" x2="460" y2="420" stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
        <text x="40" y="445" fill="rgba(255,255,255,0.5)" fontSize="10" fontWeight="600" letterSpacing="0.05em">
          TARGET IRR
        </text>
        <text x="40" y="465" fill="#c9ff45" fontSize="16" fontWeight="700">
          18–24%
        </text>
        <text x="200" y="445" fill="rgba(255,255,255,0.5)" fontSize="10" fontWeight="600" letterSpacing="0.05em">
          HOLD PERIOD
        </text>
        <text x="200" y="465" fill="#fff" fontSize="16" fontWeight="700">
          5–7 yrs
        </text>
        <text x="360" y="445" fill="rgba(255,255,255,0.5)" fontSize="10" fontWeight="600" letterSpacing="0.05em">
          TICKET SIZE
        </text>
        <text x="360" y="465" fill="#fff" fontSize="16" fontWeight="700">
          Rs 50L+
        </text>
        <text x="40" y="510" fill="rgba(201,255,69,0.55)" fontSize="10" fontWeight="700" letterSpacing="0.08em">
          → THESIS DRIVES DEAL SELECTION, NOT THE OTHER WAY AROUND
        </text>
        <circle cx="420" cy="530" r="4" fill="#c9ff45" />
        <circle cx="420" cy="530" r="12" fill="url(#is-glow)" />
      </svg>
      <FloatCards items={floats} />
    </div>
  );
}
