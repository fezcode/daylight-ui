import { Area, AreaChart, Bar, BarChart, CartesianGrid, Pie, PieChart, XAxis, YAxis } from 'recharts';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';

const tasksDone = [
  { week: 'Oct 12', done: 14 },
  { week: 'Oct 19', done: 19 },
  { week: 'Oct 26', done: 16 },
  { week: 'Nov 2', done: 23 },
  { week: 'Nov 9', done: 21 },
  { week: 'Nov 16', done: 27 },
  { week: 'Nov 23', done: 24 },
  { week: 'Nov 30', done: 31 },
];

const tasksConfig = {
  done: { label: 'Tasks done', color: 'var(--terra)' },
} satisfies ChartConfig;

const dropsPerDay = [
  { day: 'Mon', drops: 42 },
  { day: 'Tue', drops: 58 },
  { day: 'Wed', drops: 51 },
  { day: 'Thu', drops: 64 },
  { day: 'Fri', drops: 73 },
  { day: 'Sat', drops: 29 },
  { day: 'Sun', drops: 22 },
];

const dropsConfig = {
  drops: { label: 'Drops sent', color: 'var(--sage)' },
} satisfies ChartConfig;

const storage = [
  { type: 'video', gb: 26.1, fill: 'var(--color-video)' },
  { type: 'images', gb: 18.4, fill: 'var(--color-images)' },
  { type: 'documents', gb: 7.2, fill: 'var(--color-documents)' },
  { type: 'archives', gb: 4.8, fill: 'var(--color-archives)' },
  { type: 'other', gb: 1.5, fill: 'var(--color-other)' },
];

const storageConfig = {
  video: { label: 'Video' },
  images: { label: 'Images' },
  documents: { label: 'Documents' },
  archives: { label: 'Archives' },
  other: { label: 'Other' },
  gb: { label: 'Storage (GB)' },
} satisfies ChartConfig;

const totalStorage = storage.reduce((sum, slice) => sum + slice.gb, 0);

export default function ChartDemo() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Tasks done per week</CardTitle>
          <CardDescription>Urban Tasks, last eight weeks</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={tasksConfig}
            title="Tasks done per week"
            description="Tasks done rose from 14 to 31 a week over the last eight weeks."
            data={tasksDone}
            labelKey="week"
            labelName="Week of"
            className="aspect-auto h-60"
          >
            <AreaChart data={tasksDone} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="week" axisLine={false} tickLine={false} tickMargin={10} />
              <YAxis axisLine={false} tickLine={false} width={32} allowDecimals={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                dataKey="done"
                type="monotone"
                stroke="var(--color-done)"
                strokeWidth={2.5}
                fill="var(--color-done)"
                fillOpacity={0.16}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Drops per day</CardTitle>
          <CardDescription>This week</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={dropsConfig}
            title="Drops per day"
            description="Friday was the busiest day with 73 drops; the weekend was quiet."
            data={dropsPerDay}
            labelKey="day"
            labelName="Day"
            className="aspect-auto h-56"
          >
            <BarChart data={dropsPerDay} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tickMargin={10} />
              <YAxis axisLine={false} tickLine={false} width={32} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="drops" fill="var(--color-drops)" radius={8} maxBarSize={36} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Storage by file type</CardTitle>
          <CardDescription>{totalStorage.toFixed(1)} GB in Drops</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={storageConfig}
            title="Storage by file type"
            description="Video takes the most space, then images; documents, archives and other files are small."
            data={storage}
            labelKey="type"
            labelName="File type"
            className="aspect-auto h-56"
          >
            <PieChart>
              <ChartTooltip
                content={<ChartTooltipContent hideLabel nameKey="type" valueFormatter={(value) => `${value} GB`} />}
              />
              <Pie
                data={storage}
                dataKey="gb"
                nameKey="type"
                innerRadius="55%"
                outerRadius="85%"
                paddingAngle={2}
                cornerRadius={6}
                stroke="var(--panel)"
                strokeWidth={2}
              />
              <ChartLegend content={<ChartLegendContent nameKey="type" />} />
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
