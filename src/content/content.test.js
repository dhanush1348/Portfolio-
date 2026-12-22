import { it, expect } from 'vitest'
import * as c from './portfolio'
it('holds no phone number or unsupported metrics', () => {
  const s = JSON.stringify(c)
  for (const bad of ['95154', '30%', '50+', 'accuracy of']) expect(s).not.toContain(bad)
})
