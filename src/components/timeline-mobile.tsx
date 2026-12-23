import { Satin } from "./satin";

type JourneyItem = {
  id: string;
  year: string;
  month?: string;
  label?: string;
  content: string;
};

export type TimelineMobileProps = {
  title?: string;
  periodLabel?: string;
  textColor?: string;
  mutedTextColor?: string;
  activeColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  items: JourneyItem[];
};

/**
 * Simple vertical timeline for phones. The desktop Timeline slides sideways
 * on a 800vw track and breaks on small screens, so phones get this instead.
 */
export default function TimelineMobile({
  title = "Academic Journey",
  periodLabel = "",
  textColor = "#f1efea",
  mutedTextColor = "rgba(241, 239, 234, 0.55)",
  activeColor = "#ff8a3d",
  imageUrl,
  imageAlt = "",
  items,
}: TimelineMobileProps) {
  return (
    <div id="journey-mobile" className="w-full px-6" style={{ color: textColor }}>
      <div className="mb-8 overflow-hidden rounded-2xl border border-white/10 bg-transparent">
        {imageUrl ? (
          <div className="aspect-[4/5] w-full">
            <Satin src={imageUrl} alt={imageAlt} gather={0.6} sheen={0.8} />
          </div>
        ) : null}
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-4">
          <h3 className="text-xl font-semibold leading-tight">{title}</h3>
          {periodLabel ? (
            <p className="text-xs font-medium uppercase tracking-[0.18em]" style={{ color: mutedTextColor }}>
              {periodLabel}
            </p>
          ) : null}
        </div>
      </div>

      <ol className="relative ml-1.5 space-y-8 border-l pl-6" style={{ borderColor: "rgba(255,255,255,0.16)" }}>
        {items.map((item) => (
          <li key={item.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2"
              style={{ borderColor: activeColor, background: "#111110" }}
            />
            <p className="text-sm font-semibold uppercase tracking-[0.14em]" style={{ color: activeColor }}>
              {item.label ?? `${item.year} ${item.month ?? ""}`}
            </p>
            <p className="mt-1.5 text-[15px] leading-relaxed" style={{ color: textColor }}>
              {item.content}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
