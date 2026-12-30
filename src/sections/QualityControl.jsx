import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { runRequest, runSuite, testCases } from '../qa/mock'
import { useCapabilities } from '../hooks/useMotion'
import Tabs from '../components/Tabs'
import SectionHead from '../components/SectionHead'

const views = ['API console', 'Test cases', 'Execution status', 'Bug report', 'Regression']
const json = (v) => JSON.stringify(v, null, 2)

const Code = ({ children }) => (
  <pre tabIndex={0} className="overflow-x-auto border border-deep bg-midnight p-4 font-mono text-sm leading-relaxed">
    {children}
  </pre>
)

// Highlights a specific JSON response key so failures point directly to the offending field.
function HighlightedJson({ data, highlightKey, isError }) {
  const lines = json(data).split('\n')
  return (
    <pre tabIndex={0} className="overflow-x-auto border border-deep bg-midnight p-4 font-mono text-sm leading-relaxed">
      {lines.map((line, idx) => {
        const hit = highlightKey && line.includes(`"${highlightKey}":`)
        return (
          <span
            key={idx}
            className={`block ${
              hit
                ? isError
                  ? '-mx-2 border-l-2 border-flame bg-flame/15 px-2 text-flame'
                  : '-mx-2 border-l-2 border-electric bg-electric/15 px-2 text-steel'
                : 'text-steel/90'
            }`}
          >
            {line}
          </span>
        )
      })}
    </pre>
  )
}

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

