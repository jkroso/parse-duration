type Known = {
  y: 31557600000
  mo: 2629800000
  w: 604800000
  d: 86400000
  h: 3600000
  m: 60000
  s: 1000
  ms: 1
  us: 1e-3
  ns: 1e-6
}

type Settings = {
  group: string;
  decimal: string;
  placeholder?: string;
  clock?: string;
}

export type Units = Known & Settings & { [key: string]: number }

/** Units as assigned to `parse.unit`: the index signature must cover the string settings too. */
export type Locale = Known & Settings & { [key: string]: number | string | undefined }

declare const durationRE: RegExp;

declare const parse: {
  /**
   * Convert a string to milliseconds.
   *
   * @param {string} str - The string to parse.
   * @param {string} format - The format to use for conversion (default is 'ms').
   * @returns {number|null} - The parsed duration in milliseconds.
   */
  (str?: string, format?: string): number | null;
  get unit(): Units;
  set unit(unit: Locale);
}

export default parse;
