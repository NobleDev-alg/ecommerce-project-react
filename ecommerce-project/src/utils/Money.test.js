import { it, expect, describe } from "vitest";
import { FormatMoney } from "./Money";

describe('formatMoney', () => {
  it ('formats 1999 cents as $19.99', () => {
    expect(FormatMoney(1999)).toBe('$19.99');
  }); 

  it('displays 2 decimals', () => {
    expect(FormatMoney(1090)).toBe('$10.90');
    expect(FormatMoney(100)).toBe('$1.00');
  })

  it('formats 0 cents as $0.00', () => {
    expect(FormatMoney(0)).toBe('$0.00');
  })

  it('formats negative number', () => {
    expect(FormatMoney(-999)).toBe('-$9.99');
  })
})