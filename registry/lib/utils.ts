import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// tailwind-merge needs to know the theme's custom scales, or it would treat
// e.g. `rounded-control` and `rounded-card` as unrelated and keep both.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ['tile', 'card', 'control', 'small'],
      shadow: ['float', 'pop'],
      font: ['display', 'sans'],
    },
  },
});

/** Join class names, letting later Tailwind classes override earlier ones. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
