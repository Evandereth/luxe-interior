import { ArrowUp } from "./Icons";
import { logoLight } from "../imageAssets";

export default function Footer() {
  return (
    <footer className="bg-walnut px-6 pb-9 pt-20 text-[15px] leading-loose text-[#bba98f] lg:px-20">
      <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-16">
        <div>
          <img src={logoLight} alt="Élan Luxe Interiors" className="h-20 w-auto" />
          <p className="mt-5 max-w-xs">Luxurious interiors, designed with intention and delivered with care.</p>
        </div>
        {[
          { h: "Studio", items: ["About", "Services", "Portfolio", "Process"] },
          { h: "Contact", items: ["hello@elanluxe.com", "+234 000 000 0000", "By appointment"] },
          { h: "Follow", items: ["Instagram", "Pinterest", "WhatsApp"] },
        ].map((col) => (
          <div key={col.h}>
            <h5 className="mb-2 font-serif text-xl text-[#f3eadb]">{col.h}</h5>
            <ul>
              {col.items.map((i) => (
                <li key={i}><a href="#" className="transition-colors duration-300 hover:text-[#f3eadb]">{i}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#53422f] pt-6 text-[13px] text-[#8e7c65] sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} Élan Luxe Interiors</span>
        <a href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-[#f3eadb]">
          Back to top
          <ArrowUp width={16} height={16} className="transition-transform duration-500 group-hover:-translate-y-1" />
        </a>
      </div>
    </footer>
  );
}