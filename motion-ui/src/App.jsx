import { useState } from 'react';
import Button from './components/Button';
import Badge from './components/Badge';
import Switch from './components/Switch';
import SegmentedControl from './components/SegmentedControl';
import TextField from './components/TextField';
import Tooltip from './components/Tooltip';
import Card from './components/Card';
import Skeleton from './components/Skeleton';
import Spinner from './components/Spinner';
import Dialog from './components/Dialog';
import Tabs from './components/Tabs';
import Avatar from './components/Avatar';
import BlurText from './components/BlurText';
import ThinkingLoader from './components/ThinkingLoader';
import { ToastProvider, useToast } from './components/Toaster';

function Section({ title, children }) {
  return (
    <section className="demo">
      <h3 className="demo__title">{title}</h3>
      <div className="demo__body">{children}</div>
    </section>
  );
}

function ToastDemo() {
  const toast = useToast();
  return <Button variant="secondary" onClick={() => toast('Saved to your workspace')}>Show toast</Button>;
}

export default function App() {
  const [on, setOn] = useState(true);
  const [range, setRange] = useState('day');
  const [tab, setTab] = useState('overview');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [replay, setReplay] = useState(0);

  const emailError = email && !email.includes('@') ? 'Enter a valid email address' : '';

  return (
    <ToastProvider>
      <main className="page">
        <h1 className="page__title">
          <BlurText key={replay} text="Motion UI components" />
        </h1>
        <p className="page__lede">
          A small, dependency-free React set with transitions built in.{' '}
          <button className="ui-btn ui-btn--ghost ui-btn--sm" onClick={() => setReplay((n) => n + 1)}>Replay</button>
        </p>

        <Section title="Buttons">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Delete</Button>
          <Button loading>Saving</Button>
          <Button size="sm" variant="secondary">Small</Button>
        </Section>

        <Section title="Badges">
          <Badge tone="ok">Healthy</Badge>
          <Badge tone="warn">Slow</Badge>
          <Badge tone="bad">Failed</Badge>
          <Badge tone="accent" live>Running</Badge>
        </Section>

        <Section title="Switch and segmented control">
          <Switch checked={on} onChange={setOn} label="Notifications" />
          <SegmentedControl
            value={range}
            onChange={setRange}
            options={[
              { value: 'day', label: 'Day' },
              { value: 'week', label: 'Week' },
              { value: 'month', label: 'Month' },
            ]}
          />
        </Section>

        <Section title="Text field">
          <TextField label="Email" value={email} onChange={(e) => setEmail(e.target.value)} error={emailError} hint="We never share it" />
        </Section>

        <Section title="Tooltip">
          <Tooltip content="Save changes (⌘S)">
            <Button variant="secondary" size="sm">Hover me</Button>
          </Tooltip>
        </Section>

        <Section title="Cards and skeletons">
          <Card title="Revenue" subtitle="Last 30 days" footer="Updated just now">
            {loaded ? <strong style={{ fontSize: 28 }}>$12,480</strong> : <Skeleton height={28} width="60%" />}
          </Card>
          <Button variant="ghost" onClick={() => setLoaded((v) => !v)}>{loaded ? 'Reset' : 'Load'}</Button>
        </Section>

        <Section title="Tabs">
          <div style={{ width: '100%' }}>
            <Tabs
              value={tab}
              defaultValue="overview"
              tabs={[
                { value: 'overview', label: 'Overview' },
                { value: 'usage', label: 'Usage' },
                { value: 'logs', label: 'Logs' },
              ]}
              onChange={setTab}
            />
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>Showing: {tab}</p>
          </div>
        </Section>

        <Section title="Dialog, toast, spinner">
          <Button onClick={() => setDialogOpen(true)}>Open dialog</Button>
          <ToastDemo />
          <Spinner label="Loading" />
          <Dialog
            open={dialogOpen}
            onClose={() => setDialogOpen(false)}
            title="Delete project?"
            footer={
              <>
                <Button variant="ghost" onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button variant="danger" onClick={() => setDialogOpen(false)}>Delete</Button>
              </>
            }
          >
            <p style={{ margin: 0, color: 'var(--muted)' }}>This can't be undone.</p>
          </Dialog>
        </Section>

        <Section title="Avatars and AI loader">
          <Avatar name="Ada Lovelace" status="ok" />
          <Avatar name="Alan Turing" status="warn" />
          <Avatar name="Grace Hopper" />
          <ThinkingLoader />
          <ThinkingLoader done />
        </Section>
      </main>
    </ToastProvider>
  );
}