function Console({ selectedCase, onSelectCase }) {
  const { reduced } = useCapabilities()
  const [build, setBuild] = useState('1.0')
  const [res, setRes] = useState(() => {
    const tc = testCases[selectedCase]
    return { build: '1.0', ...runRequest(tc.request, '1.0') }
  })
  const [runCount, setRunCount] = useState(0)

  const tc = testCases[selectedCase]
  const req = tc.request
  const expected = tc.expected
  const matches = res ? res.status === expected : null

  const execute = (caseIndex = selectedCase, targetBuild = build) => {
    const target = testCases[caseIndex]
    const out = runRequest(target.request, targetBuild)
    setRes({ build: targetBuild, ...out })
    setRunCount((n) => n + 1)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <label htmlFor="req" className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-silver">
            Test case
          </label>
          <select
            id="req"
            name="req"
            value={selectedCase}
            onChange={(e) => {
              const next = +e.target.value
              onSelectCase(next)
              setRes(null)
            }}
            className="select-field w-full"
          >
            {testCases.map((c, j) => (
              <option key={c.id} value={j}>{c.id} ({c.type}) — {c.title}</option>
            ))}
          </select>
        </div>
        <div className="sm:w-48">
          <label htmlFor="sim-build" className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-silver">
            Target build
          </label>
          <select
            id="sim-build"
            name="sim-build"
            value={build}
            onChange={(e) => {
              const nextBuild = e.target.value
              setBuild(nextBuild)
              if (res) execute(selectedCase, nextBuild)
            }}
            className="select-field w-full"
          >
            <option value="1.0">Build 1.0 (buggy)</option>
            <option value="1.1">Build 1.1 (fixed)</option>
          </select>
        </div>
        <button type="button" className="btn-hot shrink-0" onClick={() => execute()}>
          Run test
        </button>
      </div>

      {/* Expected vs Actual outcome strip */}
      <div className="grid gap-3 border border-deep bg-midnight/70 p-4 sm:grid-cols-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-silver">Expected status</p>
          <p className="mt-1 font-mono text-lg font-bold text-steel tabular-nums">HTTP {expected}</p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-silver">Simulated actual</p>
          <p className={`mt-1 font-mono text-lg font-bold tabular-nums ${res ? (matches ? 'text-electric' : 'text-flame') : 'text-silver'}`}>
            {res ? `HTTP ${res.status}` : '—'}
          </p>
        </div>
        <div className="flex items-center sm:justify-end">
          {res ? (
            <Verdict ok={matches} />
          ) : (
            <span className="status-pill border border-silver/25 text-silver">Ready</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="min-w-0">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="font-mono text-xs uppercase tracking-wider text-silver">Request payload</p>
            <span className="font-mono text-xs text-electric">{req.method} {req.path}</span>
          </div>
          <Code>{req.body ? json(req.body) : '// No request body'}</Code>
        </div>

        <motion.div
          key={`${selectedCase}-${build}-${runCount}`}
          initial={reduced ? false : { opacity: 0.4, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          aria-live="polite"
          className="min-w-0"
        >
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="font-mono text-xs uppercase tracking-wider text-silver">
              Simulated response {res ? `· Build ${res.build}` : ''}
            </p>
            {res && tc.highlightField && (
              <span className={`font-mono text-[11px] ${matches ? 'text-electric' : 'text-flame'}`}>
                Field: &ldquo;{tc.highlightField}&rdquo;
              </span>
            )}
          </div>
          {res ? (
            <HighlightedJson data={res.body} highlightKey={tc.highlightField} isError={!matches} />
          ) : (
            <Code>Press Run test to execute this case against the simulated API.</Code>
          )}
        </motion.div>
      </div>

      {res && !matches && (
        <p className="border-l-2 border-flame bg-flame/10 px-4 py-2.5 text-sm text-steel" role="status">
          <strong className="text-flame">Assertion failed:</strong> {tc.failNote} Switch to <strong>Build 1.1 (fixed)</strong> to verify the fix.
        </p>
      )}
    </div>
  )
}

function Cases({ selectedCase, onOpenInConsole }) {
  const t = testCases[selectedCase]
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <ul className="border border-deep bg-midnight/40">
        {testCases.map((c, j) => (
          <li key={c.id} className="border-b border-deep/70 last:border-b-0">
            <button
              type="button"
              onClick={() => onOpenInConsole(j, false)}
              aria-pressed={selectedCase === j}
              className="case-btn"
            >
              <span className="font-mono text-xs text-electric tabular-nums">{c.id}</span>{' '}
              <span>{c.title}</span>
              <span className="ml-2 font-mono text-[11px] uppercase text-silver">{c.type}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="min-w-0 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="status-pill border border-electric/30 bg-deep text-electric">{t.type} test</span>
          <span className="font-mono text-xs text-silver tabular-nums">Expect HTTP {t.expected}</span>
        </div>
        <p className="text-silver">
          Send <code className="font-mono text-steel">{t.request.method} {t.request.path}</code> and verify status{' '}
          <code className="font-mono text-steel tabular-nums">{t.expected}</code>.
        </p>
        <Code>{json(t.request)}</Code>
        <button type="button" className="btn-cool text-sm" onClick={() => onOpenInConsole(selectedCase, true)}>
          Open in API console →
        </button>
      </div>
    </div>
  )
}

function Execution({ onRunCaseInConsole }) {
  const [results, setResults] = useState(null)
  const [suiteBuild, setSuiteBuild] = useState('1.0')
  const passed = results?.filter((r) => r.passed).length ?? 0
  const pct = results ? Math.round((passed / results.length) * 100) : 0

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <select
          id="suite-build"
          name="suite-build"
          aria-label="Suite target build"
          value={suiteBuild}
          onChange={(e) => { setSuiteBuild(e.target.value); setResults(null) }}
          className="select-field"
        >
          <option value="1.0">Build 1.0 (buggy)</option>
          <option value="1.1">Build 1.1 (fixed)</option>
        </select>
        <button type="button" className="btn-hot" onClick={() => setResults(runSuite(suiteBuild))}>
          Run simulated suite
        </button>
        <p className="font-mono text-sm text-silver tabular-nums" aria-live="polite">
          {results
            ? `${passed} / ${results.length} passed on build ${suiteBuild} (${pct}%).`
            : 'Select a build and run all 5 simulated cases.'}
        </p>
      </div>

      {/* Visual pass bar */}
      <div className="h-1.5 w-full overflow-hidden bg-midnight" aria-hidden="true">
        <div
          className={`h-full transition-[width] duration-500 ${results && passed < results.length ? 'bg-flame' : 'bg-electric'}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      <ul className="border border-deep bg-midnight/50">
        {testCases.map((c, i) => {
          const r = results?.[i]
          return (
            <li
              key={c.id}
              className="flex flex-wrap items-center justify-between gap-2 border-t border-deep px-4 py-3 first:border-t-0"
            >
              <button
                type="button"
                onClick={() => onRunCaseInConsole(i)}
                className="text-left transition-colors hover:text-electric"
                title={`Inspect ${c.id} in API console`}
              >
                <span className="mr-2 font-mono text-xs text-electric tabular-nums">{c.id}</span>
                <span>{c.title}</span>
              </button>
              <div className="flex items-center gap-3">
                {r && (
                  <span className="font-mono text-xs text-silver tabular-nums">
                    exp {r.expected} / got {r.actual}
                  </span>
                )}
                {r ? (
                  <Verdict ok={r.passed} />
                ) : (
                  <span className="status-pill border border-silver/25 text-silver">Waiting</span>
                )}
              </div>
            </li>
          )
        })}
      </ul>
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
  const [selectedCase, setSelectedCase] = useState(3) // Default to TC-04 so the defect is immediately clear

  const openInConsole = (idx, jump = true) => {
    setSelectedCase(idx)
    if (jump) setView(0)
  }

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
            {view === 0 && <Console selectedCase={selectedCase} onSelectCase={setSelectedCase} />}
            {view === 1 && <Cases selectedCase={selectedCase} onOpenInConsole={openInConsole} />}
            {view === 2 && <Execution onRunCaseInConsole={(idx) => openInConsole(idx, true)} />}
            {view === 3 && <Bug />}
            {view === 4 && <Regression />}
          </Tabs>
        </div>
      </div>
    </section>
  )
}
