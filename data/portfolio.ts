export interface ProfileInfo {
  nameJa: string;
  nameEn: string;
  role: string;
  primaryStack: string;
  tagline: string;
  taglineEn: string;
  subTagline: string;
  university: string;
  universityShort: string;
  focus: string;
  bioShort: string;
  bioDetail: string[];
  nowStatus: string;
  availabilityShort: string;
  interests: string[];
  email: string;
  githubUrl: string;
  githubHandle: string;
  githubSubUrl: string;
  githubSubHandle: string;
  zennUrl: string;
  zennHandle: string;
  xUrl: string;
  xHandle: string;
  instagramUrl: string;
  instagramHandle: string;
}

export interface KeyFact {
  label: string;
  value: string;
  sub: string;
}

export interface HeroSlide {
  id: string;
  number: string;
  src: string;
  alt: string;
  caption: string;
  shortLabel: string;
  objectPosition: string;
}

export interface ExperienceBullet {
  title: string;
  period?: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  statusNote: string;
  summary: string;
  items: ExperienceBullet[];
}

export interface TimelineItem {
  period: string;
  title: string;
  description: string;
}

export interface WorkLink {
  label: string;
  href: string;
}

export interface WebWork {
  id: string;
  number: string;
  title: string;
  category: string;
  role: string;
  period?: string;
  scale?: string;
  outcome?: string;
  outcomeDetail?: string;
  thumbnail?: string;
  thumbnailAlt?: string;
  summary: string;
  detailText?: string;
  highlights: string[];
  tech: string[];
  links: WorkLink[];
  featured?: boolean;
}

export interface DesignWork {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  href: string;
}

export interface IllustrationWork {
  id: string;
  title: string;
  src: string;
  description: string;
}

export interface VideoWork {
  id: string;
  title: string;
  src: string;
  description: string;
}

export type SkillLevel = "Proficient" | "Working" | "Learning";

export interface SkillItem {
  name: string;
  level?: SkillLevel;
  levelScore?: 1 | 2 | 3;
  note?: string;
}

