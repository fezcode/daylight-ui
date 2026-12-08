import { CheckCircleIcon, GitBranchIcon, InfoIcon, WarningCircleIcon } from '@phosphor-icons/react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function AlertDemo() {
  return (
    <div className="grid w-full max-w-lg gap-4">
      <Alert icon={<InfoIcon weight="bold" />}>
        <AlertTitle>Sync is paused</AlertTitle>
        <AlertDescription>Tasks you add now are kept on this device until you're back online.</AlertDescription>
      </Alert>
      <Alert variant="sage" icon={<CheckCircleIcon weight="bold" />}>
        <AlertTitle>Drop received</AlertTitle>
        <AlertDescription>photos-march.zip arrived from your laptop and is ready to open.</AlertDescription>
      </Alert>
      <Alert variant="brass" icon={<GitBranchIcon weight="bold" />}>
        <AlertTitle>Two branches have drifted apart</AlertTitle>
        <AlertDescription>Morning notes and Weekend plans changed the same day. Pick one to keep.</AlertDescription>
      </Alert>
      <Alert variant="danger" icon={<WarningCircleIcon weight="bold" />}>
        <AlertTitle>Couldn't upload photos-march.zip</AlertTitle>
        <AlertDescription>The file is larger than 2 GB. Split it into smaller drops and try again.</AlertDescription>
      </Alert>
    </div>
  );
}
