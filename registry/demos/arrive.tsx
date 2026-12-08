import { Arrive } from '@/components/ui/arrive';

const apps = [
  { name: 'Urban Tasks', text: "Projects, dashboards and burndown charts for one person's work.", tone: 'bg-terra-tint' },
  { name: 'Drops', text: 'Send a file to your other device. It deletes itself after an hour.', tone: 'bg-sage-tint' },
  { name: 'Daybranch', text: 'Open a branch for a new direction and commit the small steps.', tone: 'bg-brass-tint' },
];

export default function ArriveDemo() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {apps.map((app, i) => (
        <Arrive key={app.name} delay={i * 120}>
          <article className={`flex h-full flex-col gap-2 rounded-tile p-7 ${app.tone}`}>
            <h3 className="text-[28px] leading-none">{app.name}</h3>
            <p className="text-ink/80">{app.text}</p>
          </article>
        </Arrive>
      ))}
    </div>
  );
}
