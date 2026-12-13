import { expect,it } from 'vitest';
import { uji } from '../content/uji';
import { cards } from '../content/cards';
import { chapterScene,cardScene,type Scene } from './scenes';
import { sequences } from './waterArt';

function check(art?:Scene){
  expect(art?.src).toBeTruthy();
  expect(art?.ai).toBe(true);
  expect(art?.alt).not.toContain('undefined');
}

it('水の章の開始、全ステップ、決断後、章末を描画できる',()=>{
  for (const c of uji.chapters) {
    const seq=sequences[c.id];
    expect(seq.steps.length).toEqual(c.steps.length);
    expect(seq.answers.length).toEqual(c.steps.filter(x=>x.kind==='decision').length);
    check(chapterScene(c,'opening'));
    check(chapterScene(c,'end'));
    for(const step of c.steps){
      if(step.kind==='decision'){
        check(chapterScene(c,'decision',step.decision.visual,step.decision));
        check(chapterScene(c,'result',undefined,step.decision));
      } else check(chapterScene(c,'scene',undefined,step));
    }
  }
});
it('水の図鑑は全59枚に個別の絵がある',()=>{
  const list=cards.filter(x=>x.id.startsWith('u-'));
  expect(list).toHaveLength(59);
  list.forEach(c=>check(cardScene(c)));
  expect(new Set(list.map(c=>cardScene(c)?.src)).size).toBe(59);
});
