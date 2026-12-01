/* ==========================================================================
   放課後の断罪 - story_data.js (シナリオデータ & 演出トリガー)
   ========================================================================== */
const storyData = {
  prologue: [
    {
      bg: 'bg-classroom-sunset',
      speaker: 'プロローグ',
      text: '夕暮れの校舎に、止まったままの時間と小さな嘘が沈んでいる。\nかつてのすれ違いと、ひとつの死をきっかけに、止まっていた歯車が再び動き出す。'
    },
    {
      bg: 'bg-classroom-sunset',
      speaker: '登場人物｜黒木 悠真',
      text: '【静かな観察型・自己犠牲】\n争いや誤解を恐れ、自分の思いを飲み込みがちな高校2年生。\n唯一の居場所だった友人を失い、過去の記憶と向き合うことになる。'
    },
    {
      bg: 'bg-classroom-sunset',
      speaker: '登場人物｜藤原 心音',
      text: '【感情の波が大きい・依存型】\n傷つきやすく、孤独に耐えきれない高校2年生。\n支えを失った不安の中で、誰に手を伸ばすかによって結末が大きく変わる。'
    },
    {
      bg: 'bg-classroom-sunset',
      speaker: '選択',
      text: 'どちらの視点から物語を見届けますか？',
      choices: [
        { text: '黒木 悠真の視点で始める', target: 'kuroki_start' },
        { text: '藤原 心音の視点で始める', target: 'fujiwara_start' }
      ]
    }
  ],

  kuroki_start: [
    { bg: 'bg-classroom-sunset', speaker: 'ナレーション', text: '放課後。\n夕陽が教室の窓ガラスを血のように赤く染め上げ、斜めに差し込む光が埃の舞う空間を照らし出していた。' },
    { bg: 'bg-classroom-sunset', speaker: 'ナレーション', text: '教室の窓際、一番奥の席で、黒木悠真は一人、自分の机をじっと見つめていた。目の前に広げられたノートには、一文字の文字すら記されていない。' },
    { bg: 'bg-classroom-sunset', speaker: 'ナレーション', text: '頭の中を埋め尽くしているのは、あの日の光景——一年前から永遠に止まったままの時計の針だった。\n高校に入学して以来、クラスの誰とも馴染めず、まるで透明人間のように孤立していた黒木。' },
    { bg: 'bg-classroom-sunset', speaker: 'ナレーション', text: 'そんな彼に初めて「おはよう」と、何の裏表もなく声をかけてくれたのが佐野だった。\n穏やかで、誰に対しても優しい佐野は、孤独だった黒木にとって唯一の居場所だった。' },
    { bg: 'bg-classroom-sunset', speaker: 'ナレーション', text: 'だが、その関係は脆くも崩れ去った。\nあの雨の日の階段——足を踏み外し、バランスを崩して倒れ込んだ藤原心音。' },
    { bg: 'bg-classroom-sunset', speaker: 'ナレーション', text: '咄嗟に手を伸ばし、助けようとしたのは黒木だった。しかし、その直後に駆けつけた佐野が目撃し、そして冷たく言い放った証言が、すべての歯車を狂わせた。' },
    { bg: 'bg-classroom-sunset', speaker: '佐野', text: '「黒木が、藤原さんを突き飛ばしたように見えた」' },
    { bg: 'bg-classroom-sunset', speaker: '黒木', text: '（なぜ、佐野があんな嘘をついたんだ……？）' },
    { bg: 'bg-classroom-sunset', speaker: 'ナレーション', text: '争いを極端に嫌い、他人に迷惑をかけることや誤解されることを恐れる黒木は、その理不尽な言葉に対して弁明すらできず、ただ沈黙する道を選んだ。' },
    { bg: 'bg-classroom-sunset', effect: 'shake', speaker: '藤堂', text: '「黒木……っ！ 佐野が……佐野が倒れてたんだ！ 旧校舎の階段の下で……もう, 息をしてない……！」' },
    { bg: 'bg-classroom-sunset', effect: 'flashRed', speaker: '黒木', text: '（佐野が……死んだ……？ 俺が……あいつを追い詰めたのか？）' },
    { bg: 'bg-classroom-sunset', speaker: '選択', text: '黒木はどう行動する？', choices: [
      { text: '藤原に向き合うため廊下へ向かう', target: 'kuroki_fujiwara_route' },
      { text: '旧校舎へ真相を確かめに行く', target: 'kuroki_truth_route' }
    ]}
  ],
  kuroki_fujiwara_route: [
    { bg: 'bg-corridor-dusk', speaker: 'ナレーション', text: '佐野の死という衝撃よりも、黒木の胸を強く突き動かしたのは、怯えた瞳で自分を避けてきた藤原の姿だった。' },
    { bg: 'bg-corridor-dusk', speaker: 'ナレーション', text: '黒木は教室を飛び出し、夕暮れに染まる静まり返った廊下を駆け抜けた。\n角を曲がった先、窓際の冷たい床に膝をつき、肩を震わせて一人泣き崩れている藤原の背中を見つける。' },
    { bg: 'bg-corridor-dusk', speaker: '選択', text: '藤原にどう言葉をかける？', choices: [
      { text: '今の彼女の傷に寄り添い、正直に謝罪する', target: 'kuroki_fujiwara_apologize' },
      { text: '感情的に「なぜ俺を疑ったんだ」と追究する', target: 'kuroki_fujiwara_blame' },
      { text: '「佐野のことは忘れろ」と強い言葉で言い放つ', target: 'kuroki_fujiwara_discuss' }
    ]}
  ],
  kuroki_fujiwara_apologize: [
    { bg: 'bg-corridor-dusk', speaker: '黒木', text: '「……藤原。俺は……あの日、君を突き落としたりなんてしていない」' },
    { bg: 'bg-corridor-dusk', speaker: '黒木', text: '「もっと早く言うべきだった。誤解されるのが怖くて、君から逃げて……本当に、ごめん」' },
    { bg: 'bg-corridor-dusk', effect: 'zoom', speaker: '藤原', text: '「ううん……ごめんなさいは、私も……。私自身が、誰とも向き合おうとしていなかったんだよ……」' },
    { bg: 'bg-corridor-dusk', speaker: 'ナレーション', text: '佐野がなぜあの時嘘をついたのか、その理由は永遠に迷宮入りした。\nそれでも残された二人は、初めて互いの傷を認め合い、静かに歩み寄り前を向く。' },
    { bg: 'bg-corridor-dusk', speaker: 'システム', text: '【真エンディング】 END『向き合う勇気』', endingKey: 'end-1' }
  ],
  kuroki_fujiwara_blame: [
    { bg: 'bg-corridor-dusk', effect: 'shake', speaker: '黒木', text: '「どうしてあの日、佐野の嘘を信じたんだ！？ 俺が君を突き落とすわけないだろ！」' },
    { bg: 'bg-corridor-dusk', speaker: '藤原', text: '「ひっ……！ 来ないで……！ 黒木くんが何も言わなかったから……！ 私を責めないで！」' },
    { bg: 'bg-corridor-dusk', speaker: 'ナレーション', text: '恐怖で叫び声をあげた藤原は、パニックのまま階段へ向かって走り出し、転倒してしまう。\n叫び声と冷たい静寂の中、二人の関係は完全に崩壊した。' },
    { bg: 'bg-darkness', speaker: 'システム', text: '【バッドエンディング】 BAD END『壊れた歪み』', endingKey: 'end-7' }
  ],
  kuroki_fujiwara_discuss: [
    { bg: 'bg-corridor-dusk', speaker: '黒木', text: '「藤原、佐野はもういないんだ。あいつの残した嘘に振り回されるのはもうやめよう！」' },
    { bg: 'bg-corridor-dusk', speaker: '藤原', text: '「佐野くんを侮辱しないで……！ あなたに何がわかるのよ！」' },
    { bg: 'bg-corridor-dusk', speaker: 'ナレーション', text: '正論をぶつけようとした黒木の姿勢は、藤原にとってさらなる攻撃でしかなかった。\n彼女は耳をふさぎ、逃げるように走り去ってしまう。' },
    { bg: 'bg-darkness', speaker: 'システム', text: '【バッドエンディング】 BAD END『自己不信』', endingKey: 'end-3' }
  ],
  kuroki_truth_route: [
    { bg: 'bg-old-school', speaker: '黒木', text: '「佐野はなぜ、あんな嘘をついたんだ……？ 俺は、もう逃げない」' },
    { bg: 'bg-old-school', speaker: 'ナレーション', text: '黒木はすべての元凶である「真相」をこの目で確かめるため、足早に旧校舎へと向かった。\n佐野が命を落とした、あの開かずの階段の前。' },
    { bg: 'bg-old-school', speaker: '選択', text: '黒木はどう調査する？', choices: [
      { text: '危険を冒してテープをくぐり、階段の踊り場を調べる', target: 'kuroki_investigate_stairs' },
      { text: '立ち止まり、周囲に落ちている遺留品や手持ちの記憶を整理する', target: 'kuroki_hesitate_stairs' }
    ]}
  ],
  kuroki_investigate_stairs: [
    { bg: 'bg-old-school', speaker: 'ナレーション', text: '黒木はテープを潜り抜け、階段の踊り場へ足を踏み入れた。\n足元には、転倒時に落ちたと思われる小さな黒い手帳が落ちていた。佐野の持ち物だ。' },
    { bg: 'bg-old-school', speaker: '黒木', text: '「これは……佐野の日記……？」' },
    { bg: 'bg-old-school', effect: 'flashWhite', speaker: 'ナレーション', text: 'ページをめくると、そこには佐野の完璧な優しさの裏にあった、歪んだ独占欲と恐怖が綴られていた。\n『藤原さんに依存されることでしか、自分の存在価値を感じられない』『黒木が藤原さんに近づくのが許せなかった』' },
    { bg: 'bg-old-school', speaker: 'システム', text: '【ノーマルエンディング】 END『隠蔽された歪み』', endingKey: 'end-2' }
  ],
  kuroki_hesitate_stairs: [
    { bg: 'bg-old-school', speaker: '黒木', text: '「全部……俺のせいなんじゃないのか……？ 俺が関わるものすべてが、不幸になるんだ……」' },
    { bg: 'bg-darkness', speaker: 'ナレーション', text: '真相を受け止める勇気を完全に失った黒木は、暗い後悔の底へ沈んでいった。' },
    { bg: 'bg-darkness', speaker: 'システム', text: '【バッドエンディング】 BAD END『自己不信』', endingKey: 'end-3' }
  ],
 fujiwara_start: [
    { bg: 'bg-classroom-sunset', speaker: 'ナレーション', text: '階段の事件以降、怯える彼女に誰よりも優しく寄り添い、傷ついた心を支え続けてくれたのが佐野だった。' },
    { bg: 'bg-old-school', speaker: 'ナレーション', text: '運命の放課後。一通のメッセージに呼び出されて向かった旧校舎の階段で、佐野は目の前で転落した。' },
    { 
      bg: 'bg-old-school', 
      effect: 'shake', 
      speaker: '藤原', 
      face: 'cry', // ←ここに表情を指定！ (fujiwara_cry.png が表示されます)
      text: '「私が甘えすぎたから……私が佐野くんを追い詰めたから、こんなことに……！」' 
    },
    { bg: 'bg-old-school', speaker: '選択', text: '佐野の倒れた現場で藤原はどう動く？', choices: [
      { text: '足音の主に助けを求めて声をかける', target: 'fujiwara_help_branch' },
      { text: '現場に落ちている佐野のスマホを確認してみる', target: 'fujiwara_check_phone' },
      { text: '誰にも頼らず、一人でその場に膝を抱えて丸まる', target: 'fujiwara_despair_branch' }
    ]}
  ],
  fujiwara_help_branch: [
    { bg: 'bg-old-school', speaker: 'ナレーション', text: '近づいてきた足音の主を見上げると、そこには生徒会先輩の澁澤が立っていた。' },
    { bg: 'bg-old-school', speaker: '選択', text: '澁澤先輩にどう接する？', choices: [
      { text: '「一人にしないで」と縋り付き、温もりを求める', target: 'fujiwara_depend_route' },
      { text: '「助けて」と言いつつも、駆けつけた黒木に罪の許しを求める', target: 'fujiwara_kuroki_co_depend' }
    ]}
  ],
  fujiwara_depend_route: [
    { bg: 'bg-old-school', speaker: '藤原', text: '「助けて……先輩……私を、一人にしないで……！」' },
    { bg: 'bg-old-school', speaker: 'ナレーション', text: '本当の答えから目を背け、失ったぬくもりの「代替品」にしがみつくように、藤原は澁澤の腕を強く引き寄せた。' },
    { bg: 'bg-darkness', speaker: 'システム', text: '【真エンディング】 END『代替品』', endingKey: 'end-4' }
  ],
  fujiwara_kuroki_co_depend: [
    { bg: 'bg-old-school', speaker: '藤原', text: '「黒木くん……私、佐野くんを殺しちゃったのかもしれない……私を罰して……」' },
    { bg: 'bg-old-school', speaker: '黒木', text: '「一緒にこの罪を背負おう。もう誰も離さない」' },
    { bg: 'bg-darkness', speaker: 'システム', text: '【ノーマルエンディング】 END『歪んだ救済』', endingKey: 'end-5' }
  ],
  fujiwara_check_phone: [
    { bg: 'bg-old-school', speaker: 'ナレーション', text: '藤原は震える手で、階段の踊り場に落ちていた佐野のスマートフォンを拾い上げた。画面には未送信の下書きメッセージが表示されている。' },
    { bg: 'bg-old-school', speaker: '佐野の下書き', text: '『藤原さん、嘘をついていてごめん。黒木くんは君を突き落としていない。嫉妬から嘘をついた。今日、黒木くんにも謝ってすべてを明かすつもりだ』' },
    { bg: 'bg-old-school', speaker: '藤原', text: '「そんな……佐野くん、私に本当のことを言おうとしてくれてたの……？」' },
    { bg: 'bg-old-school', speaker: 'ナレーション', text: '真実は明かされた。しかし、それを伝えるべき本人はもういない。\n残された一通の下書きを胸に抱き、藤原は届かない想いにただ涙を流し続けるのだった。' },
    { bg: 'bg-darkness', speaker: 'システム', text: '【アナザーエンディング】 END『残された手紙』', endingKey: 'end-8' }
  ],
  fujiwara_despair_branch: [
    { bg: 'bg-old-school', speaker: '藤原', text: '（来ないで……お願いだから、私に関わらないで……）' },
    { bg: 'bg-darkness', speaker: 'ナレーション', text: '誰にも救われないまま、藤原は永遠の孤独へと溶けていった。' },
    { bg: 'bg-darkness', speaker: 'システム', text: '【バッドエンディング】 BAD END 『孤独な残響』', endingKey: 'end-6' }
  ]
};