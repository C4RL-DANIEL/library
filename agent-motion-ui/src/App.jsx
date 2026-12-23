import { useState } from 'react';
import Button from './components/Button';
import Badge from './components/Badge';
import TextField from './components/TextField';
import Card from './components/Card';
import KineticText from './components/KineticText';
import ParticleField from './components/ParticleField';
import AgentTimeline from './components/AgentTimeline';
import Orb from './components/Orb';
import AgentCursor from './agent/AgentCursor';
import { useAgentController } from './agent/useAgentController';

const demoPlan = [
  { type: 'move', target: 'email' },
  { type: 'type', target: 'email', text: 'ada@example.com' },
  { type: 'move', target: 'card-revenue' },
  { type: 'highlight', target: 'card-revenue' },
  { type: 'move', target: 'submit' },
  { type: 'click', target: 'submit' },
  { type: 'say', text: 'Submitted. Revenue is up 12 percent.' },
];

export default function App() {
  const agent = useAgentController();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const intensity = agent.pressed ? 1 : agent.busy ? 0.7 : 0.2;

  const submit = () => {
    setSubmitted(true);
    agent.say('Submitted.');
  };

  const runDemo = () => demoPlan.forEach((cmd) => agent.enqueue(cmd));

  return (
    <>
      <main className="page">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Badge tone={agent.status === 'connected' ? 'ok' : 'warn'} live={agent.status === 'connected'}>
            {agent.status === 'connected' ? 'Agent relay connected' : 'Relay offline. Manual use still works.'}
          </Badge>
          <Button variant="secondary" size="sm" onClick={runDemo}>Run agent demo</Button>
        </header>

        <KineticText key={agent.speech} className="kinetic" text={agent.speech} />

        <section className="grid2">
          <Card title="Account setup" subtitle="Agent targets: email, submit">
            <TextField
              data-agent-id="email"
              data-agent-label="Email field"
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              hint="Used for the weekly summary"
            />
            <div style={{ marginTop: 14 }}>
              <Button
                data-agent-id="submit"
                data-agent-label="Submit button"
                onClick={submit}
                disabled={!email.includes('@')}
              >
                {submitted ? 'Submitted' : 'Submit'}
              </Button>
            </div>
          </Card>

          <div data-agent-id="card-revenue" data-agent-label="Revenue card">
            <Card title="Revenue" subtitle="Last 30 days" footer="Updated just now">
              <strong style={{ fontSize: 30, letterSpacing: '-0.02em' }}>$12,480</strong>
            </Card>
          </div>
        </section>

        <section className="grid2">
          <Card title="Agent activity" subtitle="Particles follow what the agent is doing">
            <ParticleField intensity={intensity} height={200} />
          </Card>
          <Card title="Thinking" subtitle="Morphing SVG orb">
            <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0' }}>
              <Orb active={agent.busy} />
            </div>
          </Card>
        </section>

        <Card title="Action log" subtitle="Commands from the agent, in order">
          <AgentTimeline steps={agent.log.slice(-6)} />
        </Card>
      </main>

      <AgentCursor controller={agent} />
    </>
  );
}
