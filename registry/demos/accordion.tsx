import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function AccordionDemo() {
  return (
    <Accordion type="single" collapsible defaultValue="keep" className="w-full max-w-lg rounded-card bg-panel px-6">
      <AccordionItem value="keep">
        <AccordionTrigger>How long do drops stay around?</AccordionTrigger>
        <AccordionContent>
          Seven days by default. You can keep a drop for up to thirty days, or delete it yourself as soon as it
          has arrived.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="who">
        <AccordionTrigger>Who can see a drop?</AccordionTrigger>
        <AccordionContent>
          Only the devices signed in to your account. A shared link works for anyone who has it, until you turn
          it off.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="size">
        <AccordionTrigger>Is there a size limit?</AccordionTrigger>
        <AccordionContent>Each file can be up to 2 GB. Folders are zipped before they are sent.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
