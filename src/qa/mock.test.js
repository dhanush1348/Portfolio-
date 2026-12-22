import { describe, it, expect } from 'vitest'
import { runSuite } from './mock'
describe('simulated suite', () => {
  it('build 1.0 fails only the seeded zero-seat case', () => {
    expect(runSuite('1.0').filter(r => !r.passed).map(r => r.id)).toEqual(['TC-04'])
  })
  it('build 1.1 passes every case', () => {
    expect(runSuite('1.1').every(r => r.passed)).toBe(true)
  })
})
