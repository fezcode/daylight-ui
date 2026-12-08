import { Window, WindowDots, WindowRow, WindowRows, WindowTag } from '@/components/ui/window';

const tasks = [
  { what: 'Renew the domain', when: 'Mon', done: true },
  { what: 'Write the landing page copy', when: 'today', done: false },
  { what: 'Ship the mobile build', when: 'Fri', done: false },
];

export default function WindowDemo() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="flex flex-col justify-end gap-6 rounded-tile bg-terra-tint p-8">
        <h3 className="text-[32px] leading-none">Urban Tasks</h3>
        <Window>
          <WindowDots />
          <WindowRows role="list" aria-label="This week">
            {tasks.map((t) => (
              <WindowRow key={t.what} role="listitem">
                <span
                  aria-hidden="true"
                  className={
                    t.done
                      ? 'size-[18px] shrink-0 rounded-full bg-terra'
                      : 'size-[18px] shrink-0 rounded-full shadow-[inset_0_0_0_2px_var(--line)]'
                  }
                />
                <span className={t.done ? 'text-soft line-through' : undefined}>
                  {t.what}
                  {t.done && <span className="sr-only"> (done)</span>}
                </span>
                <WindowTag className={t.when === 'today' ? 'bg-terra-tint text-terra-ink' : undefined}>{t.when}</WindowTag>
              </WindowRow>
            ))}
          </WindowRows>
        </Window>
      </div>
      <div className="flex flex-col justify-end gap-6 rounded-tile bg-sage-tint p-8">
        <h3 className="text-[32px] leading-none">Drops</h3>
        <Window>
          <WindowRows className="pt-4">
            <div className="rounded-control px-4 py-6 text-center text-soft shadow-[inset_0_0_0_1.5px_var(--line)]">
              Put files here
            </div>
            <WindowRow>
              <div className="min-w-0 grow">
                <div className="truncate">IMG_4471.HEIC</div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-wash">
                  <div className="h-full w-2/3 rounded-full bg-sage" />
                </div>
              </div>
              <WindowTag>52 min</WindowTag>
            </WindowRow>
          </WindowRows>
        </Window>
      </div>
    </div>
  );
}
