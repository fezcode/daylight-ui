import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function CardDemo() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Renew the domain</CardTitle>
          <CardDescription>Website, due Monday</CardDescription>
          <CardAction>
            <Badge variant="terra">Today</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <p className="text-[15px]">
            The registrar sends a reminder a week before it lapses. Renew for two years this time.
          </p>
        </CardContent>
        <CardFooter>
          <Button size="sm">Mark as done</Button>
          <Button size="sm" variant="quiet">
            Snooze
          </Button>
        </CardFooter>
      </Card>

      <Card asChild interactive>
        <a href="https://drops.fezcode.studio/">
          <CardHeader>
            <CardTitle>IMG_4471.HEIC</CardTitle>
            <CardDescription>2.4 MB, sent from your phone</CardDescription>
          </CardHeader>
          <CardContent>
            <Badge variant="sage">Deletes itself in 52 min</Badge>
          </CardContent>
        </a>
      </Card>
    </div>
  );
}