export interface SkillCategory {
  number: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface Certificate {
  name: string;
  year: string;
  issuer: string;
}

export interface WorkCategorySummary {
  href: string;
  number: string;
  slug: "web" | "design" | "learning";
  title: string;
  subtitle: string;
  description: string;
  countLabel: string;
}

export interface AvailabilityRow {
  label: string;
  value: string;
}

export const PROFILE: ProfileInfo = {
  nameJa: "長田一輝",
  nameEn: "Kazuki Nagata",
  role: "KDOT ソフトウェアエンジニア・インターン / TypeScript・Next.js × AI",
  primaryStack: "TypeScript / Next.js — 実務で最も使っている技術",
  tagline: "一人ひとりに寄り添ったワクワクを提供する",
  taglineEn: "ENGINEERING HUMAN-CENTERED DELIGHT",
  subTagline:
    "TypeScript / Next.js を軸とした Web 開発と生成 AI 機能の実装を実務・チーム開発の両面で実践。認知科学の視点から、使う人の思考に自然とフィットする体験を設計しています。",
  university: "千葉工業大学 情報変革科学部 認知情報科学科 2年（2025年入学）",
  universityShort: "千葉工業大学 認知情報科学科 2年",
  focus: "メタ認知アプローチ・人間中心設計（HCI）・生成AI",
  bioShort:
    "長田一輝 — 千葉工業大学 情報変革科学部 認知情報科学科 2年（2025年入学）。KDOT にてソフトウェアエンジニア・インターンとして問い合わせAI返信案生成や運用・CI改善に携わりながら、TypeScript / Next.js・生成AI・UIデザインの交差点でプロダクトを開発しています。",
  bioDetail: [
    "中学時代から UI デザインと Python プログラミングに親しみ、つくることを通じて「人が心地よく使える仕組み」を探求してきました。",
    "N高等学校を卒業後、2025年に千葉工業大学 情報変革科学部 認知情報科学科へ進学（現在2年）。認知科学やメタ認知アプローチを学びながら、大学のチーム開発や個人開発でも実践を続けています。",
    "現在は KDOT のソフトウェアエンジニア・インターンとして、TypeScript / Next.js を中心に問い合わせAI返信案生成機能の実装、本番運用の可視性課題の調査・改善案設計、CI の切り分けと修正を担当しています。",
  ],
  nowStatus:
    "現在は KDOT にてソフトウェアエンジニア・インターンとして実務に携わっています。新規のご相談・共同開発などはメールよりお気軽にご連絡ください。",
  availabilityShort: "KDOTで実務インターン中",
  interests: [
    "TypeScript / Next.js",
    "UI / UX 改善",
    "アクセシビリティ",
    "対話的 AI / HCI",
    "生成 AI の実装と評価",
    "メタ認知アプローチ",
  ],
  email: "nagata.kzk@gmail.com",
  githubUrl: "https://github.com/nagatakazuki318",
  githubHandle: "nagatakazuki318",
  githubSubUrl: "https://github.com/tokageniki",
  githubSubHandle: "tokageniki",
  zennUrl: "https://zenn.dev/nagata_kzk",
  zennHandle: "@nagata_kzk",
  xUrl: "https://x.com/niki3705",
  xHandle: "@niki3705",
  instagramUrl: "https://www.instagram.com/tokageniki/",
  instagramHandle: "@tokageniki",
};

export const KEY_FACTS: KeyFact[] = [
  {
    label: "PRIMARY STACK",
    value: "TypeScript / Next.js",
    sub: "実務で最も使っている技術",
  },
  {
    label: "EXPERIENCE",
    value: "実務インターン中",
    sub: "KDOT ソフトウェアエンジニア・インターン",
  },
  {
    label: "AFFILIATION",
    value: "千葉工業大学 2年",
    sub: "認知情報科学科（2025年入学）",
  },
  {
    label: "CERTIFICATES",
    value: "3 資格取得",
    sub: "G検定・基本情報技術者・ITパスポート",
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "kdot-intern",
    role: "KDOT ソフトウェアエンジニア・インターン",
    organization: "KDOT",
    statusNote: "実務インターン中",
    summary:
      "問い合わせ対応を支援するAI返信案生成機能の実装をはじめ、本番運用の可視性課題の調査・改善案設計や CI の失敗切り分け・修正を担当しています。",
    items: [
      {
        title: "Discogs 問い合わせAI",
        period: "2026-11",
        detail:
          "問い合わせ文に対するAI返信案生成機能の実装を担当し、レビュー承認・マージまで完了。",
      },
      {
        title: "Mercari Shops 問い合わせAI",
        period: "2026-12",
        detail:
          "問い合わせへのAI返信案生成機能を実装し、PRマージおよび本番デプロイ済み。Webhook登録バッチを実行済み。Webhookで問い合わせを取り込み、AIが返信案を生成し、人が確認して送信する仕組みを担当。",
      },
      {
        title: "運用・障害対応",
        detail:
          "本番運用で発生した可視性の課題を調査し、原因の切り分けと改善案の設計を担当。",
      },
      {
        title: "CI 運用",
        detail:
          "GitHub Actions の失敗をログで切り分け、型・lint・テストの修正PRを複数マージ。",
      },
    ],
  },
];

export const AVAILABILITY_CONDITIONS: AvailabilityRow[] = [
  {
    label: "開始時期",
    value: "時期はご相談ください",
  },
  {
    label: "稼働日数・時間",
    value: "稼働日数はご相談ください",
  },
  {
    label: "稼働形態",
    value: "リモート・出社など内容に応じてご相談ください",
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "dinosaur",
    number: "01",
    src: "/bg-hero.jpg",
    alt: "博物館に展示された首長竜の骨格標本",
    caption: "FIG. 01 — CURIOSITY & STRUCTURE",
    shortLabel: "SKELETON",
    objectPosition: "50% 50%",
  },
  {
    id: "frog",
    number: "02",
    src: "/hero/frog-leaf.jpg",
    alt: "緑の葉の陰からひょっこり覗く小さなカエル",
    caption: "FIG. 02 — OBSERVATION & PLAY",
    shortLabel: "FROG",
    objectPosition: "50% 34%",
  },
  {
    id: "cannon",
    number: "03",
    src: "/hero/cannon-model.jpg",
    alt: "精巧に作られた大砲の展示模型",
    caption: "FIG. 03 — CRAFT & MECHANICS",
    shortLabel: "CANNON",
    objectPosition: "50% 45%",
  },
  {
    id: "jellyfish",
    number: "04",
    src: "/hero/jellyfish.jpg",
    alt: "暗い水中で青白く光り漂うクラゲ",
    caption: "FIG. 04 — WONDER & FLUIDITY",
    shortLabel: "JELLYFISH",
    objectPosition: "50% 48%",
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: "2026-12",
    title: "Mercari Shops 問い合わせAI マージ・デプロイ",
    description:
      "KDOT ソフトウェアエンジニア・インターンにて、問い合わせへのAI返信案生成機能のPRがマージ・本番デプロイされ、Webhook登録バッチを実行。",
  },
  {
    period: "2026-11",
    title: "Discogs 問い合わせAI PR承認",
    description:
      "KDOT ソフトウェアエンジニア・インターンにて、問い合わせ文に対するAI返信案生成機能のPRがレビュー承認・マージ。",
  },
  {
    period: "2026-11",
    title: "CIT LINK 交流イベント実運用",
    description:
      "認知情報科学実験２の6人チームで開発した異学年交流プラットフォーム「CIT LINK」を 2026-11-27 の交流イベント「スカーレット・リンク」で実運用。チーム全体の成果として事前調査301件・累計利用者102名・イベント24名参加・事後アンケート肯定的回答9割超（回答12件／参加24名）を記録。",
  },
  {
    period: "2025 – PRESENT",
    title: "千葉工業大学 情報変革科学部 認知情報科学科 2年（2025年入学）",
    description:
      "認知科学と情報技術の融合領域を専攻。メタ認知アプローチや人間中心設計を学びながら、Web 開発・生成 AI・UI デザインを実践。",
  },
  {
    period: "2022 – 2025",
    title: "N高等学校 卒業",
    description:
      "Python による画像生成・音声対話システムや、架空サービスの Web サイト制作、イベント公式サイトのチーム制作など幅広いプロジェクトに挑戦。在学中に IT パスポート・基本情報技術者試験を取得。",
  },
  {
    period: "JUNIOR HIGH",
    title: "UI デザインと Python との出会い",
    description:
      "独学で Python と UI デザインに触れ始めたことが、現在の「Web × AI × Design」という制作軸の原点に。",
  },
];

export const WEB_WORKS: WebWork[] = [
  {
    id: "cit-link",
    number: "01",
    title: "CIT LINK（異学年交流プラットフォーム）",
    category: "Web App / Team",
    role: "ログイン機能、データベース設定、授業評価（選択項目追加・「参考になった」ボタン・トップページプレビュー）、サイト全体のリデザインと可読性改善、SEO設定",
    period: "2026年秋",
    scale: "認知情報科学実験２、6人チーム",
    outcome:
      "チーム全体の成果：事前調査301件 ／ 累計利用者102名 ／ 交流イベント24名参加・肯定的回答9割超",
    outcomeDetail:
      "チーム全体の成果：事前調査301件 ／ 累計利用者102名 ／ 交流イベント「スカーレット・リンク」24名参加・事後アンケート肯定的回答9割超（「とても楽しかった」66.7%＋「楽しかった」25.0%、回答12件／参加24名 ※回答母数が小さい点は留意事項）。補足（2026-12-16時点の運用数値）：スレッド8・投稿27・授業評価21件。",
    thumbnail: "/works/thumbs/cit-link.png",
    thumbnailAlt: "CIT LINK ログイン画面のスクリーンショット（個人情報を含まない公開画面）",
    summary:
      "異学年間の交流不足を課題に、1〜3年生301件の事前調査をもとに掲示板・授業評価・カレンダー・情報ポータルを備えたサイトを6人チームで開発。",
    detailText:
      "異学年間の交流不足（既存イベントの周知不足、学年間の情報格差、オンライン交流の場の不在）を課題に、1〜3年生301件の事前調査をもとに掲示板・授業評価・カレンダー・情報ポータルを備えたサイトをチーム開発した（以下の数値はすべてチーム全体の成果）。公開後は呼びかけと交流イベント「スカーレット・リンク」（24名参加）を実施し、累計利用者は102名に達した。イベント事後アンケートでは「とても楽しかった」66.7%＋「楽しかった」25.0%で肯定的回答が9割を超えた（回答12件／参加24名。回答母数が小さい点は留意事項）。残る課題は定期的な周知の難しさ、高学年の動機付け、利用者の学年偏り。",
    highlights: [
      "担当（GitHub履歴で確定）：ログイン機能、データベース設定",
      "担当：授業評価（選択項目追加・「参考になった」ボタン PR #1・トップページプレビュー PR #2）",
      "担当：サイト全体のリデザイン（PR #5）と可読性改善（PR #6）、SEO設定",
      "チーム全体の成果補足（2026-12-16時点の運用数値）：スレッド8・投稿27・授業評価21件",
    ],
    tech: ["Next.js", "TypeScript", "Supabase"],
    links: [
      { label: "公開サイトを見る", href: "https://cit-link-eta.vercel.app" },
      { label: "GitHub", href: "https://github.com/nagatakazuki318/cit-link" },
    ],
    featured: true,
  },
  {
    id: "cardgame-board",
    number: "02",
    title: "カードゲーム盤面",
    category: "Web App / Solo",
    role: "企画・UI設計・フロントエンド・Supabase連携（個人開発）",
    period: "2026-12 公開確認",
    scale: "個人開発",
    outcome: "2画面同期対応・17デッキ / 165枚のカード画像・Supabase連携・Vercel公開",
    thumbnail: "/works/thumbs/cardgame.png",
    thumbnailAlt: "カードゲーム盤面のルーム入室・盤面UIのスクリーンショット",
    summary:
      "2画面でリアルタイム同期できるブラウザ上のカードゲーム盤面アプリ。17デッキ・165枚のカード画像と Supabase 連携を備え、Vercel で公開。",
    highlights: [
      "対戦ルームコードによる入室と2画面同期に対応した盤面 UI を個人開発で構築",
      "17デッキ・165枚のカード画像を扱うデータ構成と Supabase 連携を実装し Vercel に公開",
    ],
    tech: ["TypeScript", "Next.js", "Supabase", "Vercel"],
    links: [
      { label: "公開サイトを見る", href: "https://card-game-ecru-iota.vercel.app" },
      { label: "GitHub", href: "https://github.com/nagatakazuki318/cardgame" },
    ],
    featured: true,
  },
  {
    id: "ai-image-gen",
    number: "03",
    title: "好み特徴学習 × AI画像生成システム",
    category: "AI / Desktop App",
    role: "企画・アルゴリズム設計・GUI実装（個人制作）",
    summary:
      "ユーザーの評価フィードバックをもとに好みの特徴語を word2vec で探索し、Stable Diffusion で対話的に画像を生成する GUI アプリ。",
    highlights: [
      "ユーザーの好みに応じて類似特徴語を反復的に拡張・置換する対話ループを設計",
      "Flet を用いた直感的な GUI 上で評価と再生成をシームレスに完結",
    ],
    tech: ["Python", "diffusers", "word2vec", "gensim", "Flet"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/tokageniki/found-LOVE",
      },
    ],
    featured: true,
  },
  {
    id: "voice-dialogue",
    number: "04",
    title: "音声認識 × VOICEVOX 会話システム",
    category: "HCI / Voice AI",
    role: "対話フロー設計・Python実装（個人制作）",
    summary:
      "マイクからの音声認識・対話 API・VOICEVOX による音声合成を連携させ、キャラクターと自然な音声対話を行う HCI プロトタイプ。",
    highlights: [
      "音声入力 → テキスト化 → 応答生成 → 音声合成・再生までを一貫して自動化",
      "ローカルの VOICEVOX エンジンと連携し、リトライ制御を含む安定した音声生成を実装",
    ],
    tech: ["Python", "SpeechRecognition", "VOICEVOX", "REST API"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/tokageniki/voice-recognition",
      },
    ],
    featured: true,
  },
  {
    id: "damage-site",
    number: "05",
    title: "災害時多言語サポート検定（架空サイト）",
    category: "Frontend / UI Design",
    role: "ロゴ・UIデザイン・フロントエンド実装",
    summary:
      "架空の資格検定をテーマに「実在しそうな信頼感と分かりやすさ」を追求してロゴ・バナーからフロントエンドまで一貫制作。",
    highlights: [
      "ロゴ・バナーのアートワーク制作から固定ヘッダー・お知らせ帯・日程セクションまで設計",
      "jQuery と slick-carousel を組み込んだフロントエンド実装",
    ],
    tech: ["HTML", "CSS", "JavaScript", "jQuery", "slick-carousel"],
    links: [
      { label: "デモを見る", href: "/works/DAMAGE/Home.html" },
      { label: "GitHub", href: "https://github.com/tokageniki/damage" },
    ],
  },
  {
    id: "face-detection",
    number: "06",
    title: "リアルタイム顔検出プロトタイプ",
    category: "Computer Vision",
    role: "画像処理実装（個人制作）",
    summary:
      "OpenCV と Caffe SSD モデルを用い、Web カメラ映像からリアルタイムに顔を検出して信頼度スコア付きで描画する実験ツール。",
    highlights: [
      "信頼度しきい値によるフィルタリングとバウンディングボックス描画をリアルタイム処理",
      "キー操作によるフレーム保存（s）および終了（q）のシンプルな操作系を実装",
    ],
    tech: ["Python", "OpenCV", "NumPy", "Caffe SSD"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/tokageniki/face-recognition",
      },
    ],
  },
  {
    id: "reitaisai",
    number: "07",
    title: "博麗神社例大祭ホームページ",
    category: "Web Design / Team",
    role: "デザイン・複数コンテンツ制作（チーム参画）",
    summary:
      "年間数万人が参加する大型イベントの公式サイト制作に参画。企画紹介ページや入場券販売ページなど複数コンテンツを担当。",
    highlights: [
      "大規模イベントの多様な来場者に向けて、情報導線と視認性を意識したページ構成を設計",
      "チーム制作の中で企画紹介・チケット案内など複数セクションの制作・調整を担当",
    ],
    tech: ["Web Design", "UI/UX", "Team Production"],
    links: [],
  },
];

