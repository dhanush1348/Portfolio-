import { useMemo, useState } from 'react'
import { runRequest, runSuite, testCases } from '../qa/mock'
import Tabs from '../components/Tabs'
import SectionHead from '../components/SectionHead'

const views = ['Test cases', 'API console', 'Bug report', 'Execution status', 'Regression']
const json = (v) => JSON.stringify(v, null, 2)
const Code = ({ children }) => (
  <pre tabIndex={0} className="overflow-x-auto border border-deep bg-midnight p-4 font-mono text-sm leading-relaxed">
    {children}
  </pre>
)
const Verdict = ({ ok }) => (
  <span
    className={`status-pill border ${
      ok
        ? 'border-electric/45 bg-electric/10 text-electric'
        : 'border-flame/50 bg-flame/10 text-flame'
    }`}
  >
    <span aria-hidden="true">{ok ? '✓' : '✕'}</span>
    <span>{ok ? 'Pass' : 'Fail'}</span>
  </span>
)

function Cases() {
  const [i, setI] = useState(0)
  const t = testCases[i]
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <ul className="border border-deep bg-midnight/40">
        {testCases.map((c, j) => (
          <li key={c.id} className="border-b border-deep/70 last:border-b-0">
            <button type="button" onClick={() => setI(j)} aria-pressed={i === j} className="case-btn">
              <span className="font-mono text-xs text-electric tabular-nums">{c.id}</span>{' '}
              <span>{c.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="min-w-0">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="status-pill border border-electric/30 bg-deep text-electric">{t.type} test</span>
          <span className="font-mono text-xs text-silver tabular-nums">Expect HTTP {t.expected}</span>
        </div>
        <p className="mb-3 text-silver">
          Send <code className="font-mono text-steel">{t.request.method} {t.request.path}</code> and verify status{' '}
          <code className="font-mono text-steel tabular-nums">{t.expected}</code>.
        </p>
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
  const expected = testCases[i].expected
  const matches = res ? res.status === expected : null

  return (
    <div>
      <label htmlFor="req" className="font-mono text-xs uppercase tracking-wider text-silver">
        Request &amp; Target Build
      </label>
      <div className="mt-2 flex flex-wrap gap-3">
        <select
          id="req"
          name="req"
          value={i}
          onChange={(e) => { setI(+e.target.value); setRes(null) }}
          className="select-field min-w-0 flex-1"
        >
          {testCases.map((c, j) => <option key={c.id} value={j}>{c.id} — {c.title}</option>)}
        </select>
        <select
          id="sim-build"
          name="sim-build"
          aria-label="Simulated build"
          value={build}
          onChange={(e) => { setBuild(e.target.value); setRes(null) }}
          className="select-field"
        >
          <option value="1.0">Build 1.0 (buggy)</option>
          <option value="1.1">Build 1.1 (fixed)</option>
        </select>
        <button type="button" className="btn-hot" onClick={() => setRes(runRequest(req, build))}>
          Send request
        </button>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="min-w-0">
          <p className="mb-1.5 font-mono text-xs uppercase tracking-wider text-silver">Payload</p>
          <Code>{`${req.method} ${req.path}\n${req.body ? json(req.body) : ''}`}</Code>
        </div>
        <div aria-live="polite" className="min-w-0">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="font-mono text-xs uppercase tracking-wider text-silver">Response</p>
            {res && <Verdict ok={matches} />}
          </div>
          <Code>
            {res
              ? `Build ${build} · Status ${res.status} (expected ${expected})\n${json(res.body)}`
              : 'Send the request to see the simulated response.'}
          </Code>
        </div>
      </div>
    </div>
  )
}

function Bug() {
  const rows = [
    ['Severity', 'High'],
    ['Priority', 'P1'],
    ['Environment', 'Simulated booking API, build 1.0'],
    ['Steps to reproduce', 'Send POST /bookings with {"seats": 0}.'],
    ['Expected', '400 with a validation message.'],
    ['Actual', '201 Created. A booking with no seats is stored.'],
    ['Retest', 'Passes on build 1.1 (returns 400).'],
  ]
  return (
    <div className="frame-ticks border border-flame/35 bg-midnight p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-xl">BUG-01: Booking accepts zero seats</h3>
        <Verdict ok={false} />
      </div>
      <dl className="mt-4">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 border-t border-deep py-2.5 sm:grid-cols-[12rem_1fr]">
            <dt className="font-mono text-xs uppercase tracking-wider text-silver">{k}</dt>
            <dd className="text-steel/95">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function Execution() {
  const [results, setResults] = useState(null)
  const passed = results?.filter((r) => r.passed).length ?? 0
  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" className="btn-hot" onClick={() => setResults(runSuite('1.0'))}>
          Run simulated suite
        </button>
        <p className="font-mono text-sm text-silver tabular-nums" aria-live="polite">
          {results
            ? `${passed} of ${results.length} passed, ${results.length - passed} failed on build 1.0.`
            : 'Ready to run 5 simulated cases.'}
        </p>
      </div>
      <ul className="mt-5 border border-deep bg-midnight/50">
        {testCases.map((c, i) => (
          <li
            key={c.id}
            className="flex flex-wrap items-center justify-between gap-2 border-t border-deep px-4 py-3 first:border-t-0"
          >
            <span>
              <span className="mr-2 font-mono text-xs text-electric tabular-nums">{c.id}</span>
              {c.title}
            </span>
            {results ? (
              <Verdict ok={results[i].passed} />
            ) : (
              <span className="status-pill border border-silver/25 text-silver">Waiting</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Regression() {
  const [before, after] = useMemo(() => [runSuite('1.0'), runSuite('1.1')], [])
  const [split, setSplit] = useState(50)
  const tc04Req = testCases[3].request
  const res10 = useMemo(() => runRequest(tc04Req, '1.0'), [tc04Req])
  const res11 = useMemo(() => runRequest(tc04Req, '1.1'), [tc04Req])

  return (
    <div className="space-y-6">
      <p className="text-silver">
        After a fix, the whole suite runs again to confirm the defect is gone and nothing else broke.
      </p>

      {/* Labeled, keyboard-operable before/after build diff slider (beyond-vibe-coded) */}
      <div className="border border-electric/20 bg-midnight p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs uppercase tracking-wider text-silver">
            Interactive diff · TC-04 ({tc04Req.method} {tc04Req.path})
          </p>
          <span className="font-mono text-xs text-electric tabular-nums">
            {split <= 25 ? 'Showing Build 1.1 (fixed)' : split >= 75 ? 'Showing Build 1.0 (buggy)' : 'Comparing 1.0 vs 1.1'}
          </span>
        </div>

        <div className="relative h-36 overflow-hidden border border-deep bg-[#0b1628] sm:h-32">
          {/* Base layer: Build 1.1 (Fixed) */}
          <div className="absolute inset-0 flex flex-col justify-center p-4">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-electric">
                Build 1.1 · Fixed
              </span>
              <Verdict ok={true} />
            </div>
            <p className="font-mono text-xs text-steel sm:text-sm tabular-nums">
              Status {res11.status} · {JSON.stringify(res11.body)}
            </p>
          </div>

          {/* Clipped overlay: Build 1.0 (Buggy) */}
          <div
            className="absolute inset-0 flex flex-col justify-center bg-[#1c1614] p-4"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-flame">
                Build 1.0 · Defect
              </span>
              <Verdict ok={false} />
            </div>
            <p className="font-mono text-xs text-steel sm:text-sm tabular-nums">
              Status {res10.status} · {JSON.stringify(res10.body)}
            </p>
          </div>

          {/* Divider hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-gradient-to-b from-electric via-steel to-flame"
            style={{ left: `${split}%` }}
          />
        </div>

        <div className="mt-4 flex items-center gap-3">
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-flame">1.0</span>
          <input
            type="range"
            min={0}
            max={100}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label="Compare Build 1.0 buggy response and Build 1.1 fixed response"
            className="diff-slider w-full"
          />
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-electric">1.1</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm sm:text-base">
          <thead>
            <tr className="font-mono text-xs uppercase tracking-wider text-silver">
              <th className="py-2 pr-3">Case</th>
              <th className="py-2 pr-3">Build 1.0</th>
              <th className="py-2">Build 1.1</th>
            </tr>
          </thead>
          <tbody>
            {before.map((r, i) => (
              <tr key={r.id} className="border-t border-deep">
                <td className="py-2.5 pr-3">
                  <span className="mr-2 font-mono text-xs text-electric tabular-nums">{r.id}</span>
                  <span className="hidden sm:inline">{r.title}</span>
                </td>
                <td className="py-2.5 pr-3"><Verdict ok={r.passed} /></td>
                <td className="py-2.5"><Verdict ok={after[i].passed} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function QualityControl() {
  const [view, setView] = useState(0)
  const View = [Cases, Console, Bug, Execution, Regression][view]

  return (
    <section id="testing" className="relative bg-deep/35 py-24 sm:py-28">
      <div className="wrap">
        <SectionHead
          num="04"
          label="Testing Lab"
          title="Quality control"
          lede="How I approach testing, shown on a small booking API with one defect planted in it."
        />
        <p className="mt-6 border-l-4 border-flame bg-midnight px-4 py-3 text-sm font-semibold sm:text-base">
          Simulated demonstration, not real test results. Everything runs in your browser on made-up data.
        </p>
        <div className="shadow-flame mt-6 border border-electric/15 bg-[#0b1628] p-4 sm:p-6">
          <Tabs
            label="Testing views"
            items={views}
            value={view}
            onChange={setView}
            className="mb-6 flex flex-wrap gap-1 border-b border-deep"
          >
            <View />
          </Tabs>
        </div>
      </div>
    </section>
  )
}
