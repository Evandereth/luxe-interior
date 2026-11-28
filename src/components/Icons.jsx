const base = {
  width: 22, height: 22, viewBox: "0 0 24 24", fill: "none",
  stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round",
};

export const ArrowLeft = (p) => (<svg {...base} {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>);
export const ArrowRight = (p) => (<svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const ArrowUp = (p) => (<svg {...base} {...p}><path d="M12 19V5M6 11l6-6 6 6" /></svg>);
export const ArrowUpRight = (p) => (<svg {...base} {...p}><path d="M7 17L17 7M8 7h9v9" /></svg>);
export const MenuIcon = (p) => (<svg {...base} {...p}><path d="M4 8h16M4 16h16" /></svg>);
export const CloseIcon = (p) => (<svg {...base} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const DragIcon = (p) => (<svg {...base} {...p}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></svg>);
export const WineIcon = (p) => (<svg {...base} {...p}><path d="M8 3h8l-1 7a3 3 0 0 1-6 0L8 3zM12 13v8M9 21h6" /></svg>);
export const HotelIcon = (p) => (<svg {...base} {...p}><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M9 21v-4h6v4M9 8h2M13 8h2M9 12h2M13 12h2" /></svg>);
export const BagIcon = (p) => (<svg {...base} {...p}><path d="M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 0 1 6 0v2" /></svg>);
export const BriefcaseIcon = (p) => (<svg {...base} {...p}><path d="M4 8h16v11H4zM9 8V6h6v2M4 13h16" /></svg>);
export const SparkIcon = (p) => (<svg {...base} {...p}><path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3zM18 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" /></svg>);


export const PlusIcon = ({ open, ...p }) => (
  <svg {...base} width={28} height={28} {...p}>
    <path d="M5 12h14" />
    <path
      d="M12 5v14"
      style={{
        transformOrigin: "center",
        transformBox: "fill-box",
        transform: open ? "scaleY(0)" : "scaleY(1)",
        transition: "transform .5s cubic-bezier(.22,1,.36,1)",
      }}
    />
  </svg>
);

export const CheckIcon = (p) => (
  <svg {...base} {...p}>
    <path
      d="M5 12.5l4.5 4.5L19 7.5"
      className="animate-draw"
      style={{ strokeDasharray: 30, strokeDashoffset: 30 }}
    />
  </svg>
);