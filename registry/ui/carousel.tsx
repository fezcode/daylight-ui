import * as React from 'react';
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react';
import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

/*
 * Slides that glide sideways (or up and down), built on Embla. The carousel is
 * a named region; each slide is a group read as "2 of 5". Round light buttons
 * step through and go quiet at the ends unless it loops; dots jump to a slide,
 * the current one filled with the accent. Arrow keys move while focus is
 * inside. Give the Carousel an aria-label that says what the slides are.
 *
 *   <Carousel aria-label="Studio apps">
 *     <CarouselContent>
 *       <CarouselItem>...</CarouselItem>
 *     </CarouselContent>
 *     <CarouselPrevious />
 *     <CarouselNext />
 *     <CarouselDots />
 *   </Carousel>
 */
type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];
type CarouselOrientation = 'horizontal' | 'vertical';

type CarouselProps = {
  /** Embla options, e.g. { loop: true, align: 'start' }. */
  opts?: CarouselOptions;
  /** Embla plugins, e.g. autoplay. */
  plugins?: CarouselPlugin;
  orientation?: CarouselOrientation;
  /** Receives the Embla API once it is ready. */
  setApi?: (api: CarouselApi) => void;
};

type CarouselContextValue = {
  carouselRef: UseEmblaCarouselType[0];
  api: CarouselApi;
  opts?: CarouselOptions;
  orientation: CarouselOrientation;
  scrollPrev: () => void;
  scrollNext: () => void;
  scrollTo: (index: number) => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  selectedIndex: number;
  snapCount: number;
};

const CarouselContext = React.createContext<CarouselContextValue | null>(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);
  if (!context) throw new Error('useCarousel must be used inside a Carousel.');
  return context;
}

/* Each slide's place in the set, so it can be read as "2 of 5". */
const CarouselItemContext = React.createContext<{ index: number; total: number } | null>(null);

function isEditable(target: EventTarget) {
  return target instanceof HTMLElement && Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
}

function Carousel({
  orientation = 'horizontal',
  opts,
  setApi,
  plugins,
  className,
  children,
  onKeyDown,
  ...props
}: React.ComponentProps<'div'> & CarouselProps) {
  const [carouselRef, api] = useEmblaCarousel({ ...opts, axis: orientation === 'horizontal' ? 'x' : 'y' }, plugins);
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [snapCount, setSnapCount] = React.useState(0);

  const onSelect = React.useCallback((embla: NonNullable<CarouselApi>) => {
    setCanScrollPrev(embla.canScrollPrev());
    setCanScrollNext(embla.canScrollNext());
    setSelectedIndex(embla.selectedScrollSnap());
    setSnapCount(embla.scrollSnapList().length);
  }, []);

  const scrollPrev = React.useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = React.useCallback(() => api?.scrollNext(), [api]);
  const scrollTo = React.useCallback((index: number) => api?.scrollTo(index), [api]);

  React.useEffect(() => {
    if (api && setApi) setApi(api);
  }, [api, setApi]);

  React.useEffect(() => {
    if (!api) return undefined;
    onSelect(api);
    api.on('reInit', onSelect);
    api.on('select', onSelect);
    return () => {
      api.off('reInit', onSelect);
      api.off('select', onSelect);
    };
  }, [api, onSelect]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || isEditable(event.target)) return;
    const back = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
    const forward = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
    if (event.key === back) {
      event.preventDefault();
      scrollPrev();
    } else if (event.key === forward) {
      event.preventDefault();
      scrollNext();
    }
  }

  const value = React.useMemo<CarouselContextValue>(
    () => ({
      carouselRef,
      api,
      opts,
      orientation,
      scrollPrev,
      scrollNext,
      scrollTo,
      canScrollPrev,
      canScrollNext,
      selectedIndex,
      snapCount,
    }),
    [carouselRef, api, opts, orientation, scrollPrev, scrollNext, scrollTo, canScrollPrev, canScrollNext, selectedIndex, snapCount],
  );

  return (
    <CarouselContext value={value}>
      <div
        data-slot="carousel"
        data-orientation={orientation}
        role="region"
        aria-roledescription="carousel"
        onKeyDown={handleKeyDown}
        className={cn('relative', className)}
        {...props}
      >
        {children}
      </div>
    </CarouselContext>
  );
}

