import chronostepImg from './thumbnails/chronostep.jpg'
import redSurvivorImg from './thumbnails/red-survivor.jpg'
import soulFallImg from './thumbnails/soul-fall.png'
import kitchenChaosImg from './thumbnails/kitchenChaos.png'
import littleAdventureImg from './thumbnails/little-adventure.png'
import ticTacToeImg from './thumbnails/TicTacToeImg.png'
import zankiBossBattleImg from './thumbnails/Zanki.png'
import logicartaImg from './thumbnails/logicarta.png'
import zombieShooterImg from './thumbnails/zombieShooter.jpg'
import ShiroFlipImg from './thumbnails/ShiroFlipImg.jpg'
import EggIncubatorImg from './thumbnails/AppIcon.png'
import archeiaHordeImg from './thumbnails/archeia/v2_01_horde.webp'
import archeiaPerkImg from './thumbnails/archeia/v2_02_blessing.webp'
import archeiaFireImg from './thumbnails/archeia/v2_03_fire.webp'
import archeiaAwakenImg from './thumbnails/archeia/v2_04_awaken.webp'
import archeiaDragonImg from './thumbnails/archeia/v2_05_dragon.webp'
import archeiaCrabImg from './thumbnails/archeia/v2_06_crab.webp'
import archeiaFrogImg from './thumbnails/archeia/v2_07_frog.webp'
import archeiaSnakeImg from './thumbnails/archeia/v2_08_snake.webp'
import archeiaSharkImg from './thumbnails/archeia/v2_09_shark.webp'
import archeiaArcheusImg from './thumbnails/archeia/v2_10_archeus.webp'
import shikiriTitleImg from './thumbnails/shikiri/01_title.webp'
import shikiriMemoryImg from './thumbnails/shikiri/02_memory_chat.webp'
import shikiriCardImg from './thumbnails/shikiri/03_generated_card.webp'
import shikiriBattleImg from './thumbnails/shikiri/04_battle.webp'
import shikiriMapImg from './thumbnails/shikiri/05_map.webp'

/** 課題 → 工夫 → 結果 の1セット */
export interface CasePoint {
  challenge: string;
  approach: string;
  result?: string;
}

/** 代表作だけが持つ詳細情報。これがある作品は Works の上部に大きく表示される（配列順）。 */
export interface FeaturedDetail {
  period: string;   // 制作期間（例: '1週間（unity1week）'）
  team: string;     // 体制（例: '個人' / '4人チーム'）
  role: string;     // 自分の担当範囲
  points: CasePoint[];
  outcome?: string | string[]; // 受賞・順位・評価・技術的な見どころなど全体の成果（配列なら箇条書き）
  outcomeLabel?: string;       // outcome 欄の見出し（省略時は「★ RESULT」）
  notes?: { heading: string; paragraphs: string[] }[]; // 振り返り・学びなど、課題→工夫→結果の型に収まらない文章
  flow?: { title: string; text: string }[]; // 作品の核となる遊びの流れ（概要の下にステップで表示）
  tagline?: string; // 指定した代表作だけをファーストビューのショートカットに出す（ジャンルと見どころの一言）
}

/** 代表作カードの上部に大きく出す成果物リンク（デモ動画・ビルド・ソースなど） */
export interface DeliverableLink {
  label: string;
  href: string;
  meta?: string;     // 長さ・形式・サイズなど（例: 'ZIP・約19 MB'）
  note?: string;     // 一言の補足（例: '展開して ARCHEIA.exe を起動'）
  primary?: boolean; // 主ボタンとして目立たせる
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  demoUrl?: string;
  videoUrl?: string;
  thumbnail?: string;
  gallery?: { src: string; caption: string; alt: string }[]; // 代表作カードで切り替えて見せるスクリーンショット
  deliverables?: DeliverableLink[]; // 代表作カードの成果物リンク（この順で表示）
  pastVideos?: { label: string; url: string }[]; // 過去バージョンの映像（代表作カードの補足欄に表示）
  period?: string;    // 通常カード用の制作期間（代表作は featured.period を使う）
  learning?: boolean; // チュートリアルを参考にした学習用の作品。Works の末尾に分けて表示する
  featured?: FeaturedDetail;
}

