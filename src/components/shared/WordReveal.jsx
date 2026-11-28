import useInView from "../../hooks/useInView";

export default function WordReveal({ text, className = "", step = 55, delay = 0, run }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const on = run ?? inView;

  return (
    <span ref={ref} className={`block ${className}`}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="mr-[0.25em] -mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
          <span
            className="inline-block transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: on ? "translateY(0)" : "translateY(115%)",
              transitionDelay: `${delay + i * step}ms`,
            }}
          >
            {w}
          </span>
        </span>
      ))}
    </span>
  );
}