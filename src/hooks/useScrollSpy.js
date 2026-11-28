import { useEffect, useState } from "react";

export default function useScrollSpy(ids, offset = 180) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: `-${offset}px 0px -55% 0px` }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids, offset]);

  return active;
}