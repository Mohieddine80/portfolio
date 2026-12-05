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
      <circle cx="160" cy="60" r="10" fill="#e8b04b" />
      <circle cx="80" cy="140" r="7" fill="#cfc9dd" />
      <circle cx="240" cy="140" r="7" fill="#cfc9dd" />
      <circle cx="160" cy="220" r="7" fill="#cfc9dd" />
    </svg>
  );
}