function CarouselContent({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { carouselRef, orientation } = useCarousel();
  const slides = React.Children.toArray(children);
  const total = slides.filter((child) => React.isValidElement(child)).length;
  let index = 0;

  return (
    <div ref={carouselRef} data-slot="carousel-viewport" className="overflow-hidden rounded-tile">
      <div
        data-slot="carousel-content"
        className={cn('flex', orientation === 'horizontal' ? '-ml-4' : '-mt-4 flex-col', className)}
        {...props}
      >
        {slides.map((child) =>
          React.isValidElement(child) ? (
            <CarouselItemContext key={child.key ?? index} value={{ index: index++, total }}>
              {child}
            </CarouselItemContext>
          ) : (
            child
          ),
        )}
      </div>
    </div>
  );
}

function CarouselItem({ className, ...props }: React.ComponentProps<'div'>) {
  const { orientation } = useCarousel();
  const place = React.useContext(CarouselItemContext);
  return (
    <div
      data-slot="carousel-item"
      role="group"
      aria-roledescription="slide"
      aria-label={place ? `${place.index + 1} of ${place.total}` : undefined}
      className={cn('min-w-0 shrink-0 grow-0 basis-full', orientation === 'horizontal' ? 'pl-4' : 'pt-4', className)}
      {...props}
    />
  );
}

const arrow = 'absolute rounded-full shadow-pop disabled:opacity-40';

function CarouselPrevious({
  className,
  variant = 'light',
  size = 'icon',
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();
  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      className={cn(
        arrow,
        orientation === 'horizontal' ? 'top-[calc(50%-22px)] -left-5' : '-top-5 left-[calc(50%-22px)]',
        className,
      )}
      {...props}
    >
      <CaretLeftIcon weight="bold" className={cn('size-5', orientation === 'vertical' && 'rotate-90')} />
      <span className="sr-only">Previous slide</span>
    </Button>
  );
}

function CarouselNext({ className, variant = 'light', size = 'icon', ...props }: React.ComponentProps<typeof Button>) {
  const { orientation, scrollNext, canScrollNext } = useCarousel();
  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      disabled={!canScrollNext}
      onClick={scrollNext}
      className={cn(
        arrow,
        orientation === 'horizontal' ? 'top-[calc(50%-22px)] -right-5' : '-bottom-5 left-[calc(50%-22px)]',
        className,
      )}
      {...props}
    >
      <CaretRightIcon weight="bold" className={cn('size-5', orientation === 'vertical' && 'rotate-90')} />
      <span className="sr-only">Next slide</span>
    </Button>
  );
}

function CarouselDots({ className, ...props }: React.ComponentProps<'div'>) {
  const { snapCount, selectedIndex, scrollTo } = useCarousel();
  if (snapCount < 2) return null;
  return (
    <div data-slot="carousel-dots" className={cn('flex items-center justify-center gap-0.5', className)} {...props}>
      {Array.from({ length: snapCount }, (_, index) => {
        const selected = index === selectedIndex;
        return (
          <button
            key={index}
            type="button"
            data-slot="carousel-dot"
            data-selected={selected || undefined}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={selected || undefined}
            onClick={() => scrollTo(index)}
            className="group/dot inline-flex size-6 cursor-pointer items-center justify-center rounded-full"
          >
            <span
              aria-hidden="true"
              className={cn(
                'block h-2 w-2 rounded-full bg-wash-strong transition-[width,background-color] duration-300 ease-day',
                'group-hover/dot:bg-soft/40',
                selected && 'w-5 bg-accent group-hover/dot:bg-accent',
              )}
            />
          </button>
        );
      })}
    </div>
  );
}

export {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
  type CarouselApi,
  type CarouselOptions,
  type CarouselPlugin,
};
