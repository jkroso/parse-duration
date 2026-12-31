
# parse-duration [![Test](https://github.com/jkroso/parse-duration/actions/workflows/test.yml/badge.svg)](https://github.com/jkroso/parse-duration/actions/workflows/test.yml)

Convert a human readable duration to ms.

[![NPM](https://nodei.co/npm/parse-duration.png?mini=true)](https://npmjs.org/package/parse-duration)

## Usage

```js
import parse from 'parse-duration'

// parse different time units
let ns = parse('1ns')       // => 1 / 1e6
let μs = parse('1μs')       // => 1 / 1000
let ms = parse('1ms')       // => 1
let s = parse('1s')         // => ms * 1000
let m = parse('1m')         // => s * 60
let h = parse('1h')         // => m * 60
let d = parse('1d')         // => h * 24
let w = parse('1w')         // => d * 7
let mo = parse('1mo')       // => y / 12
let y = parse('1y')         // => d * 365.25

// compound expressions
parse('1hr 20mins')         // => 1 * h + 20 * m
parse('1 hr 20 mins')       // => 1 * h + 20 * m

// youtube format
parse('1h20m0s')            // => 1 * h + 20 * m

// clock format, last segment is seconds
parse('1:30:00')            // => 1 * h + 30 * m
parse('1:30')               // => 1 * m + 30 * s
parse('1:30 h')             // => 1 * h + 30 * m, units name the first segment

// comma seperated numbers
parse('27,681 ns')          // => 27681 * ns

// noisy input
parse('duration: 1h:20min') // => 1 * h + 20 * m

// negatives
parse('-1hr 40mins')        // => -1 * h - 40 * m

// exponents
parse('2e3s')               // => 2000 * s

// custom output format
parse('1hr 20mins', 'm')    // => 80
parse('1hr 20mins', 'MINS') // => 80, same matching rules as input units

// add units
parse.unit.fortnight = parse.unit.week * 2
parse('1 fortnight')        // => 14 * d
```

## Locales

Switch the default en locale to another language ([see /locale](/locale)).

```js
import es from 'parse-duration/locale/es.js'
import parse from 'parse-duration'

parse.unit = es

parse('1 hora 20 minutos', 'm') // 80
```

In French, `m.` means month, matching the short form from `Intl.NumberFormat`. Use `m` or `min` for minutes.

For unit guessing in inputs such as `1h30`, order numeric unit entries in custom locales from largest to smallest, keeping aliases next to their matching unit. Put new units that should be inferred at the matching position. Adding an alias for an existing unit to the built-in locale, as above, does not change unit guessing.

## Safety

In sensitive APIs make sure input string is reasonably short (under 100 characters).



<p align="center"><a href="https://github.com/krishnized/license">ॐ</a></p>
