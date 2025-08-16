import React, { useState } from "react";

// Simple, self-contained wireframe for hackathon demo
// Tailwind is available in canvas runtime; no external deps used
// Screens: 1) Landing 2) Ingest Transcript 3) AI Analysis 4) CRM Actions 5) Settings

export default function App() {
  const [screen, setScreen] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-10 bg-white border-b">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-gray-900 text-white grid place-items-center text-sm font-semibold">AI</div>
            <div>
              <h1 className="font-semibold leading-tight">Agentic Sales Assistant</h1>
              <p className="text-xs text-gray-500 -mt-0.5">Hackathon wireframe · HubSpot-ready</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-2 text-sm">
            <NavBtn label="Home" onClick={() => setScreen(0)} active={screen===0} />
            <NavBtn label="Ingest" onClick={() => setScreen(1)} active={screen===1} />
            <NavBtn label="Analysis" onClick={() => setScreen(2)} active={screen===2} />
            <NavBtn label="CRM Actions" onClick={() => setScreen(3)} active={screen===3} />
            <NavBtn label="Settings" onClick={() => setScreen(4)} active={screen===4} />
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        {screen === 0 && <Landing onStart={() => setScreen(1)} />}
        {screen === 1 && <Ingest onNext={() => setScreen(2)} />}
        {screen === 2 && <Analysis onNext={() => setScreen(3)} onBack={() => setScreen(1)} />}
        {screen === 3 && <CRMActions onNext={() => setScreen(4)} onBack={() => setScreen(2)} />}
        {screen === 4 && <Settings onBack={() => setScreen(3)} />}
      </main>

      <footer className="border-t">
        <div className="max-w-5xl mx-auto px-4 py-4 text-xs text-gray-500">
          Built fast for demo · Replace static data with API hooks later.
        </div>
      </footer>
    </div>
  );
}

function NavBtn({ label, onClick, active }){
  return (
    <button onClick={onClick} className={`px-3 py-1.5 rounded-full border text-gray-700 hover:bg-gray-100 ${active ? "bg-gray-900 text-white border-gray-900" : ""}`}>{label}</button>
  );
}

function Landing({ onStart }){
  return (
    <section className="grid md:grid-cols-2 gap-6 items-center">
      <div className="space-y-4">
        <h2 className="text-2xl md:text-3xl font-semibold leading-tight">Turn sales calls into actions that close deals</h2>
        <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1">
          <li>Auto‑summaries with objections, sentiment, and next steps</li>
          <li>Draft follow‑up email & calendar reminder</li>
          <li>Create HubSpot Note & Task in one click</li>
        </ul>
        <div className="flex gap-2 pt-2">
          <button onClick={onStart} className="px-4 py-2 rounded-xl bg-gray-900 text-white">Try the demo</button>
          <button className="px-4 py-2 rounded-xl border">View wireframe</button>
        </div>
      </div>
      <div className="bg-white border rounded-2xl p-4 shadow-sm">
        <MockCallCard />
      </div>
    </section>
  );
}

function Ingest({ onNext }){
  return (
    <section className="space-y-5">
      <h3 className="text-xl font-semibold">1) Ingest transcript</h3>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-2xl p-4 space-y-3">
          <label className="text-sm font-medium">Paste transcript</label>
          <textarea className="w-full h-48 p-3 border rounded-lg focus:outline-none focus:ring" placeholder="Paste call transcript here…" defaultValue={sampleTranscript}></textarea>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Contact Email" placeholder="buyer@company.com" defaultValue="buyer@example.com" />
            <Input label="Deal ID (optional)" placeholder="123456789" />
          </div>
          <button onClick={onNext} className="w-full px-4 py-2 rounded-xl bg-gray-900 text-white">Analyze with AI</button>
        </div>
        <div className="bg-white border rounded-2xl p-4 space-y-3">
          <label className="text-sm font-medium">Or upload</label>
          <div className="border-2 border-dashed rounded-lg p-6 text-center text-sm text-gray-500">Drop .txt / .vtt / .srt here</div>
          <div className="grid grid-cols-2 gap-3">
            <Select label="Source" options={["Manual","Zoom","Google Meet","Teams"]} />
            <Select label="Language" options={["English","Spanish","French","Filipino"]} />
          </div>
          <p className="text-xs text-gray-500">Tip: For demo, paste the transcript and click Analyze.</p>
        </div>
      </div>
    </section>
  );
}

