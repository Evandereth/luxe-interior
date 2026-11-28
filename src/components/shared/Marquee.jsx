export default function Marquee({
  items,
  speed = 28,
  reverse = false,
  solid = false,
  size = "text-[58px] lg:text-[96px]",
  className = "bg-walnut py-6",
}) {
  const row = (k) => (
    <div key={k} aria-hidden={k > 0} className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className={`px-2 font-serif italic ${size} ${solid ? "text-[#f0d9a6]" : "text-outline-gold"}`}>{t}</span>
          <span className="px-6 text-3xl text-[#e3b876] lg:px-10">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div
        className="animate-marquee flex w-max"
        style={{ animationDuration: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}