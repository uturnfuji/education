import { stops, periods, locations } from '../journey';

import { Link, useSearchParams } from 'react-router-dom';
import { seasons } from '../../content/seasons';
import type { Season } from '../../content/types';
import { seasonSpan } from '../../screens/helpers';
import { themes, searchStories } from '../themes';
import { coast } from '../japan';
import { seasonScene } from '../scenes';
import { Screen, V2, I } from '../ui';
import './discover.css';

function Result({s}: {s:Season}) {
  const t = themes[s.id];
  return <Link className="theme-result" to={V2+'/season/'+s.id}>
    <img src={seasonScene(s)?.src} alt=""/>
    <span>
      <strong className="serif">{t.name} ─ {t.title}</strong>
      <small>{seasonSpan(s)}　·　全{s.chapters.length}章</small></span>{I.next}
  </Link>;
}

export function Search() {
  const [params,set] = useSearchParams();
  const q = params.get('q') ?? '';
  const change = (v:string)=>set(v ? {q:v} : {}, {replace:true});
  const results = searchStories(seasons,q);
  return <Screen tabs>
    <h1 className="v2-title serif">物語</h1>
    <input type="search" aria-label="テーマ・地名・時代で検索" className="theme-input" value={q} onChange={e=>change(e.target.value)} placeholder="テーマ・地名・時代・人物名"/>
    {q && <p className="v2-caption" role="status">{results.length}件の物語</p>}
    {!results.length && <><p>該当する物語がありません。</p><button className="v2-chip" onClick={()=>change('')}>検索をクリア</button></>}
    <div>{results.map(s=><Result key={s.id} s={s}/>)}</div>
    <small className="v2-caption">表紙はAI生成のイメージです</small>
  </Screen>;
}

// 近接した舞台は地方ごとにまとめ、地図の下で各章を選ぶ。
const regions: [string,string[],number,number,number,number][] = [
  ['北海道',['日高','函館','羅臼'],142.5,43.4,151,39],
  ['富山',['富山'],137.21,36.7,105,96],
  ['京都・滋賀',['宇治','京都','近江'],135.84,35,58,144],
  ['奈良',['奈良'],135.83,34.68,188,244],
  ['東京',['東京'],139.7,35.68,293,154],
  ['横浜',['横浜'],139.64,35.44,290,212],
  ['佐賀',['有田','伊万里'],129.88,33.18,29,202],
  ['屋久島',['屋久島'],130.5,30.35,117,280],
];
export function JapanMap() {
  const [params,set]=useSearchParams();
  const from=stops.find(t=>t.c.id===params.get('at'));
  const period=from?.period ?? Number(params.get('era') ?? -1);
  const options=stops.filter(t=>period===-1 || t.period===period);
  const visible=regions.filter(r=>options.some(t=>r[1].includes(t.place)));
  const region=visible.find(r=>r[1].includes(from?.place ?? '') || r[0]===params.get('area')) ?? visible[0];
  const selected=options.filter(t=>region?.[1].includes(t.place));
  const extra=options.filter(t=>!locations[t.place]);
  return <>
    <div className="v2-top"><h1 className="serif v2-title">地図</h1>
      <select className="period" aria-label="時代を選ぶ" value={period} onChange={e=>set({era:e.target.value})}>
        <option value="-1">すべての時代</option>
        {periods.map((p,i)=><option key={p} value={i}>{p}</option>)}
      </select>
    </div>
    <div className="story-map" role="group" aria-label="日本地図から地域を選択">
      <svg viewBox="0 0 340 310" aria-hidden="true">
        <path d={coast} fill="#a9c9ae" stroke="#d9e5c5" strokeWidth=".9"/>
        {visible.map(([label,,lon,lat,x,y],i)=>{
          const a=26+(lon-128)*15,b=18+(46-lat)*17;
          return <g key={label} stroke={region===visible[i]?'#ffa38b':'#f4e7bf'}>
            <path d={`M${a} ${b} L${x} ${y}`}/><circle cx={a} cy={b} r="3" fill="#a63d24"/>
          </g>;
        })}
      </svg>
      {visible.map(([label,,,,x,y],i)=><button key={label} style={{left:x/3.4+'%',top:y/3.1+'%'}} aria-pressed={region===visible[i]} onClick={()=>set({era:String(period),area:label})}><span>{label}</span></button>)}
    </div>
    <section aria-live="polite" className="regional">
      <h2 className="serif" style={{fontSize:19}}>{region?.[0]}</h2>
      {selected.map(({c,s,place})=><Link key={c.id} to={V2+'?at='+c.id}>
        <time>{c.year}年</time><span><small>{place}　·　{themes[s.id].name}</small><b>{c.title}</b></span>{I.next}
      </Link>)}
    </section>
    {extra.length>0 && <details className="regional"><summary>海外・架空の舞台</summary>
      {extra.map(t=><Link key={t.c.id} to={V2+'?at='+t.c.id}><time>{t.c.year}年</time><span>{t.place}　{t.c.title}</span>{I.next}</Link>)}
    </details>}
  </>;
}
