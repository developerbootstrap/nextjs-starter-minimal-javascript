import { create } from 'zustand'

/**
 * Counter store example
 * Demonstrates Zustand store usage with JavaScript in Next.js
 *
 * @typedef {Object} CounterState
 * @property {number} count - Current count value
 * @property {number[]} history - History of count values
 * @property {function(): number} doubleCount - Returns double the current count
 * @property {function(): boolean} isEven - Returns true if count is even
 * @property {function(): boolean} canUndo - Returns true if undo is possible
 * @property {function(): void} increment - Increment count by 1
 * @property {function(): void} decrement - Decrement count by 1
 * @property {function(): void} reset - Reset count to 0
 * @property {function(): void} undo - Undo last count change
 * @property {function(number): void} setCount - Set count to specific value
 * @property {function(number=): Promise<void>} incrementAsync - Increment after delay
 */

/**
 * Counter store hook
 * @returns {CounterState} Counter store state and actions
 */
export const useCounterStore = create((set, get) => ({
  // Initial state
  count: 0,
  history: [],

  // Computed values (getters)
  doubleCount: () => get().count * 2,
  isEven: () => get().count % 2 === 0,
  canUndo: () => get().history.length > 0,

  // Actions
  increment: () =>
    set(state => ({
      history: [...state.history, state.count],
      count: state.count + 1,
    })),

  decrement: () =>
    set(state => ({
      history: [...state.history, state.count],
      count: state.count - 1,
    })),

  reset: () =>
    set(state => ({
      history: [...state.history, state.count],
      count: 0,
    })),

  undo: () =>
    set(state => {
      if (state.history.length > 0) {
        return {
          history: state.history.slice(0, -1),
          count: state.history[state.history.length - 1],
        }
      }
      return state
    }),

  setCount: value =>
    set(state => {
      if (typeof value === 'number' && !isNaN(value)) {
        return {
          history: [...state.history, state.count],
          count: value,
        }
      }
      return state
    }),

  // Async action example
  incrementAsync: async (delay = 1000) => {
    return new Promise(resolve => {
      setTimeout(() => {
        get().increment()
        resolve()
      }, delay)
    })
  },
}))