function Analysis({ onNext, onBack }){
  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">2) AI analysis</h3>
        <div className="flex gap-2">
          <button onClick={onBack} className="px-3 py-1.5 rounded-xl border">Back</button>
          <button onClick={onNext} className="px-3 py-1.5 rounded-xl bg-gray-900 text-white">Continue</button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-white border rounded-2xl p-4 space-y-3 lg:col-span-2">
          <h4 className="font-medium">Call summary</h4>
          <p className="text-sm leading-6">{mockAI.meeting_summary}</p>
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <PillList title="Objections" items={mockAI.objections} />
            <PillList title="Risks" items={mockAI.risks} tone="danger" />
          </div>
        </div>

        <div className="bg-white border rounded-2xl p-4 space-y-4">
          <h4 className="font-medium">Qualification (BANT)</h4>
          <KeyVal k="Budget" v={mockAI.qualification.budget} />
          <KeyVal k="Authority" v={mockAI.qualification.authority} />
          <KeyVal k="Need" v={mockAI.qualification.need} />
          <KeyVal k="Timeline" v={mockAI.qualification.timeline} />
          <div className="pt-2 flex items-center justify-between">
            <span className="text-sm">Lead Score</span>
            <span className="text-lg font-semibold">{mockAI.lead_score}</span>
          </div>
          <SentimentGauge label={mockAI.sentiment.label} confidence={mockAI.sentiment.confidence} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-2xl p-4 space-y-3">
          <h4 className="font-medium">Next steps</h4>
          <ul className="text-sm list-disc pl-5 space-y-1">
            {mockAI.next_steps.map((s, i) => (
              <li key={i}><span className="font-medium">{s.owner}</span>: {s.action} (in {s.due_in_days}d)</li>
            ))}
          </ul>
        </div>
        <div className="bg-white border rounded-2xl p-4 space-y-3">
          <h4 className="font-medium">Draft follow‑up email</h4>
          <div className="text-xs text-gray-500">Subject</div>
          <div className="text-sm font-medium">{mockAI.email.subject}</div>
          <div className="mt-2 p-3 border rounded-lg bg-gray-50 whitespace-pre-wrap text-sm">{mockAI.email.body_markdown}</div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 rounded-xl border">Copy</button>
            <button className="px-3 py-1.5 rounded-xl border">Edit</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function CRMActions({ onNext, onBack }){
  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">3) CRM actions</h3>
        <div className="flex gap-2">
          <button onClick={onBack} className="px-3 py-1.5 rounded-xl border">Back</button>
          <button onClick={onNext} className="px-3 py-1.5 rounded-xl bg-gray-900 text-white">Continue</button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card title="Create HubSpot Note" desc="Summary + objections + next steps" cta="Create Note" />
        <Card title="Create Task" desc="Follow‑up email & reminder" cta="Create Task" />
        <Card title="Update Properties" desc="Sentiment, score, stage" cta="Update" />
      </div>

      <div className="bg-white border rounded-2xl p-4">
        <h4 className="font-medium mb-2">Deal visualization</h4>
        <div className="grid sm:grid-cols-4 gap-3 text-sm">
          <KV k="Stage" v="Discovery" />
          <KV k="Sentiment" v="Positive" />
          <KV k="Close Probability" v="62%" />
          <KV k="Next Action" v="Send pilot quote" />
        </div>
        <div className="mt-4 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-gray-900" style={{ width: "62%" }} />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-xs text-gray-500">*These buttons are mocked. Wire to APIs later.*</div>
        <button className="px-4 py-2 rounded-xl bg-emerald-600 text-white">Demo: Run All</button>
      </div>
    </section>
  );
}

function Settings({ onBack }){
  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">4) Settings</h3>
        <button onClick={onBack} className="px-3 py-1.5 rounded-xl border">Back</button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-2xl p-4 space-y-3">
          <h4 className="font-medium">HubSpot Connection</h4>
          <Input label="Private App Token" placeholder="pat-***" />
          <Input label="Portal ID" placeholder="123456" />
          <p className="text-xs text-gray-500">Scopes: notes.write, tasks.write, contacts.read</p>
        </div>
        <div className="bg-white border rounded-2xl p-4 space-y-3">
          <h4 className="font-medium">LLM Provider</h4>
          <Select label="Model" options={["gpt-4o-mini","gpt-4.1-mini","claude-3-haiku"]} />
          <Input label="API Key" placeholder="sk-***" />
          <p className="text-xs text-gray-500">Use JSON mode for structured output.</p>
        </div>
      </div>

      <div className="bg-white border rounded-2xl p-4 space-y-3">
        <h4 className="font-medium">Automation toggles</h4>
        <Toggle label="Auto‑create Note" />
        <Toggle label="Auto‑create Task" />
        <Toggle label="Update Sentiment & Score" />
        <Toggle label="Slack alert on negative sentiment" />
      </div>
    </section>
  );
}

// ---------- UI bits ----------
function Input({ label, ...props }){
  return (
    <label className="text-sm w-full">
      <div className="mb-1 text-gray-700 font-medium">{label}</div>
      <input {...props} className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring" />
    </label>
  );
}

