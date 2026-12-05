export default function CombatIllus() {
  return (
    <svg viewBox="0 0 320 280" id="combat">
      <line x1="60" y1="60" x2="260" y2="220" stroke="#e8b04b" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
      <line x1="260" y1="60" x2="60" y2="220" stroke="#cfc9dd" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      <circle cx="160" cy="140" r="22" fill="none" stroke="#e8b04b" strokeWidth="1" className="ring" />
      <circle cx="160" cy="140" r="6" fill="#e8b04b" />
    </svg>
  );
}
