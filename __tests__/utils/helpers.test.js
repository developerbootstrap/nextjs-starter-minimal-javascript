import {
  capitalize,
  debounce,
  deepClone,
  formatBytes,
  formatDate,
  formatDateTime,
  formatNumber,
  generateId,
  getFileExtension,
  isEmpty,
  isValidEmail,
  isValidUrl,
  sleep,
  throttle,
  truncate,
} from '@/utils'

describe('formatting', () => {
  const date = new Date(2026, 0, 15, 9, 30)

  it('formats dates and numbers for en-US', () => {
    expect(formatDate(date)).toBe('January 15, 2026')
    expect(formatDateTime(date)).toContain('Jan 15, 2026')
    expect(formatNumber(1234567)).toBe('1,234,567')
  })

  it('truncates only long strings', () => {
    expect(truncate('short', 10)).toBe('short')
    expect(truncate('a longer string', 8)).toBe('a longer...')
  })

  it('capitalizes and tolerates empty input', () => {
    expect(capitalize('hELLO')).toBe('Hello')
    expect(capitalize('')).toBe('')
  })

  it('formats byte sizes', () => {
    expect(formatBytes(0)).toBe('0 Bytes')
    expect(formatBytes(1536)).toBe('1.5 KB')
    expect(formatBytes(1536, -1)).toBe('2 KB')
    expect(formatBytes(0.5)).toBe('0.5 Bytes')
    expect(formatBytes(-5)).toBe('0 Bytes')
    expect(formatBytes(Number.NaN)).toBe('0 Bytes')
    expect(formatBytes(1024 ** 9)).toBe('1024 YB')
  })

  it('reads file extensions', () => {
    expect(getFileExtension('photo.final.png')).toBe('png')
    expect(getFileExtension('.env')).toBe('')
    expect(getFileExtension('README')).toBe('')
  })

  it('generates distinct ids', () => {
    expect(generateId()).not.toBe(generateId())
  })
})

describe('validation', () => {
  it.each([null, undefined, '  ', [], {}])('treats %p as empty', value => {
    expect(isEmpty(value)).toBe(true)
  })

  it.each(['a', [1], { a: 1 }, 0])('treats %p as not empty', value => {
    expect(isEmpty(value)).toBe(false)
  })

  it('validates email addresses and URLs', () => {
    expect(isValidEmail('user@example.com')).toBe(true)
    expect(isValidEmail('user@example')).toBe(false)
    expect(isValidUrl('https://example.com')).toBe(true)
    expect(isValidUrl('not a url')).toBe(false)
  })
})

describe('deepClone', () => {
  it('copies nested values without sharing references', () => {
    const source = { when: new Date(0), list: [{ id: 1 }], empty: null }
    const copy = deepClone(source)

    expect(copy).toEqual(source)
    expect(copy.when).not.toBe(source.when)
    expect(copy.list[0]).not.toBe(source.list[0])
    expect(deepClone('text')).toBe('text')
  })
})

describe('timing', () => {
  beforeEach(() => jest.useFakeTimers())
  afterEach(() => jest.useRealTimers())

  it('debounces to the last call', () => {
    const spy = jest.fn()
    const run = debounce(spy, 100)

    run(1)
    run(2)
    jest.advanceTimersByTime(100)

    expect(spy).toHaveBeenCalledTimes(1)
    expect(spy).toHaveBeenCalledWith(2)
  })

  it('throttles calls inside the window', () => {
    const spy = jest.fn()
    const run = throttle(spy, 100)

    run()
    run()
    jest.advanceTimersByTime(100)
    run()

    expect(spy).toHaveBeenCalledTimes(2)
  })

  it('resolves sleep after the delay', async () => {
    const pending = sleep(50)
    jest.advanceTimersByTime(50)

    await expect(pending).resolves.toBeUndefined()
  })
})
