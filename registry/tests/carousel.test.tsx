import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import CarouselDemo from '@/demos/carousel';
import { expectAccessible } from '../../test/a11y';

/*
 * jsdom has no layout, so real Embla measures every slide as 0px wide and sees
 * a single snap. This stand-in keeps Embla's API shape (one snap per slide,
 * select events, loop) so the tests exercise the component, not pixels.
 */
vi.mock('embla-carousel-react', async () => {
  const React = await import('react');
  type Listener = (api: FakeApi) => void;
  type FakeApi = {
    on: (event: string, cb: Listener) => FakeApi;
    off: (event: string, cb: Listener) => FakeApi;
    emit: (event: string) => FakeApi;
    scrollSnapList: () => number[];
    selectedScrollSnap: () => number;
    canScrollPrev: () => boolean;
    canScrollNext: () => boolean;
    scrollTo: (index: number) => void;
    scrollNext: () => void;
    scrollPrev: () => void;
  };

  function createApi(root: HTMLElement, loop: boolean): FakeApi {
    const listeners = new Map<string, Set<Listener>>();
    const count = () => root.firstElementChild?.children.length ?? 0;
    let index = 0;
    const api: FakeApi = {
      on(event, cb) {
        const set = listeners.get(event) ?? new Set<Listener>();
        set.add(cb);
        listeners.set(event, set);
        return api;
      },
      off(event, cb) {
        listeners.get(event)?.delete(cb);
        return api;
      },
      emit(event) {
        listeners.get(event)?.forEach((cb) => cb(api));
        return api;
      },
      scrollSnapList: () => Array.from({ length: count() }, (_, i) => i),
      selectedScrollSnap: () => index,
      canScrollPrev: () => loop || index > 0,
      canScrollNext: () => loop || index < count() - 1,
      scrollTo(target) {
        const n = count();
        if (n === 0) return;
        const next = loop ? (target + n) % n : Math.min(Math.max(target, 0), n - 1);
        if (next === index) return;
        index = next;
        api.emit('select');
      },
      scrollNext() {
        api.scrollTo(index + 1);
      },
      scrollPrev() {
        api.scrollTo(index - 1);
      },
    };
    return api;
  }

  function useEmblaCarousel(options?: { loop?: boolean }) {
    const [root, setRoot] = React.useState<HTMLElement | null>(null);
    const loop = options?.loop ?? false;
    const api = React.useMemo(() => (root ? createApi(root, loop) : undefined), [root, loop]);
    return [setRoot, api] as const;
  }

  return { default: useEmblaCarousel };
});

function Slides({ loop = false, setApi }: { loop?: boolean; setApi?: (api: CarouselApi) => void }) {
  return (
    <Carousel aria-label="Recent drops" opts={{ loop }} setApi={setApi}>
      <CarouselContent>
        <CarouselItem>plans.pdf</CarouselItem>
        <CarouselItem>garden.jpg</CarouselItem>
        <CarouselItem>notes.txt</CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselDots />
    </Carousel>
  );
}

const current = (name: string) => screen.getByRole('button', { name }).getAttribute('aria-current');

describe('Carousel', () => {
  it('is a named carousel region of numbered slides', () => {
    render(<Slides />);
    const region = screen.getByRole('region', { name: 'Recent drops' });
    expect(region).toHaveAttribute('aria-roledescription', 'carousel');
    expect(region).toHaveAttribute('data-orientation', 'horizontal');
    const slides = screen.getAllByRole('group');
    expect(slides).toHaveLength(3);
    expect(slides[1]).toHaveAccessibleName('2 of 3');
    expect(slides[1]).toHaveAttribute('aria-roledescription', 'slide');
    expect(slides[1]).toHaveTextContent('garden.jpg');
  });

  it('steps with next and previous, quiet at the ends', async () => {
    const user = userEvent.setup();
    render(<Slides />);
    const previous = screen.getByRole('button', { name: 'Previous slide' });
    const next = screen.getByRole('button', { name: 'Next slide' });
    expect(previous).toBeDisabled();
    expect(next).toBeEnabled();
    expect(current('Go to slide 1')).toBe('true');

    await user.click(next);
    expect(previous).toBeEnabled();
    expect(current('Go to slide 1')).toBeNull();
    expect(current('Go to slide 2')).toBe('true');

    await user.click(next);
    expect(next).toBeDisabled();
    expect(current('Go to slide 3')).toBe('true');

    await user.click(previous);
    expect(next).toBeEnabled();
    expect(current('Go to slide 2')).toBe('true');
  });

  it('jumps to a slide from its dot', async () => {
    const user = userEvent.setup();
    render(<Slides />);
    await user.click(screen.getByRole('button', { name: 'Go to slide 3' }));
    expect(current('Go to slide 3')).toBe('true');
    expect(screen.getByRole('button', { name: 'Next slide' })).toBeDisabled();
  });

  it('moves with the arrow keys while focus is inside', async () => {
    const user = userEvent.setup();
    render(<Slides />);
    const first = screen.getByRole('button', { name: 'Go to slide 1' });
    act(() => first.focus());
    await user.keyboard('{ArrowRight}');
    expect(current('Go to slide 2')).toBe('true');
    await user.keyboard('{ArrowRight}');
    expect(current('Go to slide 3')).toBe('true');
    await user.keyboard('{ArrowLeft}');
    expect(current('Go to slide 2')).toBe('true');
  });

  it('never disables the arrows when it loops', async () => {
    const user = userEvent.setup();
    render(<Slides loop />);
    const previous = screen.getByRole('button', { name: 'Previous slide' });
    expect(previous).toBeEnabled();
    await user.click(previous);
    expect(current('Go to slide 3')).toBe('true');
    expect(screen.getByRole('button', { name: 'Next slide' })).toBeEnabled();
  });

  it('hands the Embla API to setApi', () => {
    const setApi = vi.fn();
    render(<Slides setApi={setApi} />);
    expect(setApi).toHaveBeenCalled();
    expect(setApi.mock.calls[0][0]).toHaveProperty('scrollNext');
  });

  it('demo slides through the studio apps', async () => {
    const user = userEvent.setup();
    render(<CarouselDemo />);
    expect(screen.getByRole('region', { name: 'Studio apps' })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: '1 of 4' })).toHaveTextContent('Urban Tasks');
    await user.click(screen.getByRole('button', { name: 'Next slide' }));
    expect(current('Go to slide 2')).toBe('true');
  });

  it('demo has no accessibility violations', async () => {
    const { container } = render(<CarouselDemo />);
    await expectAccessible(container);
  });
});
