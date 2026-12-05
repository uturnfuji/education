import type { Season } from './types';

const SOURCE_TBD = '出典：監修後に記載';

/**
 * 架空の宿場町「柚木宿（ゆのきじゅく）」のシーズン。
 * 地名・人物は創作。時代背景は一般的な史実に基づくが、公開前に歴史監修を受けること。
 */
export const yunoki: Season = {
  id: 'yunoki',
  name: '柚木宿',
  kana: 'ゆのきじゅく',
  template: '宿場町',
  fictional: true,
  prefecture: '（架空の地域）',
  intro: { kind: '動画', ratio: '16 / 9', seconds: 30, label: '柚木宿のむかしと今', alt: '動画：柚木宿の江戸時代の町並みと、今の町並みが重なっていく' },
  thumbnail: { kind: '写真', ratio: '1 / 1', label: '旧街道', alt: '写真：柚木宿の旧街道' },
  mystery: {
    name: '糸の碑の謎',
    total: 3,
    solution: '糸の碑は、天保の飢饉の冬にお糸の決断で救われた村の人々が、感謝をこめて建てたものだった。',
  },
  tagline: '宿場町 ・ 三代、190年の物語（架空の町）',
  heirloom: {
    name: '宿帳',
    visual: { kind: '史料', ratio: '3 / 1', label: '宿帳の一ページ', alt: '史料風イラスト：旅籠の宿帳に書き足された一行' },
    passLine: '宿帳に書き足された一行　—　次の代へ受け継がれる',
    finalLine: '宿帳に残った、三代の一行',
  },
  mapPin: { left: '62%', top: '52%' },
  chapters: [
    {
      id: 'ch1',
      number: 1,
      title: '飢饉の冬',
      year: 1836,
      eraName: '天保七年',
      era: '江戸後期',
      minutes: 7,
      protagonist: { name: 'お糸', age: 15, role: '旅籠の娘', portrait: { kind: 'イラスト', ratio: '1 / 1', label: 'お糸', alt: 'イラスト：お糸の顔' } },
      keyVisual: { kind: 'キービジュアル', ratio: '16 / 9', label: '雪の宿場町、蔵の前のお糸', alt: 'イラスト：雪の宿場町、旅籠の蔵の前に立つお糸' },
      opening: {
        video: { kind: '動画', ratio: '9 / 16', seconds: 15, label: '冷たい雨の夏から、雪の宿場町へ', alt: '動画：夏の冷たい雨から、雪の宿場町へと季節が移る' },
        intro: '数年つづく凶作で、全国で米が足りなくなっていた。柚木宿の旅籠に生まれたお糸は、十五歳になった。',
      },
      steps: [
        {
          kind: 'scene',
          visual: { kind: '情景イラスト', ratio: '3 / 2', label: '実らない稲田と、宿場を行く旅人', alt: '情景イラスト：冷たい雨にぬれた稲田と、やせた旅人が通る宿場の通り' },
          paragraphs: [
            '夏は冷たい雨ばかりで、稲は実らなかった。',
            '宿場を通る旅人は、日ごとに痩せていく。うちの旅籠の蔵には、まだ米が少しだけ残っている。',
            { before: '「お糸、', term: '問屋場', text: '問屋場', after: 'の旦那が、米を高く買うと言っておる」' },
            '父の声が、少しふるえていた。',
          ],
          labels: [
            { type: '史実', text: '天保の飢饉' },
            { type: '創作', text: 'お糸の家' },
          ],
        },
        {
          kind: 'scene',
          paragraphs: [
            '翌朝、蔵の前に村の子どもたちが集まっていた。みんな、何も言わずにこちらを見ている。',
            'となりの家のおかみさんが、小さな声で言った。「少しでいい。春まで、もたないんだよ」',
            '米を売れば、旅籠は来年も続けられる。分ければ、うちの蓄えは冬の途中で尽きるかもしれない。',
          ],
        },
        {
          kind: 'decision',
          decision: {
            id: 'ch1-rice',
            prompt: '蔵の米を、どうする？',
            context: '米の値は、ふだんの何倍にも上がっている。来年の春に、稲が実るかはわからない。',
            visual: { kind: '情景イラスト', ratio: '3 / 1', label: '蔵に残った米俵', alt: '情景イラスト：薄暗い蔵の中、わずかに残った米俵' },
            options: [
              {
                id: 'share', label: '村の人たちに分ける', note: '家の蓄えは減る。冬を越せるかはわからない。',
                score: { change: 0, others: 2 }, sampleShare: 62,
                consequence: 'お糸は父に頭を下げ、蔵の米を少しずつ、村の家々に分けることにした。',
                ledger: '天保七年の冬、蔵の米を村に分ける。　糸',
              },
              {
                id: 'sell', label: '問屋場に高く売る', note: 'まとまったお金が入り、旅籠を守れる。',
                score: { change: 1, others: -1 }, sampleShare: 38,
                consequence: 'お糸は米を売った。そして、そのお金で春に植える種もみを買い、村に配ると決めた。',
                ledger: '天保七年の冬、蔵の米を売り、春の種もみを村に配る。　糸',
              },
            ],
            fact: '飢饉のとき、各地の豊かな商人や村役人が、米やかゆを人々にふるまう「施行（せぎょう）」が行われました。一方で、米を買い占めた商人の家が「打ちこわし」にあうこともありました。',
            source: SOURCE_TBD,
            unit: '江戸時代の社会の変化',
            afterward: { year: 1837, text: '翌年、大坂で大塩平八郎の乱が起きる。飢饉に苦しむ人々を救おうとした反乱だった。' },
          },
        },
        {
          kind: 'scene',
          visual: { kind: '情景イラスト', ratio: '3 / 2', label: '雪の夜、旅籠の戸をたたく親子', alt: '情景イラスト：雪の夜、旅籠の戸口に立つ親子の旅人' },
          paragraphs: [
            '雪の夜、旅籠の戸をたたく音がした。',
            '立っていたのは、幼い子を背負った母親だった。北の国から、食べ物を探して歩いてきたという。',
            '泊めれば、宿代はもらえない。食べさせる米も、もう多くはない。',
          ],
          labels: [{ type: '史実', text: '飢饉で村を離れた人々' }],
        },
        {
          kind: 'decision',
          decision: {
            id: 'ch1-traveler',
            prompt: '雪の夜の親子を、泊める？',
            context: '宿場の決まりでは、旅人を泊めるのは旅籠の仕事だ。でも、払えるお金はなさそうだ。',
            options: [
              {
                id: 'stay', label: '泊めて、かゆを出す', note: '親子は今夜をしのげる。家の米はさらに減る。',
                score: { change: 0, others: 2 }, sampleShare: 71,
                consequence: 'お糸は親子を土間の火のそばに通し、薄いかゆを分けた。',
              },
              {
                id: 'guide', label: 'お救い小屋の場所を教える', note: '役所が開いた小屋なら、食べ物がもらえるかもしれない。',
                score: { change: 1, others: 1 }, sampleShare: 29,
                consequence: 'お糸は提灯を持って、親子を宿場はずれのお救い小屋まで送っていった。',
              },
            ],
            fact: '飢饉のときには、食べ物を求めて村を離れる人が各地で出ました。幕府や藩は「お救い小屋」を設けて、食べ物や寝る場所を与えることもありました。',
            source: SOURCE_TBD,
            unit: '江戸時代の社会の変化',
            afterward: { year: 1841, text: 'このあと、老中の水野忠邦が「天保の改革」を始め、物価を下げようとする。' },
          },
        },
        {
          kind: 'scene',
          paragraphs: [
            '冬は長かった。それでも、柚木宿の人々の多くは、春を迎えることができた。',
            '雪どけの朝、お糸は宿帳を開き、この冬のことを一行だけ書き残した。',
          ],
        },
      ],
      rewardCards: ['pl-ishibumi', 'p-oito', 'p-father', 'p-toiya', 'p-mother-traveler', 'pl-kura', 'pl-honjin', 'th-yadocho', 'w-kikin', 'w-toiyaba', 'w-segyo'],
      clue: '宿帳の最初の一行に、お糸の名前があった。',
      next: { gapYears: 53, teaser: { kind: 'イラスト', ratio: '16 / 9', label: '明治の柚木宿、遠くを走る汽車', alt: 'イラスト：明治の柚木宿。遠くの平野を汽車が走っていく' }, line: '鉄の道が来ない町' },
    },
    {
      id: 'ch2',
      number: 2,
      title: '鉄の道が来ない町',
      year: 1889,
      eraName: '明治二十二年',
      era: '明治',
      minutes: 8,
      protagonist: { name: '新吉', age: 16, role: 'お糸の孫', portrait: { kind: 'イラスト', ratio: '1 / 1', label: '新吉', alt: 'イラスト：新吉の顔' } },
      keyVisual: { kind: 'キービジュアル', ratio: '16 / 9', label: '人通りの減った宿場と、遠くの汽車の煙', alt: 'イラスト：人通りの減った宿場の通りと、遠くに見える汽車の煙' },
      opening: {
        video: { kind: '動画', ratio: '9 / 16', seconds: 15, label: '街道の旅人が減り、汽車が平野を走る', alt: '動画：街道の旅人が少しずつ減り、遠くの平野を汽車が走り抜ける' },
        intro: 'あの冬から五十三年。鉄道は、柚木宿を通らない道筋に決まった。旅籠を継いだお糸の孫、新吉は十六歳になった。',
      },
      steps: [
        {
          kind: 'scene',
          visual: { kind: '情景イラスト', ratio: '3 / 2', label: '客のいない旅籠の二階', alt: '情景イラスト：客のいない旅籠の二階から、さびしい通りを見下ろす新吉' },
          paragraphs: [
            '今年、東海道の鉄道が神戸までつながったという。',
            '汽車に乗れば、何日もかかった道を一日で行ける。旅人は、もう街道を歩かない。',
            '旅籠の二階から見下ろす通りは、昼でも静かだった。',
            '「新吉、東京で学んでみないか」学校の先生が、そう言ってくれた。',
          ],
          labels: [
            { type: '史実', text: '1889年 東海道線の全通' },
            { type: '創作', text: '柚木宿の鉄道計画' },
          ],
        },
        {
          kind: 'decision',
          decision: {
            id: 'ch2-future',
            prompt: '新吉は、どの道を選ぶ？',
            context: '祖母のお糸は、もう七十近い。旅籠を手伝える若い者は、新吉しかいない。',
            options: [
              {
                id: 'stay', label: '町に残って、家業を継ぐ', note: '祖母と旅籠を支えられる。でも、客は減るばかりだ。',
                score: { change: -1, others: 2 }, sampleShare: 44,
                consequence: '新吉は先生に礼を言い、旅籠に残ると決めた。',
              },
              {
                id: 'tokyo', label: '東京へ出て、学ぶ', note: '新しい知識が手に入る。町に帰れるかはわからない。',
                score: { change: 2, others: -1 }, sampleShare: 56,
                consequence: '新吉は東京へ出た。そして三年後、製糸の技術を学んで町に帰ってきた。',
              },
            ],
            fact: '明治時代には学校の制度が整い、多くの若者が進学や仕事を求めて東京などの都市へ出ました。一方、鉄道の通らなかった宿場町の中には、人の流れが変わって客が減ったところもありました。',
            source: SOURCE_TBD,
            unit: '明治の近代化と鉄道',
            afterward: { year: 1890, text: '翌年、第一回の帝国議会が開かれる。この年の前に、大日本帝国憲法が発布されていた。' },
          },
        },
        {
          kind: 'scene',
          paragraphs: [
            '町の寄り合いで、年寄りたちが話していた。「旅人が来ないなら、何で食べていく？」',
            '山あいには桑の木がよく育つ。宿場の大きな建物は、人を集める場所にも使える。',
            '新吉は、祖母が大事にしている古い宿帳のことを思い出した。この町は、苦しい冬を一度乗りこえている。',
          ],
        },
        {
          kind: 'decision',
          decision: {
            id: 'ch2-industry',
            prompt: '町の新しい「売り物」は？',
            context: '国は、新しい産業を育てようとしている。生糸は外国によく売れるらしい。',
            options: [
              {
                id: 'silk', label: '桑を育て、生糸をつくる', note: '外国に売れる。でも、工場や技術が必要だ。',
                score: { change: 2, others: 1 }, sampleShare: 67,
                consequence: '旅籠の広間は、蚕を育てる部屋に変わった。町に、また人が集まり始めた。',
                ledger: '明治二十二年、旅籠の広間で蚕を育て、町に糸の仕事をつくる。　新吉',
              },
              {
                id: 'inn', label: '旅籠を、湯治と保養の宿にする', note: '宿場の建物を生かせる。客が来るかは賭けだ。',
                score: { change: 1, others: 1 }, sampleShare: 33,
                consequence: '新吉は山の湯を引き、旅籠を保養の宿として開き直した。少しずつ、都会の客が訪れるようになった。',
                ledger: '明治二十二年、旅籠を保養の宿として開き直す。　新吉',
              },
            ],
            fact: '明治政府は「殖産興業」をかかげ、産業を育てました。なかでも生糸は、明治の日本の最大の輸出品になっていきます。各地で養蚕や製糸が盛んになりました。',
            source: SOURCE_TBD,
            unit: '明治の近代化と鉄道',
            afterward: { year: 1894, text: 'このあと、日清戦争が起きる。産業と国のあり方は、さらに大きく変わっていく。' },
          },
        },
        {
          kind: 'scene',
          visual: { kind: '史料', ratio: '3 / 2', label: '柚木宿の古い絵図', alt: '史料の写真：柚木宿の通りと、建物の並びが描かれた古い絵図' },
          paragraphs: [
            '旅籠の片づけをしていると、宿帳のあいだから一枚の古い絵図が出てきた。',
            '宿場の通り、本陣、問屋場、寺、そして村はずれ。そのうちの一か所に、小さな印がつけられている。',
            '「蔵の前で、米を分けた」――祖母が昔、そう話していたのを思い出した。',
          ],
        },
        {
          kind: 'puzzle',
          id: 'ch2-map',
          prompt: '絵図の印は、どこにある？',
          hint: '宿帳と祖母の話を手がかりにしよう。米を分けたのは「蔵の前」。',
          visual: { kind: '史料', ratio: '3 / 2', label: '絵図（印のある場所を探す）', alt: '史料の写真：柚木宿の古い絵図' },
          choices: [
            { id: 'honjin', label: '本陣の前' },
            { id: 'kura', label: '村はずれの旅籠の蔵の跡' },
            { id: 'tera', label: '寺の境内' },
            { id: 'toge', label: '峠の茶屋' },
          ],
          answer: 'kura',
          explanation: '印は、旅籠の蔵があった村はずれ。いま「糸の碑」が立っている場所と同じだった。',
        },
      ],
      rewardCards: ['p-shinkichi', 'p-teacher', 'pl-kaido', 'pl-toiyaba-ato', 'pl-station', 'th-ezu', 'th-kanban', 'w-shokusan', 'w-kiito', 'w-shukuba'],
      clue: '古い絵図の印は、糸の碑と同じ場所を指していた。',
      next: { gapYears: 137, teaser: { kind: 'イラスト', ratio: '16 / 9', label: '令和の柚木宿、解体を待つ旅籠', alt: 'イラスト：令和の柚木宿。解体を待つ古い旅籠と、自転車の高校生' }, line: '碑の名前' },
    },
    {
      id: 'ch3',
      number: 3,
      title: '碑の名前',
      year: 2026,
      eraName: '令和八年',
      era: '現代',
      minutes: 8,
      protagonist: { name: 'ひかり', age: 17, role: '宿帳を受け継いだ子孫の高校生', portrait: { kind: 'イラスト', ratio: '1 / 1', label: 'ひかり', alt: 'イラスト：ひかりの顔' } },
      keyVisual: { kind: 'キービジュアル', ratio: '16 / 9', label: '解体を待つ旅籠と、ひかり', alt: 'イラスト：解体を待つ古い旅籠の前に立つ高校生のひかり' },
      opening: {
        video: { kind: '動画', ratio: '9 / 16', seconds: 15, label: '百三十七年の町の移り変わり', alt: '動画：明治の町並みから、昭和、令和へと町が移り変わっていく' },
        intro: '新吉の時代から百三十七年。柚木宿の旧街道には、空き家が増えた。高校二年生のひかりは、春から進路を考え始めている。',
      },
      steps: [
        {
          kind: 'scene',
          visual: { kind: '写真', ratio: '3 / 2', label: '今の旧街道と、古い旅籠', alt: '写真：今の柚木宿の旧街道と、解体が決まった古い旅籠' },
          paragraphs: [
            '「あの旅籠、来年の春に取り壊すんだって」',
            '母が夕食のときに言った。ひいひいおじいちゃんの、さらにその前から続いた家だ。今は誰も住んでいない。',
            '解体の前に、ひかりは家族と片づけに入った。仏間の奥の箱から、ぼろぼろの帳面が出てきた。',
            '表紙には「宿帳」とあった。',
          ],
          labels: [
            { type: '史実', text: '全国で増える空き家' },
            { type: '創作', text: 'ひかりの家族' },
          ],
        },
        {
          kind: 'decision',
          decision: {
            id: 'ch3-save',
            prompt: '旅籠を残す話に、関わる？',
            context: '町の人たちが「旅籠を宿や集まる場所として残せないか」と話し合いを始めた。高校生の意見も聞きたいという。',
            options: [
              {
                id: 'join', label: '話し合いに参加する', note: '受験勉強の時間は減る。でも、自分の家の話だ。',
                score: { change: 1, others: 2 }, sampleShare: 58,
                consequence: 'ひかりは、宿帳を持って話し合いの場に出かけた。',
              },
              {
                id: 'research', label: 'まず宿帳を調べてから決める', note: '何が大事なのか、自分でわかってから動きたい。',
                score: { change: -1, others: 0 }, sampleShare: 42,
                consequence: 'ひかりは図書館の郷土資料室に通い、宿帳を一行ずつ読み始めた。',
              },
            ],
            fact: '全国で空き家が増えるなか、古い民家や旅館を宿・飲食店・地域の集まる場所として生かし直す取り組みが各地で行われています。',
            source: SOURCE_TBD,
            unit: '地域の課題と私たち',
          },
        },
        {
          kind: 'scene',
          visual: { kind: '史料', ratio: '3 / 2', label: '宿帳の二つの書き込み', alt: '史料風イラスト：宿帳に並んだ、お糸と新吉の書き込み' },
          paragraphs: [
            '宿帳には、旅人の名前にまじって、家の者の書き込みがいくつもあった。',
            '天保七年の冬の一行。明治二十二年の一行。字はちがうのに、どちらも町のことを書いている。',
            '村はずれの石碑の前に立ったとき、ひかりはやっと気づいた。碑の名前の「糸」は、お糸の「糸」だ。',
          ],
        },
        {
          kind: 'decision',
          decision: {
            id: 'ch3-share',
            prompt: 'この物語を、町にどう伝える？',
            context: '碑の由来を知っている人は、もう町にほとんどいない。',
            options: [
              {
                id: 'museum', label: '町の資料館に記録を残す', note: 'ずっと残る。でも、見に来る人は多くない。',
                score: { change: -1, others: 1 }, sampleShare: 31,
                consequence: 'ひかりは、宿帳の写しと調べたことを資料館に届けた。',
                ledger: '令和八年、碑の由来を調べ、町の資料館に残す。　ひかり',
              },
              {
                id: 'sns', label: '動画にしてSNSで発信する', note: '多くの人に届く。正確に伝えられるかが心配だ。',
                score: { change: 2, others: 1 }, sampleShare: 47,
                consequence: 'ひかりは、碑と宿帳の短い動画を作った。町の外から「行ってみたい」という声が届いた。',
                ledger: '令和八年、碑の由来を動画にして、町の外に伝える。　ひかり',
              },
              {
                id: 'walk', label: '旧街道を歩くまち歩きを開く', note: '町の人と一緒にできる。準備は大変だ。',
                score: { change: 1, others: 2 }, sampleShare: 22,
                consequence: 'ひかりは友達と、碑と旅籠をめぐるまち歩きを開いた。参加した小学生が、宿帳をじっと見つめていた。',
                ledger: '令和八年、碑と旅籠をめぐるまち歩きを開く。　ひかり',
              },
            ],
            fact: '全国で、住民や学生が地域の歴史を調べ、まち歩きや展示、動画などで発信する取り組みが行われています。',
            source: SOURCE_TBD,
            unit: '地域の課題と私たち',
          },
        },
        {
          kind: 'free',
          id: 'ch3-wish',
          prompt: 'あなたなら、この町で何をしてみたい？',
          placeholder: '例：古い旅籠を、高校生が集まれるカフェにしたい',
        },
      ],
      rewardCards: ['p-hikari', 'p-machi', 'pl-ryokan', 'pl-library', 'pl-tera', 'th-photo', 'w-akiya', 'w-kankei'],
      clue: '碑の「糸」は、お糸の名前だった。',
    },
  ],
};

