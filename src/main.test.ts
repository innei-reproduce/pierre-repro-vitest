import { expect } from 'vitest'
import { it, describe } from 'vitest'
import { MultiFileDiff } from '@pierre/diffs/react'
describe('main', () => {
  it('should be true', () => {
    expect(true).toBe(true)
  })

  it('should render the diff', () => {
    expect(MultiFileDiff).toBeDefined()
  })
})
