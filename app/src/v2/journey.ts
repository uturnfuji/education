import { seasons } from '../content/seasons';

export const periods = ['古代','中世','江戸','近代','戦後','現在'];
export const periodOf = (year:number) => [1185,1603,1868,1945,2000,Infinity].findIndex(end=>year<end);

// 海外と架空の町には日本国内の座標を付けない。
export const locations:Record<string, [number,number,number,number]> = {
  奈良:[135.83,34.68,191,240], 宇治:[135.8,34.89,95,149],
  京都:[135.75,35,106,108], 近江:[135.86,35.02,98,105],
  横浜:[139.64,35.44,290,212], 東京:[139.7,35.68,293,151],
  富山:[137.21,36.7,144,93], 有田:[129.88,33.18,28,185],
  伊万里:[129.88,33.27,35,92], 屋久島:[130.5,30.35,113,280],
  函館:[140.73,41.77,155,34], 日高:[142.38,42.34,294,103], 羅臼:[145.19,44.02,212,34],
};
const places:Record<string,string> = {
  'uji-tang':'長安','uji-heian':'近江','uji-song':'天童山','uji-ming':'黄檗山','uji-1':'京都','uji-4':'横浜',
  'konbu-1672':'日高','konbu-1812':'函館','konbu-1838':'富山','konbu-1908':'東京','konbu-2026':'羅臼',
  'arita-1659':'伊万里','arita-1710':'ドレスデン','arita-1873':'ウィーン',
};
export const stops = seasons.flatMap(s=>s.chapters.map((c,index)=>({
  s,c,index,place:places[c.id] ?? s.name,period:periodOf(c.year)
}))).sort((a,b)=>a.c.year-b.c.year);
export type Stop = typeof stops[number];
export const inPeriod = (p:number)=>stops.filter(t=>t.period===p);
export function destinations(t:Stop) {
  const others = inPeriod(t.period).filter(o=>o.place!==t.place);
  const domestic = others.filter(o=>locations[o.place]);
  const parallel = domestic.length ? domestic : others;
  const across = parallel.sort((a,b)=>Number(!!a.index)-Number(!!b.index) || Math.abs(a.c.year-t.c.year)-Math.abs(b.c.year-t.c.year))[0];
  const route = stops.filter(o=>o.s===t.s);
  return {across, next:route[t.index+1],prev:route[t.index-1]};
}
