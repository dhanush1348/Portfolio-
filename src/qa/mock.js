// Simulated API for the Quality Control demo. Nothing here touches a network
// or reports results from a real project.
export function runRequest({ method, path, body = {} }, build = '1.0') {
  if (method === 'POST' && path === '/login') {
    if (!body.email || !body.password) return { status: 400, body: { error: 'email and password are required' } }
    if (body.password !== 'demo-pass') return { status: 401, body: { error: 'invalid credentials' } }
    return { status: 200, body: { token: 'demo-token' } }
  }
  if (method === 'POST' && path === '/bookings') {
    // Build 1.0 carries a deliberate defect: zero seats is accepted.
    const min = build === '1.0' ? 0 : 1
    if (!Number.isInteger(body.seats) || body.seats < min) return { status: 400, body: { error: 'seats must be at least 1' } }
    return { status: 201, body: { id: 'BK-1001', seats: body.seats } }
  }
  if (method === 'GET' && path.startsWith('/bookings/')) {
    return path === '/bookings/BK-1001'
      ? { status: 200, body: { id: 'BK-1001', seats: 2 } }
      : { status: 404, body: { error: 'booking not found' } }
  }
  return { status: 404, body: { error: 'unknown route' } }
}

export const testCases = [
  {
    id: 'TC-01',
    type: 'Smoke',
    title: 'Valid login returns a token',
    request: { method: 'POST', path: '/login', body: { email: 'user@example.com', password: 'demo-pass' } },
    expected: 200,
    highlightField: 'token',
    failNote: 'Expected a session token to be issued for valid credentials.',
  },
  {
    id: 'TC-02',
    type: 'Negative',
    title: 'Wrong password is rejected',
    request: { method: 'POST', path: '/login', body: { email: 'user@example.com', password: 'nope' } },
    expected: 401,
    highlightField: 'error',
    failNote: 'Expected invalid credentials to be rejected with HTTP 401.',
  },
  {
    id: 'TC-03',
    type: 'Functional',
    title: 'Booking two seats succeeds',
    request: { method: 'POST', path: '/bookings', body: { seats: 2 } },
    expected: 201,
    highlightField: 'seats',
    failNote: 'Expected a valid two-seat booking to be created with HTTP 201.',
  },
  {
    id: 'TC-04',
    type: 'Boundary',
    title: 'Booking zero seats is rejected',
    request: { method: 'POST', path: '/bookings', body: { seats: 0 } },
    expected: 400,
    highlightField: 'seats',
    failNote: 'Defect: Build 1.0 accepted "seats": 0 instead of returning HTTP 400.',
  },
  {
    id: 'TC-05',
    type: 'Negative',
    title: 'Unknown booking returns not found',
    request: { method: 'GET', path: '/bookings/BK-9999' },
    expected: 404,
    highlightField: 'error',
    failNote: 'Expected an unknown booking ID to return HTTP 404.',
  },
]

export function runSuite(build) {
  return testCases.map((t) => {
    const res = runRequest(t.request, build)
    return { ...t, actual: res.status, response: res.body, passed: res.status === t.expected }
  })
}
