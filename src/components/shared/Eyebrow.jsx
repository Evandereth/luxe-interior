export default function Eyebrow({ children, light = false, center = false, className = "" }) {
  return (
    <div
      className={`flex items-center gap-3 text-xs tracking-[0.14em] ${center ? "justify-center" : ""} ${
        light ? "text-[#e8c98e]" : "text-bronze"
      } ${className}`}
    >
      <span className={`h-px w-9 ${light ? "bg-[#e8c98e]" : "bg-[#b98a52]"}`} />
      {String(children).toUpperCase()}
    </div>
  );
}