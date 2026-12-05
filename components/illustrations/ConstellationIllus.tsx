// Chapitre 01 — le mentorat : le mentor (point doré) transmet aux autres.
// Des petites lueurs partent du mentor et descendent le long des liens,
// le mentor pulse doucement et les autres points s'allument à tour de rôle.
const FLOWS = [
  { d: "M160,60 L80,140 L160,220", delay: "0s" },
  { d: "M160,60 L240,140 L160,220", delay: "-2s" },
  { d: "M80,140 L240,140", delay: "-1s", soft: true },
];

export default function ConstellationIllus() {
  return (
    <svg viewBox="0 0 320 280" id="constellation">
      <g stroke="#e6dfd3" strokeWidth="1" opacity="0.5">
        <line x1="160" y1="60" x2="80" y2="140" />
        <line x1="160" y1="60" x2="240" y2="140" />
        <line x1="80" y1="140" x2="160" y2="220" />
        <line x1="240" y1="140" x2="160" y2="220" />
        <line x1="80" y1="140" x2="240" y2="140" />
      </g>

      {/* Lueurs qui voyagent le long des liens */}
      {FLOWS.map((f) => (
        <circle
          key={f.d}
          className={`mentor-flow${f.soft ? " mentor-flow--soft" : ""}`}
          r={f.soft ? 2.5 : 3.5}
          fill="#e8b04b"
          style={{ offsetPath: `path('${f.d}')`, animationDelay: f.delay }}
        />
      ))}

      {/* Halo du mentor */}
      <circle className="mentor-halo" cx="160" cy="60" r="10" fill="none" stroke="#e8b04b" strokeWidth="1.5" />
      <circle cx="160" cy="60" r="10" fill="#e8b04b" />

      <circle className="mentee mentee--1" cx="80" cy="140" r="7" fill="#cfc9dd" />
      <circle className="mentee mentee--2" cx="240" cy="140" r="7" fill="#cfc9dd" />
      <circle className="mentee mentee--3" cx="160" cy="220" r="7" fill="#cfc9dd" />
    </svg>
  );
}
