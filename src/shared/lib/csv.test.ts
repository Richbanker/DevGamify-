import { describe, it, expect } from 'vitest'
import { toCsv } from './csv'

describe('toCsv', () => {
  it('returns an empty string for no rows', () => {
    expect(toCsv([])).toBe('')
  })

  it('quotes commas, quotes and line feeds', () => {
    expect(toCsv([{ name: 'a,b', note: 'say "hi"' }])).toBe(
      'name,note\n"a,b","say ""hi"""'
    )
    expect(toCsv([{ text: 'line1\nline2' }])).toBe('text\n"line1\nline2"')
  })

  it('quotes standalone carriage returns and CRLF in headers and values', () => {
    expect(toCsv([{ 'first\rname': 'line1\rline2', note: 'line1\r\nline2' }])).toBe(
      '"first\rname",note\n"line1\rline2","line1\r\nline2"'
    )
  })

  it('keeps header order and preserves zero and false', () => {
    expect(toCsv([{ a: 0, b: null }, { b: false, a: 1 }, { a: 2 }])).toBe(
      'a,b\n0,\n1,false\n2,'
    )
  })

  it('prefixes spreadsheet formula-like values with an apostrophe', () => {
    expect(
      toCsv([{ text: '=1+1' }, { text: ' +2' }, { text: '@SUM' }, { text: '-2' }])
    ).toBe("text\n'=1+1\n' +2\n'@SUM\n'-2")
  })
})
