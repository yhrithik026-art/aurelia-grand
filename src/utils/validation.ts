/** Lightweight validators for demo forms. */

export const isEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

export const isPhone = (value: string): boolean =>
  /^[+\d][\d\s().-]{6,}$/.test(value.trim());

export const isRequired = (value: string): boolean => value.trim().length > 0;

export const minLength = (value: string, n: number): boolean =>
  value.trim().length >= n;
