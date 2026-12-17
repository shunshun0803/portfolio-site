export interface TimelineEvent {
  date: string;
  title: string;
  detail?: string;
  highlight?: boolean; // 企業イベント・受賞など、特に目立たせたいもの
}

/**
 * 経歴・実績のタイムライン（上ほど新しい）。
 * 【要記入】を含むテキストはサイト上で赤字になる。
 */
export const timeline: TimelineEvent[] = [
  {
    date: '2026.10〜11',
    title: 'スクウェア・エニックス 生成AIを組み込んだ新規ゲーム開発ハッカソン（3日間）参加',
    detail: '10月31日〜11月2日。初対面のメンバーとチームを組み、会話からカードを作るバトルゲーム「四季（シキ）り直し、お願いします！」を制作',
    highlight: true,
  },
  {
    date: '2026.09',
    title: 'ゲームフリーク ビルド効率化インターン（3日間）参加',
    highlight: true,
  },
  {
    date: '2026.09',
    title: 'コロプラ 1day インターンシップ 参加',
    highlight: true,
  },
  {
    date: '2026.09〜',
    title: '3Dアクション「ARCHEIA」制作開始',
    detail: '集団戦と1対1のボス戦を組み合わせた三人称アクション。2026年12月に全6章が完成',
  },
  {
    date: '2026.08',
    title: 'サイバーエージェント プロトスプリントリーグ 参加',
    detail: '3人チームで2日間開発。進行管理と各メンバーの実装の統合を担当',
    highlight: true,
  },
  {
    date: '2026.08',
    title: 'Cygames 1day ワークショップ 参加',
    highlight: true,
  },
  {
    date: '2026.07',
    title: 'unity1week「しろ」参加',
    detail: '1週間でパズルゲーム「ShiroFlip」を個人開発',
  },
  {
    date: '2026.04',
    title: '会津大学大学院 入学',
    detail: '学部3年次から大学院へ進学（制度上、学部は2026年3月に退学）。音に反応するキャラクターアニメーションを研究',
  },
  {
    date: '2026.02〜03',
    title: 'サイバーエージェント Game Client College 受講',
    detail: 'ゲームクライアントのアーキテクチャ設計を学び、Logicarta の設計改善に活用',
    highlight: true,
  },
  {
    date: '2025',
    title: '本格的にゲーム開発を開始',
    detail: '以降、作品ごとに意図的に新しい技術（DI・R3・ML-Agents・シェーダー等）へ挑戦',
  },
  {
    date: '2023.04',
    title: '会津大学 コンピュータ理工学部 入学',
  },
];
