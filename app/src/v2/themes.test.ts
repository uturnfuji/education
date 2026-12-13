import { expect, it } from 'vitest';
import { seasons } from '../content/seasons';
import { searchStories } from './themes';

it.each([['木','nara'],['水','uji'],['京都 江戸','uji'],['函館','konbu'],['こんぶ','konbu'],['ヨンホ','arita'],['柚木宿','yunoki'],['やくしま','yakushima']])('%sの候補を返す',(word,id)=>{
  expect(searchStories(seasons,word)[0]?.id).toBe(id);
});
it('テーマ名を本文の部分一致と区別する',()=>{
  expect(searchStories(seasons,'水').map(s=>s.id)).toEqual(['uji']);
  expect(searchStories(seasons,'木').map(s=>s.id)).toEqual(['nara']);
});
