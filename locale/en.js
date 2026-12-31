const unit = Object.create(null)
const m = 60000, h = m * 60, d = h * 24, y = d * 365.25

unit.year = unit.yr = unit.y = y
unit.month = unit.mo = unit.mth = y / 12
unit.week = unit.wk = unit.w = d * 7
unit.day = unit.d = d
unit.hour = unit.hr = unit.h = h
unit.minute = unit.min = unit.m = m
unit.second = unit.sec = unit.s = 1000
unit.millisecond = unit.millisec = unit.msec = unit.ms = 1
unit.microsecond = unit.microsec = unit.usec = unit.µsec = unit.μsec = unit.us = unit.µs = unit.μs = 1e-3 // micro sign U+00B5 and Greek mu U+03BC
unit.nanosecond = unit.nanosec = unit.nsec = unit.ns = 1e-6

unit.group = ','
unit.decimal = '.'
unit.placeholder = ' _'

export default unit
