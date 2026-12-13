import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { I, V2 } from '../ui';
import film from '../assets/water.mp4';
import poster from '../assets/water-poster.jpg';

export function WaterFilm({onRead}:{onRead?:()=>void}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const video=useRef<HTMLVideoElement>(null);
  const label='第1章を読む';
  return <>
    <button className="v2-btn v2-btn--primary" onClick={()=>{
      dialog.current?.showModal();
      video.current?.play().catch(()=>{ /* Native controls remain available. */ });
    }}>{I.play} 第1章の映像を見る　48秒</button>
    <dialog className="water-film" ref={dialog} aria-label="長安の茶童" onClose={()=>video.current?.pause()}>
      <header className="v2-top"><span className="serif">水　／　第1章　長安の茶童</span>
        <button className="v2-glass v2-iconbtn" aria-label="映像を閉じる" onClick={()=>dialog.current?.close()}>{I.close}</button>
      </header>
      <video src={film} ref={video} playsInline controls preload="none" poster={poster} aria-label="長安の茶童　日本語字幕付き">
        <a href={film}>映像を開く</a>
      </video>
      {onRead ? <button className="v2-btn v2-btn--primary" onClick={()=>{dialog.current?.close();onRead();}}>{label}{I.next}</button> :
        <Link className="v2-btn v2-btn--primary" to={V2+'/play/uji/uji-tang?read=1'}>{label}{I.next}</Link>}
    </dialog>
  </>;
}
