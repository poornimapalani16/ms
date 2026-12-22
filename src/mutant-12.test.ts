import { ms } from './index';

describe('ms() rejects values that are neither string nor number', () => {
  it.each([
    ['undefined', undefined],
    ['null', null],
    ['boolean', true],
    ['plain object', {}],
    ['array', []],
  ])('throws for %s instead of formatting it', (_label, value) => {
    expect(() => ms(value as unknown as string)).toThrow(
      'Value provided to ms() must be a string or number.',
    );
  });
});
