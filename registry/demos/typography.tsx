import { H1, Lead, Muted, Prose } from '@/components/ui/typography';

export default function TypographyDemo() {
  return (
    <article className="grid w-full max-w-[68ch] gap-4">
      <Muted>Release notes, 12 May</Muted>
      <H1>Drops now keeps files for a full hour</H1>
      <Lead>Longer to grab what you sent, the same promise: nothing stays after it expires.</Lead>

      <Prose className="mt-4">
        <p>
          When you send a file to your other device, Drops used to delete it after fifteen minutes. That was often too
          short to walk from your desk to the kitchen table, so files now stay for <strong>sixty minutes</strong>. You
          can still delete one sooner from the <a href="#drops">drops list</a>.
        </p>

        <h2>What changed</h2>
        <ul>
          <li>Files stay for an hour instead of fifteen minutes.</li>
          <li>The countdown on each drop shows the minutes left.</li>
          <li>Drops you open on the other device are marked as received.</li>
        </ul>

        <h3>Sending from the command line</h3>
        <p>
          The <code>drops send</code> command takes a new <code>--keep</code> flag for shorter lifetimes:
        </p>
        <pre>
          <code>{'drops send ./plans.pdf --keep 20m\nSent plans.pdf, deletes itself in 20 minutes.'}</code>
        </pre>

        <h3>Limits</h3>
        <table>
          <thead>
            <tr>
              <th scope="col">Plan</th>
              <th scope="col">Largest file</th>
              <th scope="col">Kept for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Free</td>
              <td>200 MB</td>
              <td>1 hour</td>
            </tr>
            <tr>
              <td>Studio</td>
              <td>2 GB</td>
              <td>1 hour</td>
            </tr>
          </tbody>
        </table>

        <blockquote>
          <p>The point of Drops is that it forgets. An hour is long enough to be useful and short enough to trust.</p>
        </blockquote>

        <hr />

        <h4>Upgrading</h4>
        <ol>
          <li>Open Drops on each device.</li>
          <li>Accept the update when it asks.</li>
        </ol>
      </Prose>
    </article>
  );
}
