export default function FlowIllus() {
  const path = "M20,100 C100,40 220,160 300,100";
  return (
    <svg viewBox="0 0 320 200" id="flow">
      <path id="flowpath" d={path} fill="none" stroke="#e6dfd3" strokeWidth="1.5" opacity="0.5" />
      <circle cx="20" cy="100" r="8" fill="#cfc9dd" />
      <circle cx="300" cy="100" r="8" fill="#cfc9dd" />
      <circle
        r="5"
        fill="#e8b04b"
        style={{
          offsetPath: `path('${path}')`,
          animation: "travel 3s linear infinite",
        } as React.CSSProperties}
      />
      <circle
        r="5"
        fill="#e8b04b"
        style={{
          offsetPath: `path('${path}')`,
          animation: "travel 3s linear infinite",
          animationDelay: "-1.5s",
        } as React.CSSProperties}
      />
    </svg>
  );
}
