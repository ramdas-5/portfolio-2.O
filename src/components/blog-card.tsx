import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export interface GlassBlogCardProps {
  /** Where the card links to (usually `/blog/:slug`). */
  href?: string;
  title?: string;
  excerpt?: string;
  image?: string;
  author?: {
    name: string;
    avatar?: string;
  };
  date?: string;
  readTime?: string;
  tags?: string[];
  className?: string;
  /** Staggers the entrance when several cards render together. */
  index?: number;
}

/**
 * Glass blog card used by the public /blog grid. Self-contained: it relies only
 * on the site palette, `cn`, Framer Motion and lucide icons — no shadcn
 * primitives that this project does not include.
 */
export function GlassBlogCard({
  href = "/blog",
  title = "Untitled post",
  excerpt = "",
  image,
  author = { name: "Ramdas Hembram" },
  date,
  readTime,
  tags,
  className,
  index = 0,
}: GlassBlogCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.36) }}
      className={cn("h-full w-full", className)}
    >
      <a
        href={href}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.05] hover:shadow-2xl hover:shadow-black/40"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-white/10 to-white/[0.02]">
          {image ? (
            <img
              src={image}
              alt={title}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-4xl font-semibold text-white/15">
              {title.slice(0, 1).toUpperCase()}
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111110]/85 via-[#111110]/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-50" />

          {tags && tags.length > 0 ? (
            <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 text-[11px] font-medium text-white/70 backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          {/* Hover action (span, not a button — this whole card is a link) */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
            <span className="flex items-center gap-2 rounded-full bg-[#f1efea] px-5 py-2.5 text-sm font-semibold text-[#111110] shadow-lg shadow-black/30">
              <BookOpen className="h-4 w-4" />
              Read article
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col gap-4 p-5">
          <div className="space-y-2">
            <h3 className="line-clamp-2 text-xl font-semibold leading-tight tracking-[-0.01em] text-white transition-colors group-hover:text-white/90">
              {title}
            </h3>
            {excerpt ? (
              <p className="line-clamp-2 text-sm leading-relaxed text-white/50">
                {excerpt}
              </p>
            ) : null}
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/10 text-[12px] font-semibold text-white/80">
                {author.avatar ? (
                  <img
                    src={author.avatar}
                    alt={author.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  author.name.slice(0, 1).toUpperCase()
                )}
              </span>
              <span className="flex min-w-0 flex-col text-xs">
                <span className="truncate font-medium text-white/85">
                  {author.name}
                </span>
                {date ? (
                  <span className="truncate text-white/35">{date}</span>
                ) : null}
              </span>
            </div>

            {readTime ? (
              <span className="flex shrink-0 items-center gap-1 text-xs text-white/35">
                <Clock className="h-3 w-3" />
                {readTime}
              </span>
            ) : null}
          </div>
        </div>
      </a>
    </motion.div>
  );
}

export default GlassBlogCard;
