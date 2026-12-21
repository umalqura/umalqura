import { describe, expect, test } from 'bun:test';
import { format } from '../src/format';
import en from '../src/locale/en';

describe('format quoted literals', () => {
  test('renders quoted literal strings in mask instead of undefined', () => {
    const dt = new Date(2020, 3, 24, 10, 30, 0);
    expect(format(dt, "'Year:' yyyy", en, 1441, 9, 1, 35, 5)).toBe('Year: 1441');
    expect(format(dt, '"Hijri" yyyy-MM-dd', en, 1441, 9, 1, 35, 5)).toBe('Hijri 1441-09-01');
  });
});
