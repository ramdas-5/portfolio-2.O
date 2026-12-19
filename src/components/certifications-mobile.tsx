import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export type CertificationItem = {
  title: string;
  image: string;
  href?: string;
  fit?: "cover" | "contain";
};

/**
 * Phone layout for Certification & Resume. The desktop BounceCards fan is
 * built for a 1000px stage; on phones a simple 2-column grid keeps every
 * certificate readable, and tapping one opens it full-screen.
 */
export default function CertificationsMobile({ items }: { items: CertificationItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (openIndex === null) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenIndex(null);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [openIndex]);

  const active = openIndex !== null ? items[openIndex] : null;

  return (
    <div className="w-full px-6">
      <div className="grid grid-cols-2 gap-4">
        {items.map((item, index) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setOpenIndex(index)}
            className="group flex flex-col overflow-hidden rounded-2xl border-[3px] border-white/90 bg-[#1c1a22] text-left shadow-[0_10px_28px_-10px_rgba(0,0,0,0.6)]"
          >
            <span
              className="flex aspect-square w-full items-center justify-center overflow-hidden"
              style={{ background: item.fit === "contain" ? "#26222e" : "#111110" }}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                draggable={false}
                className={`h-full w-full ${item.fit === "contain" ? "object-contain p-2" : "object-cover"}`}
              />
            </span>
            <span className="px-3 py-2.5 text-[13px] font-semibold leading-tight text-[#f1efea]">
              {item.title}
            </span>
          </button>
        ))}
      </div>

      {active &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${active.title} full view`}
            onClick={() => setOpenIndex(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(null)}
              aria-label="Close full view"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white/80"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <img
              src={active.image}
              alt={active.title}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[82vh] max-w-full object-contain"
            />
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-base font-medium text-white/80">
              {active.title}
            </p>
          </div>,
          document.body
        )}
    </div>
  );
}
