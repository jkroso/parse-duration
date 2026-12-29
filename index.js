import en from './locale/en.js'

const durationRE = /(\d+(?::\d+){1,2}(?:\.\d*)?|(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?)\s*((?:\p{L}[\p{L}\p{M}]{0,13})?)/gu

// a leading minus: ASCII hyphen-minus or U+2212 MINUS SIGN, which Intl prints in eg. sv, fi and nb
const minusRE = /^\s*[-\u2212]/

// combining marks, eg. the accent in a decomposed é
const markRE = /\p{M}/u

parse.unit = en

// group/placeholder cleanup regex — rebuilt only when the locale strings change
let groupRE, placeholder = null, group

// clock separator regex for locales that write clock times with another sign than `:`, eg. 1.30.00 in id
let clockRE = null, clock

// escape characters with a special meaning inside a regex character class
const classEscape = str => str.replace(/[\\[\]^-]/g, '\\$&')

/**
 * look up a unit name, ignoring case and a trailing plural `s`;
 * accents are composed only if the name is not found as is, so that known units cost nothing extra
 *
 * @param {object} unit
 * @param {string} name
 * @return {number|undefined}
 */
const lookupUnit = (unit, name) => {
  name = String(name).toLowerCase()
  return unit[name] ?? (name.endsWith('s') ? unit[name.slice(0, -1)] : undefined)
    ?? (markRE.test(name) ? lookupUnit(unit, name.normalize().replace(/\p{M}/gu, '')) : undefined)
}

/**
 * next smaller unit than `v`, eg. h -> m;
 * walks the prototypes itself, since `for in` collects every inherited key before the first step
 *
 * @param {object} unit
 * @param {number} v
 * @return {number|undefined}
 */
const smaller = (unit, v) => {
  for (let o = unit; o; o = Object.getPrototypeOf(o))
    for (const u of Object.keys(o)) if (unit[u] < v && typeof unit[u] == 'number') return unit[u]
}

/**
 * convert `str` to ms
 *
 * @param {string} str
 * @param {string} format
 * @return {number|null}
 */
export default function parse(str = '', format = 'ms') {
  let result = null, prev, unit = parse.unit
  const formatUnit = lookupUnit(unit, format)
  const f = typeof formatUnit == 'number' && formatUnit || 1

  if (unit.placeholder !== placeholder || unit.group !== group) {
    placeholder = unit.placeholder
    group = unit.group
    const separators = `${placeholder ?? ''}${group ?? ''}`
    const space = [...separators].filter(c => /\s/.test(c))
    const punct = [...separators].filter(c => !/\s/.test(c) && c !== '.')
    // whitespace only groups digits in threes, eg. 10 000; otherwise it
    // separates segments, eg. the inferred units in 1h 30 15
    const alternatives = [
      punct.length && `[${classEscape(punct.join(''))}](?=\\d)`,
      // a single dot not followed by three digits is a decimal point, eg. 1.5 in de-CH and es-MX
      separators.includes('.') && '\\.(?:(?<!(?<!\\d)0\\.)(?=\\d{3}(?!\\d))|(?=\\d+[.,]\\d)|(?<=\\.\\d+\\.)(?=\\d))',
      space.length && `[${classEscape(space.join(''))}](?=\\d{3}(?!\\d))`
    ].filter(Boolean)
    groupRE = alternatives.length
      ? new RegExp(`(\\d)(?:${alternatives.join('|')})`, 'g')
      : new RegExp('(?!)', 'g')
  }

  if (unit.clock !== clock) {
    clock = unit.clock
    // a clock segment has exactly two digits, a digit group has three
    clockRE = typeof clock == 'string' && clock && clock !== ':'
      ? new RegExp(`(?<=\\d)[${classEscape(clock)}](?=\\d{2}(?!\\d))`, 'g')
      : null
  }

  str = String(str)
  let s = clockRE ? str.replace(clockRE, ':') : str // read the locale clock separator as `:`
  s = s.replace(groupRE, '$1') // clean up group separators / placeholders
  if (unit.decimal !== '.') s = s.replaceAll(unit.decimal, '.') // normalize decimal separator

  durationRE.lastIndex = 0
  for (let m; (m = durationRE.exec(s));) {
    const segs = m[1].split(':')
    // if no units: clock ends in seconds, else find next smallest units or fall back to format value
    // eg. 1:30:00 -> 1h30m0s, 1:30 -> 1m30s, 1h30 -> 1h30m
    let v = m[2] ? lookupUnit(unit, m[2])
      : segs.length > 1 ? 1000 * 60 ** (segs.length - 1)
      : prev ? smaller(unit, prev) : f

    // clock segments descend through units, eg. 1:30 h -> 1h30m
    for (let i = 0; i < segs.length; i++) {
      if (i) v = smaller(unit, v)
      if (typeof v == 'number') result = (result || 0) + segs[i] * v
    }
    prev = v
  }

  return result && ((result / f) * (minusRE.test(str) ? -1 : 1))
}
