import { useMemo, useState } from 'react'
import { runRequest, runSuite, testCases } from '../qa/mock'
import Tabs from '../components/Tabs'

const views = ['Test cases', 'API console', 'Bug report', 'Execution status', 'Regression']
const json = (v) => JSON.stringify(v, null, 2)
const Code = ({ children }) => <pre tabIndex={0} className="overflow-x-auto bg-midnight p-4 font-mono text-sm">{children}</pre>
const Verdict = ({ ok }) => <span className={`font-mono font-bold ${ok ? 'text-electric' : 'text-flame'}`}>{ok ? '✓ Pass' : '✕ Fail'}</span>

function Cases() {
  const [i, setI] = useState(0)
  const t = testCases[i]
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <ul>{testCases.map((c, j) => (
        <li key={c.id}><button type="button" onClick={() => setI(j)} aria-pressed={i === j} className="case-btn">
          <span className="font-mono text-sm text-silver">{c.id}</span> {c.title}</button></li>
      ))}</ul>
      <div>
        <p className="font-semibold">{t.type} test</p>
        <p className="mt-2 text-silver">Send {t.request.method} {t.request.path} and expect status {t.expected}.</p>
        <Code>{json(t.request)}</Code>
      </div>
    </div>
  )
}

function Console() {
  const [i, setI] = useState(0)
  const [build, setBuild] = useState('1.0')
  const [res, setRes] = useState(null)
  const req = testCases[i].request
  return (
    <div>
      <label htmlFor="req" className="font-semibold">Request</label>
      <div className="mt-2 flex flex-wrap gap-3">
        <select id="req" name="req" value={i} onChange={(e) => { setI(+e.target.value); setRes(null) }} className="min-h-11 min-w-0 flex-1 bg-deep px-3">
          {testCases.map((c, j) => <option key={c.id} value={j}>{c.title}</option>)}
        </select>
        <select id="sim-build" name="sim-build" aria-label="Simulated build" value={build} onChange={(e) => { setBuild(e.target.value); setRes(null) }} className="min-h-11 bg-deep px-3">
          <option value="1.0">Build 1.0 (buggy)</option>
          <option value="1.1">Build 1.1 (fixed)</option>
        </select>
        <button type="button" className="btn-hot" onClick={() => setRes(runRequest(req, build))}>Send request</button>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Code>{`${req.method} ${req.path}\n${req.body ? json(req.body) : ''}`}</Code>
        <div aria-live="polite" className="min-w-0"><Code>{res ? `Build ${build} · Status ${res.status}\n${json(res.body)}` : 'Send the request to see the simulated response.'}</Code></div>
      </div>
    </div>
  )
}

function Bug() {
  const rows = [['Severity', 'High'], ['Priority', 'P1'], ['Environment', 'Simulated booking API, build 1.0'], ['Steps to reproduce', 'Send POST /bookings with {"seats": 0}.'], ['Expected', '400 with a validation message.'], ['Actual', '201 Created. A booking with no seats is stored.'], ['Retest', 'Passes on build 1.1.']]
  return (
    <div className="bg-midnight p-5">
      <h3 className="font-display text-xl">BUG-01: Booking accepts zero seats</h3>
      <dl className="mt-4">{rows.map(([k, v]) => <div key={k} className="grid gap-1 border-t border-deep py-2 sm:grid-cols-[12rem_1fr]"><dt className="text-silver">{k}</dt><dd>{v}</dd></div>)}</dl>
    </div>
  )
}

function Execution() {
  const [results, setResults] = useState(null)
  const passed = results?.filter((r) => r.passed).length
  return (
    <div>
      <button type="button" className="btn-hot" onClick={() => setResults(runSuite('1.0'))}>Run simulated suite</button>
      <p className="my-4" aria-live="polite">{results ? `${passed} of ${results.length} passed, ${results.length - passed} failed on simulated build 1.0.` : 'Not run yet.'}</p>
      <ul>{testCases.map((c, i) => (
        <li key={c.id} className="flex flex-wrap justify-between gap-2 border-t border-deep py-2"><span>{c.id} {c.title}</span>{results ? <Verdict ok={results[i].passed} /> : <span className="text-silver">Waiting</span>}</li>
      ))}</ul>
    </div>
  )
}

function Regression() {
  const [before, after] = useMemo(() => [runSuite('1.0'), runSuite('1.1')], [])
  return (
    <div>
      <p className="mb-4 text-silver">After a fix, the whole suite runs again to confirm the defect is gone and nothing else broke.</p>
      <table className="w-full text-left text-sm sm:text-base">
        <thead><tr className="text-silver"><th className="py-2">Case</th><th>Build 1.0</th><th>Build 1.1</th></tr></thead>
        <tbody>{before.map((r, i) => <tr key={r.id} className="border-t border-deep"><td className="py-2 pr-2">{r.id}<span className="hidden sm:inline"> {r.title}</span></td><td><Verdict ok={r.passed} /></td><td><Verdict ok={after[i].passed} /></td></tr>)}</tbody>
      </table>
    </div>
  )
}

export default function QualityControl() {
  const [view, setView] = useState(0)
  const View = [Cases, Console, Bug, Execution, Regression][view]
  return (
    <section id="testing" className="bg-deep/40 py-24">
      <div className="wrap">
        <h2 className="h2">Quality control</h2>
        <p className="lede">How I approach testing, shown on a small booking API with one defect planted in it.</p>
        <p className="mt-6 border-l-4 border-flame bg-midnight px-4 py-3 font-semibold">Simulated demonstration, not real test results. Everything runs in your browser on made-up data.</p>
        <div className="mt-6 border border-deep bg-[#0b1628] p-4 sm:p-6">
          <Tabs label="Testing views" items={views} value={view} onChange={setView} className="mb-6 flex flex-wrap">
            <View />
          </Tabs>
        </div>
      </div>
    </section>
  )
}
