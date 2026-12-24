import { useCounterStore } from '@/stores/counter'

const state = () => useCounterStore.getState()

describe('useCounterStore', () => {
  beforeEach(() => useCounterStore.setState({ count: 0, history: [] }))
  afterEach(() => jest.useRealTimers())

  it('increments, decrements and reports derived values', () => {
    state().increment()
    state().increment()
    state().decrement()

    expect(state().count).toBe(1)
    expect(state().doubleCount()).toBe(2)
    expect(state().isEven()).toBe(false)
    expect(state().canUndo()).toBe(true)
  })

  it('resets and undoes', () => {
    state().setCount(5)
    state().reset()
    expect(state().count).toBe(0)

    state().undo()
    expect(state().count).toBe(5)
  })

  it('ignores undo without history and invalid values', () => {
    state().undo()
    state().setCount('5')
    state().setCount(Number.NaN)

    expect(state().count).toBe(0)
    expect(state().canUndo()).toBe(false)
  })

  it('increments after a delay', async () => {
    jest.useFakeTimers()
    const custom = state().incrementAsync(10)
    jest.advanceTimersByTime(10)
    await custom
    const standard = state().incrementAsync()
    jest.advanceTimersByTime(1000)
    await standard

    expect(state().count).toBe(2)
  })
})
