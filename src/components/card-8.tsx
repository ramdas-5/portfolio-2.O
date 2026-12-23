'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ArticleCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Gallery shown in the slider. The thumbnail should come first. */
  images?: string[];
  /** Single fallback image when there is no gallery. */
  imageUrl?: string;
  imageAlt?: string;
  title: string;
  description?: string;
  authorName: string;
  authorImageUrl?: string;
  /** Heading level for the title. Use 1 when this card heads a post page. */
  headingLevel?: 1 | 2;
  /** Larger media area and type, for when the card is the whole page. */
  featured?: boolean;
  date?: string;
  readTime?: string;
  tags?: string[];
  /** Where the card links to (usually `/blog/:slug`). */
  href?: string;
  /** Set to false when the image area is rendered outside the card. */
  showMedia?: boolean;
  onShareClick?: () => void;
}

/**
 * Animated blog card: a thumbnail slider on one side, the post details on the
 * other. The arrows only appear when a post has more than one image.
 */
const ArticleCard = React.forwardRef<HTMLDivElement, ArticleCardProps>(
  (
    {
      className,
      images,
      imageUrl,
      imageAlt = '',
      title,
      description = '',
      authorName,
      authorImageUrl,
      headingLevel = 2,
      featured = false,
      date,
      readTime,
      tags,
      href,
      showMedia = true,
      onShareClick,
      children,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();

    const gallery = React.useMemo(() => {
      const list = (images || []).filter(Boolean);
      if (list.length) return list;
      return imageUrl ? [imageUrl] : [];
    }, [images, imageUrl]);

    const [index, setIndex] = React.useState(0);
    const [direction, setDirection] = React.useState(1);

    const count = gallery.length;
    const current = count ? gallery[Math.min(index, count - 1)] : '';
    const canSlide = count > 1;
    const Heading = headingLevel === 1 ? 'h1' : 'h2';

    const slide = (step: number) => {
      if (!canSlide) return;
      setDirection(step);
      setIndex((prev) => (prev + step + count) % count);
    };

    return (
      <motion.div
        ref={ref}
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className={cn(
          'group flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.05]',
          featured ? 'flex-col' : 'md:flex-row',
          className
        )}
        {...props}
      >
        {/* Image section - thumbnail slider */}
        {showMedia ? (
        <div
          className={cn(
            'relative w-full shrink-0 overflow-hidden bg-gradient-to-br from-white/10 to-white/[0.02]',
            featured ? 'w-full' : 'md:w-2/5'
          )}
        >
          <div
            className={cn(
              'relative aspect-[16/9] w-full md:aspect-auto md:h-full',
              featured
                ? 'aspect-[4/3] max-h-[440px] w-full md:aspect-[16/9] md:max-h-[520px]'
                : 'md:min-h-[16rem]'
            )}
          >
            {current ? (
              <AnimatePresence initial={false}>
                <motion.img
                  key={current}
                  src={current}
                  alt={imageAlt}
                  loading="lazy"
                  draggable={false}
                  initial={reduce ? false : { opacity: 0, x: direction * 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, x: direction * -32 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className={cn(
                    'absolute inset-0 h-full w-full',
                    featured
                      ? 'object-contain'
                      : 'object-cover transition-transform duration-500 group-hover:scale-[1.03]'
                  )}
                />
              </AnimatePresence>
            ) : (
              <div className="flex h-full w-full items-center justify-center text-4xl font-semibold text-white/15">
                {title.slice(0, 1).toUpperCase()}
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111110]/70 via-transparent to-transparent" />

            {canSlide ? (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => slide(-1)}
                  className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/55 p-2 text-white/80 backdrop-blur-sm transition-colors hover:border-white/40 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => slide(1)}
                  className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/55 p-2 text-white/80 backdrop-blur-sm transition-colors hover:border-white/40 hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>

                <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5">
                  {gallery.map((src, dotIndex) => (
                    <button
                      key={`${src}-${dotIndex}`}
                      type="button"
                      aria-label={`Show image ${dotIndex + 1}`}
                      onClick={() => {
                        setDirection(dotIndex > index ? 1 : -1);
                        setIndex(dotIndex);
                      }}
                      className={cn(
                        'h-1.5 rounded-full transition-all',
                        dotIndex === index
                          ? 'w-5 bg-white/90'
                          : 'w-1.5 bg-white/35 hover:bg-white/60'
                      )}
                    />
                  ))}
                </div>

                <span className="absolute right-3 top-3 z-10 rounded-full border border-white/15 bg-black/55 px-2 py-0.5 text-[11px] font-medium text-white/70 backdrop-blur-sm">
                  {index + 1} / {count}
                </span>
              </>
            ) : null}
          </div>
        </div>
        ) : null}

        {/* Details section */}
        <div
          className={cn(
            'flex flex-1 flex-col justify-between',
            featured ? 'p-7 sm:p-8' : 'p-6'
          )}
        >
          <div>
            {tags && tags.length > 0 ? (
              <div className="mb-3 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-black/40 px-2.5 py-0.5 text-[11px] font-medium text-white/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}

            <Heading
              className={cn(
                'mb-2 font-semibold leading-tight tracking-[-0.01em] text-white',
                featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
              )}
            >
              {href ? (
                <a href={href} className="transition-colors hover:text-white/85">
                  {title}
                </a>
              ) : (
                title
              )}
            </Heading>

            {description ? (
              <p
                className={cn(
                  'line-clamp-3 leading-relaxed text-white/50',
                  featured ? 'text-[15px]' : 'text-sm'
                )}
              >
                {description}
              </p>
            ) : null}

            {/* Full post body, when the card is the post page itself */}
            {children ? (
              <div className="mt-5 whitespace-pre-wrap text-[15.5px] leading-[1.85] text-white/70">
                {children}
              </div>
            ) : null}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/10 text-sm font-semibold text-white/80">
                {authorImageUrl ? (
                  <img
                    src={authorImageUrl}
                    alt={authorName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  authorName.slice(0, 1).toUpperCase()
                )}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white/85">{authorName}</p>
                <p className="flex flex-wrap items-center gap-x-2 truncate text-xs text-white/40">
                  {date ? <span>{date}</span> : null}
                  {date && readTime ? <span aria-hidden="true">·</span> : null}
                  {readTime ? (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {readTime}
                    </span>
                  ) : null}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {onShareClick ? (
                <button
                  type="button"
                  onClick={onShareClick}
                  aria-label="Share article"
                  className="rounded-full p-2 text-white/45 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              ) : null}

              {href ? (
                <a
                  href={href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:border-white/30 hover:text-white"
                >
                  Read article
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </motion.div>
    );
  }
);
ArticleCard.displayName = 'ArticleCard';

export { ArticleCard };