export const DESIGN_WORKS: DesignWork[] = [
  {
    id: "rpg-presentation",
    number: "01",
    title: "3分RPGプレゼン",
    category: "Planning / Slide",
    description:
      "RPG の構造を取り入れることで、楽しみながらプレゼン練習を継続できる企画提案スライド。",
    href: encodeURI("/works/3プレゼン.pdf"),
  },
  {
    id: "katakanashi",
    number: "02",
    title: "かたかなーし",
    category: "Game Design",
    description:
      "ルール設計からビジュアル・体験設計までをまとめたオリジナルカードゲーム企画資料。",
    href: encodeURI("/works/かたかなーし.pdf"),
  },
  {
    id: "my-quest-report",
    number: "03",
    title: "My Quest Report",
    category: "Self Analysis",
    description:
      "自分の「好き・強み・価値観」を言語化し、キャリアや創作の軸を整理したレポート。",
    href: encodeURI("/works/My Quest Report.pdf"),
  },
  {
    id: "social-robot",
    number: "04",
    title: "ソーシャルロボットをもっと身近に",
    category: "Research / Cognitive Science",
    description:
      "認知科学 × AI の視点から、人とソーシャルロボットの自然な関係性を考察した研究発表資料。",
    href: encodeURI("/works/ソーシャルロボットをもっと身近にするために.pdf"),
  },
];

