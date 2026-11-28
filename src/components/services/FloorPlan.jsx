import useInView from "../../hooks/useInView";

export default function FloorPlan() {
  const [ref, inView] = useInView({ threshold: 0.35 });

  const draw = (delay = 0, dur = 2) => ({
    strokeDasharray: 1,
    strokeDashoffset: inView ? 0 : 1,
    transition: `stroke-dashoffset ${dur}s ease ${delay}s`,
  });
  const fade = (delay) => ({
    opacity: inView ? 1 : 0,
    transition: `opacity 1s ease ${delay}s`,
  });

  return (
    <div ref={ref} className="border border-hair bg-[#fbf7ef] p-3 lg:p-6">
      <svg viewBox="0 0 330 250" className="w-full" role="img" aria-label="Sample floor plan">
        {/* Outer walls */}
        <path pathLength="1" d="M22 20H308V210H22Z" fill="none" stroke="#3a2d24" strokeWidth="3" style={draw(0, 2.2)} />
        {/* Inner walls (with door gaps) */}
        <g fill="none" stroke="#3a2d24" strokeWidth="2">
          {["M150 20V70", "M150 96V120H124", "M96 120H22", "M150 120H210V170", "M210 192V210", "M210 150H308"].map((d) => (
            <path key={d} pathLength="1" d={d} style={draw(1.2, 1.4)} />
          ))}
        </g>
        {/* Door swings */}
        <g fill="none" stroke="#9a6c3a" strokeWidth="1" style={fade(2.2)}>
          <path d="M150 96a26 26 0 0 0 -26 24M210 192a22 22 0 0 1 22 -22" />
        </g>
        {/* Furniture */}
        <g fill="#efe6d6" stroke="#3a2d24" strokeWidth="1.2" style={fade(2.6)}>
          <rect x="34" y="34" width="72" height="62" />
          <rect x="38" y="138" width="86" height="34" rx="6" />
          <rect x="38" y="176" width="44" height="22" rx="4" />
          <circle cx="100" cy="190" r="12" />
          <rect x="224" y="34" width="72" height="26" />
          <rect x="224" y="76" width="72" height="30" rx="3" />
          <circle cx="260" cy="180" r="16" />
          <rect x="164" y="34" width="34" height="76" rx="3" />
        </g>
        {/* Dimension line */}
        <g stroke="#9a6c3a" strokeWidth=".9" fill="none" style={fade(3)}>
          <path d="M22 232H308M22 227v10M308 227v10" />
        </g>
        {/* Labels */}
        <g fontFamily="DM Sans" fontSize="9.5" fill="#7e7064" textAnchor="middle" style={fade(3.2)}>
          <text x="165" y="246">8.40 m</text>
          <text x="70" y="108">Bedroom</text>
          <text x="81" y="162">Living</text>
          <text x="260" y="130">Kitchen</text>
          <text x="236" y="206">Dining</text>
        </g>
      </svg>
    </div>
  );
}