import en from './en.js'

const unit = Object.create(en)

unit.año = unit.a = unit.aa = en.y
unit.mes = unit.meses = unit.mm = en.mo
unit.semana = unit.sem = en.w
unit.día = unit.dd = en.d
unit.hora = en.h
unit.minuto = en.m
unit.segundo = unit.seg = en.s
unit.milisegundo = en.ms
unit.microsegundo = en.us
unit.nanosegundo = en.ns

unit.group = '.'
unit.decimal = ','
// Intl.NumberFormat('es-CR') groups digits with a no-break space (U+00A0)
unit.placeholder = en.placeholder + '\u00A0'

export default unit
