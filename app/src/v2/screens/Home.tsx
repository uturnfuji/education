import { useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useProgress } from '../../state/ProgressProvider';
import { currentChapter, isUnlocked } from '../../screens/helpers';
import { seasons } from '../../content/seasons';
import { themes } from '../themes';
import { destinations, stops, type Stop } from '../journey';
import { seasonScene } from '../scenes';
import { I, V2 } from '../ui';
import './home.css';

export default function Home() {
  const {progress} = useProgress();
  const [params,set] = useSearchParams();
  const last = stops.find(t=>t.c.id===progress.last?.chapter);
  const resume = last && stops.find(t=>t.c===currentChapter(progress,last.s).chapter);
  const stop = stops.find(t=>t.c.id===params.get('at')) ?? resume ?? stops.find(t=>t.c.id==='yaku-1642')!;
  const slides = [stop,...seasons.filter(s=>s!==stop.s).map(s=>
    stops.find(t=>t.c===currentChapter(progress,s).chapter)!
  )];
  return <StoryFeed key={stop.c.id} slides={slides} go={id=>set({at:id})}/>;
}

function StoryFeed({slides,go}:{slides:Stop[];go:(id:string)=>void}) {
  const [active,setActive]=useState(0);
  const feed=useRef<HTMLElement>(null);
  const jump=(i:number)=>{
    const target=feed.current?.children[i] as HTMLElement|undefined;
    if(target && feed.current) feed.current.scrollTo({
      top:target.offsetTop,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'
    });
  };
  return <div className="feed-shell">
    <main className="story-feed" aria-label="上下にスクロールして物語を選ぶ" ref={feed} tabIndex={0}
      onKeyDown={e=>{
        if(document.querySelector('dialog[open]')) return;
        if(['ArrowDown','ArrowUp','PageDown','PageUp'].includes(e.key)){
          e.preventDefault();
          jump(active+(e.key.endsWith('Down')?1:-1));
        }
      }}
      onScroll={e=>{
        const el=e.currentTarget;
        const middle=el.scrollTop+el.clientHeight/2;
        const i=Array.from(el.children).findIndex(node=>{
          const item=node as HTMLElement;
          return item.offsetTop+item.offsetHeight>middle;
        });
        if(i>=0) setActive(i);
      }}>
      {slides.map(t=><Cover key={t.c.id} stop={t} go={go}/>)}
    </main>
    <nav className="feed-index" aria-label="物語を選ぶ">
      {slides.map((t,i)=><button key={t.c.id} aria-label={themes[t.s.id].name+'の物語'} aria-current={active===i?'true':undefined} onClick={()=>jump(i)}/>)}
    </nav>
  </div>;
}

function Cover({stop,go}:{stop:Stop;go:(id:string)=>void}) {
  const {progress}=useProgress();
  const options = useRef<HTMLDialogElement>(null);
  const preview = useRef<HTMLDialogElement>(null);
  const {s,c,index,place}=stop;
  const unlocked=isUnlocked(progress,s,index);
  const decision=c.steps.find(step=>step.kind==='decision');
  const {across,next,prev}=destinations(stop);
  const start=currentChapter(progress,s).chapter;
  const play=V2+'/play/'+s.id+'/';
  return <article className="cover" aria-label={themes[s.id].name+'の物語'}>
    <img className="cover-art" src={seasonScene(s)?.src} alt=""/>
    <header><span className="serif">ときのふるさと</span><Link to={V2+'/me'} aria-label="旅の記録と設定">{I.person}</Link></header>
    <section>
      <small>シリーズ画 · AI生成</small>
      <p>{themes[s.id].name}　·　{c.year}年　{place}　／　{c.protagonist.name}（{c.protagonist.age}歳）</p>
      <h1 className="serif">{decision?.decision.prompt ?? c.title}</h1>
      {unlocked ? <Link className="v2-btn v2-btn--primary" to={play+c.id}>{progress.chapters[c.id]?.completed?'もう一度読む':progress.chapters[c.id]?'つづきから読む':'物語を始める'} {I.next}</Link> :
        <button className="v2-btn v2-btn--primary" onClick={()=>preview.current?.showModal()}>冒頭を読む {I.next}</button>}
      <button className="other" onClick={()=>options.current?.showModal()}>別の時代・土地へ</button>
    </section>
    <dialog ref={options} aria-label="行き先を選ぶ">
      <button className="dismiss" aria-label="閉じる" onClick={()=>options.current?.close()}>{I.close}</button>
      <h2 className="serif">次はどこへ？</h2>
      {[next??prev,across].map((t,i)=>t && <button className="option" key={i} onClick={()=>{
        options.current?.close();go(t.c.id);
      }}><span><small>{i?'同じ時代の別の土地へ':next?'同じテーマの未来へ':'同じテーマの過去へ'}</small>
        {t.c.year}年　{t.place}</span>{I.next}</button>)}
      <Link className="option" to={V2+'/map?at='+c.id}>地図から探す {I.next}</Link>
    </dialog>
    <dialog ref={preview} aria-label="章の試し読み">
      <button className="dismiss" aria-label="閉じる" onClick={()=>preview.current?.close()}>{I.close}</button>
      <h2 className="serif">{c.title}</h2><p>{c.opening.intro}</p>
      <p>この章の決断は、前の章まで読むと体験できます。</p>
      <Link className="v2-btn v2-btn--primary" to={play+start.id}>第{start.number}章から読む {I.next}</Link>
    </dialog>
  </article>;
}
