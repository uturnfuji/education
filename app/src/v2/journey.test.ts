import { it,expect } from 'vitest';
import { destinations, locations, stops, periods, inPeriod } from './journey';
it('全章を年代順に収録し、海外と架空の町以外は日本地図に配置する',()=>{
  expect(periods.flatMap((_,i)=>inPeriod(i))).toEqual(stops);
  expect(stops).toHaveLength(34);
  for(const t of stops) {
    expect(!!locations[t.place] || ['長安','天童山','黄檗山','ドレスデン','ウィーン','柚木宿'].includes(t.place)).toBe(true);
    const {across,next} = destinations(t);
    expect(across.period).toEqual(t.period);
    expect(across.place).not.toEqual(t.place);
    if(next) expect(next.c.year).toBeGreaterThan(t.c.year);
  }
});
