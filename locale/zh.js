import en from './en.js'

const unit = Object.create(en)

unit.年 = en.y
unit.月 = unit.个月 = unit.個月 = en.mo
unit.周 = unit.週 = unit.星期 = unit.个星期 = unit.個星期 = en.w
unit.天 = unit.日 = en.d
unit.小时 = unit.小時 = unit.个小时 = unit.個小時 = unit.时 = unit.時 = en.h
unit.分钟 = unit.分鐘 = unit.分 = en.m
unit.秒 = unit.秒钟 = unit.秒鐘 = en.s
unit.毫秒 = en.ms
unit.微秒 = en.us
unit.纳秒 = unit.納秒 = unit.奈秒 = en.ns

unit.group = ','
unit.decimal = '.'

export default unit