export const projects: Project[] = [
  // ── 代表作（featured あり・この順で上部に表示） ──
  {
    id: 'ARCHEIA',
    title: 'ARCHEIA ─ The Ember Rite ─',
    thumbnail: archeiaHordeImg,
    gallery: [
      {
        src: archeiaHordeImg,
        caption: '第1章：機械兵の群れを斬り払う',
        alt: '夜の草原で、主人公が光の柱の立つ斬撃を放ち、機械兵の群れをまとめて斬っている戦闘画面',
      },
      {
        src: archeiaPerkImg,
        caption: 'レベルアップで「祝福」を1つ選ぶ',
        alt: '「祝福を選ぶ」画面。残光「後光」、飛翔「蒼穹昇撃」、共通「鎧砕き」の3枚のカードが並んでいる',
      },
      {
        src: archeiaFireImg,
        caption: '業火ビルド：炎で広い範囲を攻撃',
        alt: '主人公の斬撃に炎が重なり、周りの機械兵を燃やしている戦闘画面',
      },
      {
        src: archeiaAwakenImg,
        caption: '覚醒：光の剣を飛ばして攻撃',
        alt: '覚醒した主人公の周りに光の剣が浮かび、敵の群れへ飛んでいく画面',
      },
      {
        src: archeiaDragonImg,
        caption: '第1章のボス「空墜ちの古竜、ウラノス」',
        alt: '赤い円の闘技場で、主人公が竜型の機械のボスに斬りかかっている画面',
      },
      {
        src: archeiaCrabImg,
        caption: '第2章のボス「満潮の聖骸カルキノス」',
        alt: '赤い円の闘技場で、主人公が大きなカニ型の機械のボスに斬りかかっている画面',
      },
      {
        src: archeiaFrogImg,
        caption: '第3章のボス「澱み呑みの聖骸バトラクス」',
        alt: '赤い霧の湿地で、主人公がカエル型の機械のボスに斬りかかっている画面',
      },
      {
        src: archeiaSnakeImg,
        caption: '第4章のボス「古蛇の聖骸ナーガラジャ」',
        alt: '寺院の草地で、主人公が巨大な蛇型の機械のボスに斬り上げを当てている画面',
      },
      {
        src: archeiaSharkImg,
        caption: '第5章のボス「嵐牙の聖骸テュポーン」',
        alt: '嵐の要塞の甲板で、主人公がサメ型の機械のボスと戦っている画面',
      },
      {
        src: archeiaArcheusImg,
        caption: '第6章の最後のボス「永遠の鋳造者、アルケウス」',
        alt: '溶岩に囲まれた闘技場で、炎の剣を持つ人型のボスと主人公が向き合っている画面',
      },
    ],
    deliverables: [
      {
        label: '紹介動画を見る',
        meta: '2分23秒',
        note: '全6章と9系統のビルドを紹介',
        href: 'https://youtu.be/ANa9Hl2qNRw',
        primary: true,
      },
      {
        label: 'Windows版を入手',
        meta: 'ZIP・約970 MB',
        note: '全6章。展開して ARCHEIA.exe を起動',
        href: 'https://drive.google.com/file/d/1yynbcyGi0190MyJAkHoSGTclK9T64G3J/view',
      },
      {
        label: 'ソースコードを見る',
        meta: 'ZIP・約2.5 MB',
        note: 'コード閲覧用。外部素材は同梱していません',
        href: 'https://drive.google.com/file/d/1adBILr-MP8et2lrncUryiMPmv8w6UYy9/view',
      },
    ],
    pastVideos: [
      { label: '旧版プレイデモ', url: 'https://youtu.be/YeUKxFf2Q2c' },
      { label: '旧版アクションデモ', url: 'https://youtu.be/8I0dVK6sgcQ' },
    ],
    description:
      '『ARCHEIA — The Ember Rite』は、大勢の敵を倒していく集団戦と、相手の動きを見て避ける1対1のボス戦を組み合わせた、個人制作の三人称3Dアクションゲームです。全6章が完成しています。体力は時間とともに減り、敵を倒すと回復するため、攻め続けるほど有利になります。レベルアップで「祝福」を1つ選び、章ごとに9系統のビルドを組めます。キャラクター・モーション・環境・音の一部には購入／配布素材と生成AIを使用しています。',
    tech: ['Unity 6', 'URP', 'C#', 'VContainer', 'R3', 'UniTask', 'RenderGraph'],
    featured: {
      period: '2026年9月〜12月',
      tagline: '個人制作の3Dアクション・全6章',
      team: '個人（AIコーディングツールと分担）',
      role: 'ゲームの企画、戦闘システムの設計、実装方針の決定を担当しました。主人公のAnimator ControllerとCinemachineのロックオンカメラを自分で組み、主人公・雑魚・ボスの行動状態に応じたモーションの切り替えを試遊で確認し、調整しました。コード実装の多くにはClaude Codeを活用し、コードレビューとテストプレイを通じて、攻撃のタイミングやボスの予備動作の読みやすさを改善しました。',
      points: [
        {
          challenge: '攻撃モーションの再生速度を変えると、固定秒数で管理していた当たり判定やコンボ受付が、モーションの進み具合とずれる。',
          approach: '主人公の攻撃は、Animatorの正規化再生時間を参照して、当たり判定を有効にする区間とコンボ入力の受付区間を制御するようにした。',
          result: '判定と入力受付がモーションの進み具合に揃い、再生速度を変えても再調整が不要に。',
        },
        {
          challenge: 'ボスの技の選び方と、各技の予備動作や攻撃後の隙を、それぞれ調整できるようにしたい。',
          approach: '技を選ぶ処理はビヘイビアツリーに持たせ、選んだ技の予備動作・攻撃・隙は別の状態遷移で管理した。',
          result: '技を出す条件と、予備動作や攻撃後の隙の長さを、それぞれ調整できるようになった。',
        },
        {
          challenge: '剣閃がカーブで反転する。',
          approach: 'カメラに板を向ける方式に補正を重ねるのをやめ、刃が通過した面をそのまま形状にする方式に切り替えた。',
          result: '急な軌道でも破綻しなくなった。直らないときは方式ごと変える判断が必要だと学んだ。',
        },
        {
          challenge: '試遊で「近接攻撃が当たらない」という感想。',
          approach: '実測して剣先が判定に1.3m届いていないことを特定。直すと強くなりすぎたため、敵の攻撃力と同時攻撃数も下げて再調整。',
          result: '感覚的な不満を、数値で原因を特定して解消。',
        },
        {
          challenge: '9系統のビルドで、同じ敵でも倒しやすさが大きく変わってしまう。',
          approach: '強すぎる系統は派手な見た目を残し、威力・当たる回数・範囲だけを直した。修羅は特殊攻撃の倍率を2.8倍から2.1倍に、残光は残像の威力を28から16に下げた。',
          result: '特殊攻撃に偏らないよう通常攻撃も35%強くし、系統ごとの個性を残したまま強さの差を縮めた。',
        },
        {
          challenge: 'ボスが、育ったビルドではすぐに倒せ、体力を増やすと固いだけの相手になる。',
          approach: '章ごとの目標を表にして外れているボスを探し、体力ではなく、行動の速さ・フェイント・急接近・攻撃後に離れる動きで強くした。',
          result: '倍率を1つのファイルに集め、6章分をまとめて調整できるようにした。',
        },
      ],
      outcomeLabel: '設計・共通部品',
      outcome: [
        '戦闘や進行のルールをUnityのコンポーネントから分離し、約1,090件のEditModeテストで検証',
        'ボタンの連打・二重実行の防止と、画面を破棄するときのイベント購読解除を共通パッケージ化',
      ],
    },
  },
  {
    id: 'LOGICARTA',
    title: 'LOGICARTA',
    thumbnail: logicartaImg,
    description:
      'カードゲーム × タワーディフェンス × オートチェスを組み合わせた、Unity製の戦略バトルゲームです。サモナー選択、グリッド上のユニット配置、敵ウェーブ、ショップ、報酬、アーティファクトなどを備えたローグライト寄りの構成になっています。',
    tech: ['Unity', 'C#', 'UniTask', 'R3', 'VContainer'],
    demoUrl: 'https://unityroom.com/games/logicarta-demo',
    videoUrl: 'https://youtu.be/bqfVnrwbkg4',
    featured: {
      period: '2026年2月〜5月（約4ヶ月）',
      tagline: 'カード×タワーディフェンスの戦略バトル',
      team: '個人',
      role: '全工程（企画・ゲームデザイン・プログラミング・アーキテクチャ設計・UI実装）',
      points: [
        {
          challenge: '多種のカードデータや複雑なイベント管理など、経験のない規模の設計に挑戦したところ、依存関係が複雑化して機能を追加するたびに別の箇所が壊れる状態に陥った。',
          approach: 'サイバーエージェントの Game Client College で学んだ知識をもとに、VContainer による DI と R3 によるイベント駆動設計を導入して構造を作り直した。',
          result: '変更に強いコードベースに改善。設計の重要性を実践を通じて学んだ。',
        },
      ],
    },
  },
  {
    id: 'zanki: Boss Battle',
    title: 'Zanki: Boss Battle',
    thumbnail: zankiBossBattleImg,
    description:
      '隻狼インスパイアのボスバトル3Dアクションゲームプロトタイプです。ボスAIにML-Agents（強化学習）を実装し、プレイヤーの行動パターンを学習しながら強くなる仕組みを自作しました。体幹崩壊・パリィ・コンボなどのシステムをMVP+TDD設計で実装し、スキルベースの緊張感ある戦闘体験を目指しました。',
    tech: ['Unity', 'C#', 'ML-Agents', 'UniTask', 'R3', 'VContainer'],
    demoUrl: 'https://unityroom.com/games/zanki_boss',
    videoUrl: 'https://youtu.be/8jzUQTzkxY8',
    // githubUrl: 'https://github.com/shunshun0803/xxx',
    featured: {
      period: '2026年4月（約1ヶ月）',
      team: '個人',
      role: '全工程（企画・プログラミング・3Dアクション実装・強化学習AI設計・アニメーション）',
      points: [
        {
          challenge: 'ルールベースのボスAIは、パターンを読まれると緊張感が薄れる。',
          approach: 'ML-Agents（強化学習）で、プレイヤーの行動に適応して動くボスAIに挑戦した。',
        },
        {
          challenge: 'ダメージだけを報酬にすると、一方的に突進するだけの単調な挙動になった。',
          approach: '「適切な距離を保つ」「攻撃後に離脱する」「被ダメージを減らす」など複数の報酬・ペナルティを組み合わせた。',
          result: '接近・攻撃・離脱のサイクルを学習。ルールベースAIと比較し、より自然で読みにくい動きになることを確認。',
        },
      ],
    },
  },
  {
    id: 'EggIncubator',
    title: 'タマゴインキュベータ',
    thumbnail: EggIncubatorImg,
    description:
        'サイバーエージェントのプロトスプリントリーグで開発した、スマホを傾けてフライパンの上のタマゴを落とさずに孵す体感アクション。落とせば即ゲームオーバー。タマゴは中の生き物が動くたびに自分から暴れるため、放っておくと勝手に縁へ寄っていきます。孵化が進むのはフライパンに現れる「スイートスポット」にタマゴが乗っている間だけで、これは中央には出現せず縁寄りを移動し続けるため、安全な場所で待つという選択肢が成立しないのが核となる仕組みです。',
    tech: ['Unity', 'C#', 'Input System', 'ジャイロセンサー', 'URP', 'DOTween'],
    videoUrl: 'https://youtube.com/shorts/OYaqz8FUPKQ?feature=share',
    // githubUrl: 'https://github.com/shunshun0803/xxx',
    featured: {
      period: '2026年8月（2日間）',
      tagline: 'スマホを傾けて孵す体感アクション',
      team: '3人チーム / iOS',
      role: 'ゲーム全体の進行・状態管理、孵化進捗と難易度の制御、スイートスポットの挙動、各メンバーの実装の統合、UI・演出・操作感の調整',
      points: [
        {
          challenge: '説明を読まなくても、触ってすぐ遊び方が分かる操作にしたい。',
          approach: '端末の傾きとUnityの物理演算を組み合わせ、「傾ければ転がる」だけで成立する操作にした。',
        },
        {
          challenge: '傾けるだけの操作だと「中央で待ち続ける」のが最適解になり、緊張感が生まれない。',
          approach: 'スイートスポットを中央に出さず縁寄りを移動させ、孵化に近づくほどタマゴの動きも激しくした。',
          result: '成功に近づくほど失敗の危険も高まる、リスクとリターンのある体験に。',
        },
        {
          challenge: '3人が分担して作った機能（ジャイロ操作・物理挙動・演出）を、2日間で1つのゲームとして成立させる。',
          approach: '全体の進行・状態管理を自分が持ち、各メンバーの実装を統合して操作感まで調整した。',
        },
      ],
      outcome: 'サイバーエージェント プロトスプリントリーグ参加作品（初の本格チーム開発）',
    },
  },
  {
    id: 'Shikiri',
    title: '四季（シキ）り直し、お願いします！',
    thumbnail: shikiriTitleImg,
    videoUrl: 'https://youtu.be/srr7Pp5OGPA',
    gallery: [
      {
        src: shikiriTitleImg,
        caption: 'タイトル画面',
        alt: '桜・紅葉・雪の季節が並ぶキャンパスを背景に、「四季り直し、お願いします！」のロゴと「はじめる」ボタンが表示されたタイトル画面',
      },
      {
        src: shikiriMemoryImg,
        caption: '思い出チャット：AIの質問に、自分の思い出で答える（モックAIでの表示例）',
        alt: 'スマートフォン風の画面で、AIの質問に大学生活の思い出を文章で答える「思い出チャット」が開かれている画面',
      },
      {
        src: shikiriCardImg,
        caption: '答えた思い出から、AIがカードを生成（モックAIでの表示例）',
        alt: 'スマートフォン風の画面に、思い出チャットの内容から生成されたカードが表示され、デッキに加えるか選んでいる画面',
      },
      {
        src: shikiriBattleImg,
        caption: 'コストは「秒」。残り時間と戦うタイマー制バトル',
        alt: '教室を背景に、残り時間のタイマーと手札のカード5枚が並び、敵「花粉症」と戦っているバトル画面',
      },
      {
        src: shikiriMapImg,
        caption: '4月〜翌3月の一年をマップで進む',
        alt: 'スマートフォン風の地図アプリで、4月から6月の行き先のマスが並んでいるマップ画面',
      },
    ],
    description:
      'プレイヤーが大学生活の思い出をAIとのチャットで答えると、AIがその内容からカードの名前・効果・絵をその場で生成するカードゲームです。用意された山札から引くのではなく、自分の言葉から生まれた世界に一枚のカードでデッキを組むので、同じデッキは二度とできません。舞台は大学生の一年（4月〜翌3月）。花粉症や帰省ラッシュなど季節の困りごとが敵となり、コストが「秒」のタイマー制バトルで、最後に待つ「卒論」を目指します。普段使っているUnityとは異なる環境で、初対面のメンバーと3日間で制作し、試遊とポスターセッションで作品を紹介しました。',
    tech: ['Python', 'FastAPI', 'JavaScript', 'Azure OpenAI', 'GitHub Copilot'],
    featured: {
      period: '2026年10月31日〜11月2日（3日間）',
      team: '3人チーム（初対面のメンバー）',
      role: '主にAIによるカード生成とバトルシステムの実装を担当しました。プレイヤーとのチャット内容をもとに、生成AIがカードの名前・性能・効果を決める仕組みを作りました。',
      flow: [
        { title: '思い出を答える', text: 'AIの質問に、自分の大学生活の思い出で答える' },
        { title: 'AIがカードを生成', text: 'カードの名前・効果テキスト・絵を、その場で作る' },
        { title: 'デッキに加えて戦う', text: '世界に一枚のカードで、タイマー制バトルに挑む' },
      ],
      points: [
        {
          challenge: 'AIに自由にカードを作らせると、強すぎるカードや遊びに合わない効果が生まれ、バランスが崩れる。',
          approach: 'AIにはカードの名前・効果・絵を提案させ、使える効果の種類や効果量の上限、コストはサーバー側のルールで確定する形にした。生成に失敗したときはトークンを減らさない。',
          result: 'AIならではの目新しさを残しながら、ゲームとして成り立つ強さに収めた。',
        },
        {
          challenge: 'AIを何度でも呼べると、カードを手に入れる喜びも難易度の手応えも薄れる。',
          approach: 'カードの生成にはトークンが必要で、トークンは戦闘やイベントで稼ぐ資源にした。トークンの価格で、AIを呼べる回数を調整できる。',
        },
        {
          challenge: 'カードゲームに、ハッカソンらしいスピード感を出したい。',
          approach: 'カードのコストをマナではなく「秒」にし、カードを使う・敵に攻撃される・考えている間も残り時間が減るタイマー制のバトルにした。',
          result: '時間をコストに払い、残り数秒で突破する緊張感が生まれた。',
        },
        {
          challenge: '3日間で、発表できる作品を確実に仕上げる。',
          approach: 'チーム内で進捗を共有し、仕様や実装を相談しながら、予定したスケジュールに沿って開発を進めた。前回のハッカソンでの経験を踏まえ、安定して動く版を確保することも意識した。',
        },
      ],
      notes: [
        {
          heading: '試遊を通じた振り返り',
          paragraphs: [
            'カード生成では、会話のどの部分がカードの名前や効果に反映されたかが分かりづらく、プレイヤーが「自分で作った」と感じられる見せ方に課題が残りました。バトルでは、序盤を簡単にしたことで、短い試遊の中で制限時間の緊張感を味わえる場面まで届きにくくなりました。主要な機能に触れるまでの流れや、UIの操作テンポにも改善の余地がありました。',
            '次回は、仕様を決める段階で「プレイヤーに何を体験してほしいか」をチームで共有し、その体験を試せる最小限の形を早めに作ります。今回の作品であれば、会話で伝えたことがカードにどう反映されたかが分かり、そのカードをすぐ戦闘で使えるところまでを先に試します。カード生成と戦闘の実装が自分に集中した経験も踏まえ、試遊やバランス調整を具体的なタスクとして早めに分担し、結果に応じて優先順位を見直したいです。',
          ],
        },
        {
          heading: 'ハッカソンで得た学び',
          paragraphs: [
            '社員の方々から作品へのフィードバックをいただき、講演では『ドラゴンクエストX』の「おしゃべりスラミィ」や、QA・グラフィックチェックでのAI活用事例を伺いました。開発工程を支援する使い方と、プレイヤーの体験を作る使い方の両方に触れたことで、技術の選択肢を広く知り、作りたい体験や開発時間に合う方法を選ぶ力を伸ばしたいと感じました。',
          ],
        },
      ],
      outcome: 'スクウェア・エニックス AIハッカソン参加作品。試遊とポスターセッションで発表',
    },
  },
  // ── その他の作品 ──
  {
    id: 'ShiroFlip',
    title: 'ShiroFlip',
    thumbnail: ShiroFlipImg,
    description:
      'unity1weekで開発した、盤面の白黒を反転させながらゴールを目指すパズルゲーム。白いマスは安全、黒いマスは即死。反転は「ボタンを押した位置の周囲2マス」にしか効かないため、いつ押すかに加えて、どこに立って押すかが問われるのが核となる仕組みです。全30ステージ。1週間のゲームジャム作品ですが、期間内に最初のステージからゲームクリアまで、一本の流れとして遊べる状態に仕上げました。',
    tech: ['Unity', 'C#', 'UniTask', 'R3', 'VContainer'],
    period: '2026年7〜8月（unity1week・1週間）',
    demoUrl: 'https://unityroom.com/games/shunshun0803_shiroflip',
  },
  {
    id: 'ZombieShooter',
    title: 'Zombie Shooter',
    thumbnail: zombieShooterImg,
    description:
      '敵を撃ち落とし、1体でも突破されたらゲームオーバーというサバイバル・シューティングです。コンボや演出で「遊んでいて気持ちいい手応え」を出すことを目標に、UIの作り込みやDOTweenによるアニメーション演出にこだわって個人制作しました。',
    tech: ['Unity', 'C#', 'UniTask', 'R3', 'VContainer'],
    period: '2026年6月（約2週間）',
    demoUrl: 'https://unityroom.com/games/shunshun0803_zombieshooter',
    videoUrl: 'https://youtu.be/umT_MEtIvRU',
  },
  {
    id: 'Tic-Tac-Toe',
    title: 'Tic Tac Toe',
    thumbnail: ticTacToeImg,
    description:
      'Unityで制作した3D三目並べゲームです。対戦相手のAIにQ学習（強化学習）を実装し、対局を重ねるごとに強くなる仕組みを自作しました。',
    tech: ['Unity', 'C#', 'Q-Learning'],
    period: '2026年4月（約1週間）',
    demoUrl: 'https://unityroom.com/games/tic-tac-toe-ai',
    videoUrl: 'https://youtu.be/xzMpxUCaVlY',
  },
  {
    id: 'chronostep',
    title: 'ChronoStep',
    thumbnail: chronostepImg,
    description:
      'SUPERHOTから着想を得たトップダウンシューターです。止まれば敵の弾丸もスローモーションに。弾道の視覚化と弾の反射を実装して、戦略的なプレイを促進しています。',
    tech: ['Unity', 'C#'],
    period: '2026年1月（約2週間）',
    demoUrl: 'https://unityroom.com/games/chronostep',
    videoUrl: 'https://youtu.be/GIvMayEjD4M',
  },
  {
    id: 'red-survivor',
    title: 'RED.SURVIVOR',
    thumbnail: redSurvivorImg,
    description:
      'ヴァンサバ風の3Dアクションゲームプロトタイプです。3つの武器を強化しながら敵を倒していきます。VFXやポストエフェクトを駆使して、爽快な戦闘体験を目指しました。',
    tech: ['Unity', 'C#', 'R3','UniTask', 'VContainer'],
    period: '2025年11月〜2026年1月（約3ヶ月）',
    demoUrl: 'https://unityroom.com/games/redsurvivor',
    videoUrl: 'https://youtu.be/k0NvsP5da2Y',
  },

  {
    id: 'SoulFall',
    title: 'Soul Fall',
    thumbnail: soulFallImg,
    description:
      '研究室の展示用に作成したソウルライクゲームのプロトタイプです。プレイヤーは剣と盾を駆使して、敵の攻撃を回避しながら戦います。シンプルな操作性と挑戦的なゲームプレイを目指しました。',
    tech: ['Unity', 'C#'],
    demoUrl: 'https://play.unity.com/ja/games/ad74b4af-9945-4fc5-a8a7-0d6be68b4e0d/soul-fall',
    videoUrl: 'https://youtu.be/rGvcQK5-_f4',
  },
  {
    id: 'Kitchen-Chaos',
    title: 'Kitchen Chaos',
    thumbnail: kitchenChaosImg,
    description:
      'YouTubeの動画を参考に作成したOvercooked風のキッチンアクションゲームのプロトタイプです。プレイヤーはシェフとなり、注文された料理を作るために食材を切ったり、鍋で調理したりします。協力プレイも可能で、友達と一緒に楽しむことができます。',
    tech: ['Unity', 'C#'],
    demoUrl: 'https://shun08shun.itch.io/kitchenchaos',
    learning: true,
  },
  {
    id: 'little-adventure',
    title: 'Little Adventure',
    thumbnail: littleAdventureImg,
    description:
      'Udemyのコースを参考に作成した3Dアクションゲームのプロトタイプです。NavMesh・Animatorの使い方と、プレイヤーや敵の動きの実装を学びました。Cinemachineを使って、カメラワークも工夫しています。',
    tech: ['Unity', 'C#', 'NavMesh', 'Animator'],
    demoUrl: 'https://shun08shun.itch.io/littleadventure',
    learning: true,
  },

];
