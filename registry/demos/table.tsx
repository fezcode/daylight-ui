import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const tasks = [
  { task: 'Renew the domain', project: 'Website', due: 'Mon', status: 'Done' },
  { task: 'Write the landing page copy', project: 'Website', due: 'Today', status: 'In progress' },
  { task: 'Ship the mobile build', project: 'Drops', due: 'Fri', status: 'To do' },
  { task: 'Answer the guide corrections', project: 'Cogas', due: 'Fri', status: 'To do' },
] as const;

const statusVariant = {
  Done: 'accent',
  'In progress': 'brass',
  'To do': 'neutral',
} as const;

export default function TableDemo() {
  return (
    <Table>
      <TableCaption>Tasks due this week.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Task</TableHead>
          <TableHead>Project</TableHead>
          <TableHead>Due</TableHead>
          <TableHead className="text-right">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tasks.map((t) => (
          <TableRow key={t.task}>
            <TableCell className="font-medium">{t.task}</TableCell>
            <TableCell className="text-soft">{t.project}</TableCell>
            <TableCell className="text-soft">{t.due}</TableCell>
            <TableCell className="text-right">
              <Badge variant={statusVariant[t.status]}>{t.status}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Done this week</TableCell>
          <TableCell className="text-right">1 of 4</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