function Select({ label, options = [] }){
  return (
    <label className="text-sm w-full">
      <div className="mb-1 text-gray-700 font-medium">{label}</div>
      <select className="w-full border rounded-lg px-3 py-2 bg-white">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

function Card({ title, desc, cta }){
  return (
    <div className="bg-white border rounded-2xl p-4">
      <h4 className="font-medium">{title}</h4>
      <p className="text-sm text-gray-600 mt-1">{desc}</p>
      <button className="mt-3 px-3 py-1.5 rounded-xl border w-full">{cta}</button>
    </div>
  );
}

function PillList({ title, items = [], tone }){
  return (
    <div>
      <div className="text-sm font-medium mb-2">{title}</div>
      <div className="flex flex-wrap gap-2">
        {items.map((x, i) => (
          <span key={i} className={`px-2.5 py-1 rounded-full text-xs border ${tone === "danger" ? "border-red-300 text-red-700 bg-red-50" : ""}`}>{x}</span>
        ))}
      </div>
    </div>
  );
}

function KeyVal({ k, v }){
  return (
    <div className="text-sm flex items-start justify-between gap-4">
      <span className="text-gray-500">{k}</span>
      <span className="font-medium text-right">{v}</span>
    </div>
  );
}

function KV({ k, v }){
  return (
    <div>
      <div className="text-xs text-gray-500">{k}</div>
      <div className="text-sm font-medium">{v}</div>
    </div>
  );
}

function SentimentGauge({ label, confidence }){
  const pct = Math.round((confidence || 0) * 100);
  return (
    <div className="border rounded-xl p-3">
      <div className="flex items-center justify-between text-sm">
        <span>Sentiment: <span className="font-medium capitalize">{label}</span></span>
        <span className="font-medium">{pct}%</span>
      </div>
      <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className="h-full bg-gray-900" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function MockCallCard(){
  return (
    <div className="border rounded-xl p-3 text-sm">
      <div className="flex items-center justify-between">
        <div className="font-medium">Discovery Call – Acme Corp</div>
        <span className="text-xs text-gray-500">30:00</span>
      </div>
      <div className="mt-3 bg-gray-50 rounded-lg p-3 h-28 overflow-auto text-gray-600">
        <p>Buyer: "We need 50 seats by October, but we have security concerns and need SOC2."</p>
        <p>Rep: "We can provide SOC2 and a pilot in two weeks."</p>
        <p>Buyer: "Pricing is a concern if we add SSO."</p>
      </div>
      <div className="mt-3 flex gap-2">
        <button className="px-3 py-1.5 rounded-xl border">Highlight keywords</button>
        <button className="px-3 py-1.5 rounded-xl border">Auto‑summary</button>
      </div>
    </div>
  );
}

function Toggle({ label }){
  const [on, setOn] = useState(true);
  return (
    <button onClick={() => setOn(!on)} className={`w-full flex items-center justify-between px-3 py-2 border rounded-xl ${on ? "bg-gray-900 text-white border-gray-900" : ""}`}>
      <span className="text-sm">{label}</span>
      <span className="text-xs opacity-80">{on ? "On" : "Off"}</span>
    </button>
  );
}

function KeyValRow({ k, v }){ return <div className="text-sm flex justify-between"><span className="text-gray-500">{k}</span><span className="font-medium">{v}</span></div>; }

// ---------- Mock data (replace with API output) ----------
const mockAI = {
  meeting_summary: "Acme needs 50 seats by Oct with SOC2 and SSO. Pricing is sensitive; pilot in 2 weeks will unblock security review. Decision maker: Dana (CTO). Next steps: send pilot quote and security docs.",
  sentiment: { label: "positive", confidence: 0.78 },
  objections: ["Pricing with SSO", "Security review"],
  risks: ["Strict October deadline"],
  buying_roles: [{ name: "Dana", role: "decision_maker" }],
  qualification: { budget: "Mid (needs SSO add‑on)", authority: "CTO owns decision", need: "Scale to 50 seats, SOC2", timeline: "Pilot 2 weeks; close by Oct" },
  next_steps: [
    { owner: "rep", action: "Send pilot quote & SOC2 docs", due_in_days: 1 },
    { owner: "buyer", action: "Confirm pilot start date", due_in_days: 3 }
  ],
  lead_score: 72,
  email: {
    subject: "Recap + Pilot Quote for Acme (SOC2 & SSO)",
    body_markdown: `Hi Dana,\n\nGreat speaking today. Quick recap:\n• 50 seats by Oct\n• SOC2 + SSO required\n• 2‑week pilot to unblock security review\n\nAttached is the pilot quote and our SOC2 package. If the 9/2 start works, I’ll book a 20‑min kickoff.\n\nBest,\nYour Name`
  }
};

const sampleTranscript = `Rep: Thanks for taking the time today.\nBuyer: We need to roll out to 50 users by October, but we have security concerns and need SOC2.\nRep: We can provide SOC2 and a 2‑week pilot. How important is SSO?\nBuyer: Pricing is a concern if we add SSO.\nRep: Understood. We can include an SSO add‑on in the quote. Who besides you will sign off?\nBuyer: Dana, our CTO, is the decision maker.`;