export const ILLUSTRATION_WORKS: IllustrationWork[] = [
  {
    id: "kumo-chan",
    title: "くもちゃん",
    src: "/works/くもちゃん.png",
    description: "CLIP STUDIO PAINT / Photoshop によるデジタルイラスト練習作品。",
  },
  {
    id: "ryu-chan",
    title: "りゅうちゃん",
    src: "/works/りゅうちゃん.png",
    description: "キャラクター表現・配色の習作。",
  },
  {
    id: "jiyu",
    title: "自由",
    src: "/works/自由.png",
    description: "構図と雰囲気づくりを意識したイラスト習作。",
  },
];

export const VIDEO_WORKS: VideoWork[] = [
  {
    id: "shoujo-junbi",
    title: "少女準備中（アニメーション習作）",
    src: encodeURI("/works/少女準備中.mp4"),
    description: "キャラクターアニメーションの制作過程を記録した習作動画。",
  },
  {
    id: "animation-2",
    title: "アニメーション習作 #2",
    src: "/works/2.mp4",
    description: "動きのタイミングや演出を検証したアニメーション練習動画。",
  },
];

export const WORK_CATEGORIES: WorkCategorySummary[] = [
  {
    href: "/works/web",
    number: "01",
    slug: "web",
    title: "Web / Programming",
    subtitle: "FRONTEND · AI · HCI",
    description:
      "チーム開発・個人開発の Web アプリ、対話的 AI、音声対話や画像処理の実装プロジェクト。",
    countLabel: `${WEB_WORKS.length} PROJECTS`,
  },
  {
    href: "/works/design",
    number: "02",
    slug: "design",
    title: "Design & Presentation",
    subtitle: "PLANNING · RESEARCH · SLIDES",
    description:
      "企画提案スライド、カードゲーム設計、認知科学 × AI の研究資料。",
    countLabel: `${DESIGN_WORKS.length} DOCUMENTS`,
  },
  {
    href: "/works/learning",
    number: "03",
    slug: "learning",
    title: "Learning / Creative",
    subtitle: "ILLUSTRATION · ANIMATION",
    description:
      "イラストやアニメーションの学習過程・ビジュアル表現の習作ギャラリー。",
    countLabel: `${ILLUSTRATION_WORKS.length + VIDEO_WORKS.length} WORKS`,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    number: "01",
    title: "Development Practice",
    description:
      "実務インターンおよび個人開発での利用実績と関与範囲。",
    items: [
      {
        name: "TypeScript / Next.js",
        level: "Proficient",
        levelScore: 3,
        note: "実務で最も使用",
      },
      {
        name: "GitHub Actions",
        level: "Working",
        levelScore: 2,
        note: "CI運用・失敗切り分け",
      },
      {
        name: "AWS ECS / CloudWatch / IAM",
        level: "Working",
        levelScore: 2,
        note: "運用・ログ調査",
      },
      {
        name: "Neon / Postgres",
        level: "Working",
        levelScore: 2,
        note: "実務で利用",
      },
      {
        name: "Datadog",
        level: "Working",
        levelScore: 2,
        note: "ログ調査",
      },
      {
        name: "Slack連携",
        level: "Working",
        levelScore: 2,
        note: "実務で利用",
      },
      {
        name: "Cloudflare Workers",
        level: "Working",
        levelScore: 2,
        note: "デプロイ運用",
      },
      {
        name: "Supabase",
        level: "Working",
        levelScore: 2,
        note: "個人開発で利用（RLSレビューとDB分離を実施・検証済み）",
      },
      {
        name: "Webhook連携",
        level: "Working",
        levelScore: 2,
        note: "実務で実装",
      },
      {
        name: "Playwright",
        level: "Working",
        levelScore: 2,
        note: "E2E・撮影で利用",
      },
      {
        name: "Terraform",
        level: "Learning",
        levelScore: 1,
        note: "planの読み取り",
      },
    ],
  },
  {
    number: "02",
    title: "Programming Languages",
    description: "実務の TypeScript から AI・ツール実装、インタラクティブ開発まで。",
    items: [
      {
        name: "TypeScript / JavaScript",
        level: "Proficient",
        levelScore: 3,
        note: "実務・個人開発でのメイン言語（Next.js / 型安全な UI 実装）",
      },
      {
        name: "Python",
        level: "Proficient",
        levelScore: 3,
        note: "生成 AI / 音声対話 / 画像処理プロトタイプ",
      },
      {
        name: "HTML / CSS",
        level: "Working",
        levelScore: 2,
        note: "セマンティック設計・レスポンシブレイアウト",
      },
      {
        name: "C#",
        level: "Learning",
        levelScore: 1,
        note: "Unity でのインタラクティブ表現",
      },
    ],
  },
  {
    number: "03",
    title: "Web & AI Frameworks",
    description: "モダンなフロントエンド基盤と機械学習ライブラリの統合。",
    items: [
      {
        name: "Next.js / React",
        level: "Proficient",
        levelScore: 3,
        note: "App Router・コンポーネント設計（実務で最も使用）",
      },
      {
        name: "Tailwind CSS",
        level: "Working",
        levelScore: 2,
        note: "デザインシステム・ユーティリティ設計",
      },
      {
        name: "diffusers / gensim / OpenCV",
        level: "Working",
        levelScore: 2,
        note: "Stable Diffusion・word2vec・リアルタイム顔検出",
      },
      {
        name: "Flet / jQuery",
        level: "Working",
        levelScore: 2,
        note: "デスクトップ GUI・LP 実装",
      },
    ],
  },
  {
    number: "04",
    title: "Design & Creative Tools",
    description: "UI 設計・ロゴ・イラスト・発表資料まで一貫して視覚化。",
    items: [
      { name: "Illustrator", note: "ロゴ・アイコン・ベクター素材制作" },
      { name: "Photoshop", note: "画像補正・キービジュアル制作" },
      { name: "CLIP STUDIO PAINT", note: "イラスト・アニメーション習作" },
      {
        name: "Git / GitHub · VS Code · Unity",
        note: "バージョン管理・開発環境",
      },
    ],
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    name: "G検定（JDLA Deep Learning for GENERAL）",
    year: "2025",
    issuer: "一般社団法人日本ディープラーニング協会",
  },
  {
    name: "基本情報技術者試験",
    year: "2024",
    issuer: "IPA（情報処理推進機構）",
  },
  {
    name: "ITパスポート試験",
    year: "2023",
    issuer: "IPA（情報処理推進機構）",
  },
];
