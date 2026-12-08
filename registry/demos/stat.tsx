import { Stat, StatDelta, StatDescription, StatLabel, StatValue } from '@/components/ui/stat';

export default function StatDemo() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Stat tone="terra">
        <StatLabel>Tasks done this week</StatLabel>
        <StatValue>38</StatValue>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <StatDelta direction="up">12%</StatDelta>
          <StatDescription>from last week</StatDescription>
        </div>
      </Stat>

      <Stat>
        <StatLabel>Drops sent</StatLabel>
        <StatValue>1,284</StatValue>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <StatDelta direction="up">8.4%</StatDelta>
          <StatDescription>from last month</StatDescription>
        </div>
      </Stat>

      <Stat>
        <StatLabel>Failed uploads</StatLabel>
        <StatValue>3</StatValue>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <StatDelta direction="down" trend="good">
            5
          </StatDelta>
          <StatDescription>fewer than last month</StatDescription>
        </div>
      </Stat>

      <Stat>
        <StatLabel>Open tasks</StatLabel>
        <StatValue>21</StatValue>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <StatDelta direction="up" trend="bad">
            4
          </StatDelta>
          <StatDescription>more than yesterday</StatDescription>
        </div>
      </Stat>
    </div>
  );
}
