"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

const cn = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");
const SPRING_SOFT = { type: "spring", stiffness: 240, damping: 30 } as const;
const SPRING_SETTLE = { type: "spring", stiffness: 380, damping: 32 } as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// A list item that rises in after `delay`, one step per index.
const riseIn = (i: number, delay = 0) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: delay + i * 0.05, duration: 0.4, ease: EASE_OUT },
});

export interface NavItem {
  label: string;
  href: string;
}

export interface NavCta {
  label: string;
  href: string;
}

export interface LiquidGlassNavbarProps {
  logo: ReactNode;
  items: NavItem[];
  cta?: NavCta;
  ctas?: NavCta[];
  className?: string;
  /** Render inside an existing header instead of the fixed floating shell. */
  embedded?: boolean;
  /** Colour treatment for light or dark pages. */
  theme?: "light" | "dark";
  /** Replaces the default max width of the pill (Tailwind class). */
  widthClass?: string;
  /** Replaces the desktop link-list classes (Tailwind classes). */
  itemsClassName?: string;
  /** Replaces the breakpoint class that hides the mobile menu button. */
  menuClassName?: string;
  /** Destination for the logo link. */
  logoHref?: string;
  /** Marks the current page/section. */
  activeHref?: string;
}

const THEME = {
  light: {
    logo: "text-slate-900",
    surface:
      "border-white/60 bg-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_8px_32px_-8px_rgba(15,23,42,0.25)]",
    topLine: "via-white",
    text: "text-slate-900/70 hover:text-slate-900",
    activeText: "text-slate-900",
    lens: "border-white/70 bg-white/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_8px_32px_-8px_rgba(15,23,42,0.25)]",
    menuItem: "text-slate-900 hover:bg-white/40",
    cta: "bg-blue-600 text-white hover:bg-blue-700",
    mobileCta: "bg-slate-900 text-white",
  },
  dark: {
    logo: "text-[#f1efea]",
    surface:
      "border-white/[0.12] bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_8px_32px_-8px_rgba(0,0,0,0.6)]",
    topLine: "via-white/40",
    text: "text-white/60 hover:text-white",
    activeText: "text-white",
    lens: "border-white/[0.15] bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_8px_32px_-8px_rgba(0,0,0,0.6)]",
    menuItem: "text-white hover:bg-white/10",
    cta: "bg-white text-slate-900 hover:bg-white/90",
    mobileCta: "bg-white text-slate-900",
  },
} as const;

// Two lines that cross into an X.
function MenuIcon({ isOpen }: { isOpen: boolean }) {
  const line = "absolute left-0 h-0.5 w-full rounded-full bg-current";
  return (
    <span className="relative block h-3 w-4.5" aria-hidden>
      <motion.span className={line} initial={false} transition={SPRING_SETTLE}
        animate={isOpen ? { top: "50%", y: "-50%", rotate: 45 } : { top: "0%", y: "0%", rotate: 0 }} />
      <motion.span className={line} initial={false} transition={SPRING_SETTLE}
        animate={isOpen ? { top: "50%", y: "-50%", rotate: -45 } : { top: "100%", y: "-100%", rotate: 0 }} />
    </span>
  );
}

// Liquid glass: a frosted pill that blurs and brightens whatever scrolls beneath it, with a lit rim,
// and a smaller glass lens that glides under the hovered link. On phones it opens into a full glass menu.
export function LiquidGlassNavbar({
  logo,
  items,
  cta,
  ctas,
  className,
  embedded = false,
  theme = "light",
  widthClass = "max-w-3xl",
  itemsClassName = "hidden min-w-0 items-center overflow-x-auto lg:flex",
  menuClassName = "lg:hidden",
  logoHref = "#top",
  activeHref,
}: LiquidGlassNavbarProps) {
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const t = THEME[theme];
  const actions = ctas ?? (cta ? [cta] : []);

  // Lock page scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  // Blurred backdrop behind the open mobile menu. Fades in on open and out on close.
  const backdrop = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="menu-backdrop"
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={() => setIsOpen(false)}
          className={cn("fixed inset-0 z-40 bg-black/50 backdrop-blur-md", menuClassName)}
        />
      )}
    </AnimatePresence>
  );

  const nav = (
    <motion.nav
      aria-label="Main"
      initial={{ opacity: 0, y: -16, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={SPRING_SOFT}
      className={cn(
        "relative z-50 mx-auto w-full rounded-[2rem] border backdrop-blur-2xl backdrop-saturate-200",
        widthClass,
        t.surface,
        embedded && className,
      )}
    >
      <span aria-hidden className={cn("absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent to-transparent", t.topLine)} />
      <div className="flex h-14 items-center justify-between gap-3 pr-2 pl-5">
        <a href={logoHref} aria-label="Home" className={t.logo}>
          {logo}
        </a>
        <ul className={cn(itemsClassName)} onMouseLeave={() => setHovered(null)}>
          {items.map((item, index) => (
            <motion.li key={item.label} {...riseIn(index, 0.2)} className="shrink-0">
              <a
                href={item.href}
                onMouseEnter={() => setHovered(item.label)}
                onFocus={() => setHovered(item.label)}
                className={cn(
                  "relative z-0 flex h-9 items-center px-3.5 text-sm font-medium transition-colors duration-200 outline-none",
                  t.text,
                  (hovered === item.label || activeHref === item.href) && t.activeText,
                )}
              >
                {hovered === item.label && (
                  <motion.span
                    layoutId={`${id}-lens`}
                    transition={SPRING_SETTLE}
                    className={cn("absolute inset-0 -z-10 rounded-full border", t.lens)}
                  />
                )}
                {item.label}
              </a>
            </motion.li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          {actions.map((action) => (
            <a
              key={action.label}
              href={action.href}
              className={cn("hidden h-9 items-center rounded-full px-4 text-sm font-semibold transition-colors lg:inline-flex", t.cta)}
            >
              {action.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className={cn("inline-flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50", menuClassName, t.logo)}
          >
            <MenuIcon isOpen={isOpen} />
          </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={SPRING_SOFT}
            className={cn("absolute left-0 right-0 top-full z-50 mt-2", menuClassName)}
            style={{ minWidth: '100%' }}
          >
            <div className={cn("rounded-[2rem] border backdrop-blur-2xl backdrop-saturate-200 p-3", t.surface)}>
              <ul className="flex flex-col gap-1">
                {items.map((item, index) => (
                  <motion.li key={item.label} {...riseIn(index, 0.08)}>
                    <a
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn("flex h-12 items-center rounded-2xl px-4 text-lg font-medium transition-colors", t.menuItem)}
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
                {actions.map((action, actionIndex) => (
                  <motion.li key={action.label} {...riseIn(items.length + actionIndex, 0.08)} className="pt-1">
                    <a
                      href={action.href}
                      onClick={() => setIsOpen(false)}
                      className={cn("flex h-12 w-full items-center justify-center rounded-full text-base font-semibold", t.mobileCta)}
                    >
                      {action.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );

  if (embedded) {
    return (
      <MotionConfig reducedMotion="user">
        {backdrop}
        {nav}
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      {backdrop}
      <header className={cn("fixed inset-x-0 top-4 z-50 flex justify-center px-3", className)}>
        {nav}
      </header>
    </MotionConfig>
  );
}

export default LiquidGlassNavbar;
