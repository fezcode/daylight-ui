import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

function TaskList({ tasks }: { tasks: { title: string; note: string }[] }) {
  return (
    <ul className="grid rounded-card bg-panel p-2">
      {tasks.map((task) => (
        <li key={task.title} className="flex items-center justify-between gap-4 rounded-small px-4 py-3">
          <span className="font-semibold">{task.title}</span>
          <span className="text-sm text-soft">{task.note}</span>
        </li>
      ))}
    </ul>
  );
}

export default function TabsDemo() {
  return (
    <Tabs defaultValue="today" className="w-full max-w-md">
      <TabsList aria-label="Tasks">
        <TabsTrigger value="today">Today</TabsTrigger>
        <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
        <TabsTrigger value="done">Done</TabsTrigger>
      </TabsList>
      <TabsContent value="today">
        <TaskList
          tasks={[
            { title: 'Water the plants', note: 'Morning' },
            { title: 'Send the invoice', note: 'By 5pm' },
            { title: 'Call the dentist', note: 'Any time' },
          ]}
        />
      </TabsContent>
      <TabsContent value="upcoming">
        <TaskList
          tasks={[
            { title: 'Renew the passport', note: 'Friday' },
            { title: 'Book train tickets', note: 'Next week' },
          ]}
        />
      </TabsContent>
      <TabsContent value="done">
        <TaskList tasks={[{ title: 'Pick up the parcel', note: 'Yesterday' }]} />
      </TabsContent>
    </Tabs>
  );
}
