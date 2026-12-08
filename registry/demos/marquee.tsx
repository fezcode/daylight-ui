import { Button } from '@/components/ui/button';
import { Marquee, Strip } from '@/components/ui/marquee';

const kinds = ['Desktop apps', 'Terminal tools', 'Games', 'Libraries', 'Writing', 'Experiments'];

export default function MarqueeDemo() {
  return (
    <Strip>
      <Marquee items={kinds} />
      <Button variant="light" asChild>
        <a href="https://fezcode.com/">Go to fezcodex</a>
      </Button>
    </Strip>
  );
}
