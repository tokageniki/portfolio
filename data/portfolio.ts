export interface ProfileInfo {
  nameJa: string;
  nameEn: string;
  role: string;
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
  summary: string;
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

export const PROFILE: ProfileInfo = {
  nameJa: "長田一輝",
  nameEn: "Kazuki Nagata",
  role: "Web × AI × Design — 学生エンジニア",
  tagline: "一人ひとりに寄り添ったワクワクを提供する",
  taglineEn: "ENGINEERING HUMAN-CENTERED DELIGHT",
  subTagline:
    "認知科学の視点と Web / AI の実装力を掛け合わせ、使う人の思考と感情に自然とフィットする体験を設計・開発しています。",
  university: "千葉工業大学 情報変革科学部 認知情報科学科（2025年入学）",
  universityShort: "千葉工業大学 認知情報科学科",
  focus: "メタ認知アプローチ・人間中心設計（HCI）・生成AI",
  bioShort:
    "長田一輝 — 学生エンジニア。技術（Web / AI）とデザインを組み合わせ、「人に寄り添う体験」を設計・実装します。現在は千葉工業大学 情報変革科学部 認知情報科学科でメタ認知アプローチを学んでいます。",
  bioDetail: [
    "中学時代から UI デザインと Python プログラミングに親しみ、つくることを通じて「人が心地よく使える仕組み」を探求してきました。",
    "N高等学校を卒業後、2025年に千葉工業大学 情報変革科学部 認知情報科学科へ進学。認知科学やメタ認知アプローチの視点を学びながら、Web フロントエンド・対話的 AI・ビジュアルデザインの交差点で制作を続けています。",
    "技術単体の面白さにとどまらず、誰がどんな場面で触れるのかを想像しながら、試作・検証・改善を重ねるものづくりを大切にしています。",
  ],
  nowStatus:
    "Webフロント実務インターン／個人プロジェクトの共同開発を募集中です。ちょっとしたご相談でもお気軽にご連絡ください。",
  availabilityShort: "フロント実務インターン / 共同開発 募集中",
  interests: [
    "UI / UX 改善",
    "アクセシビリティ",
    "対話的 AI / HCI",
    "生成 AI の実装と評価",
    "メタ認知アプローチ",
  ],
  email: "tokatyan36@gmail.com",
  githubUrl: "https://github.com/tokageniki",
  githubHandle: "tokageniki",
  instagramUrl: "https://www.instagram.com/tokageniki/",
  instagramHandle: "@tokageniki",
};

export const KEY_FACTS: KeyFact[] = [
  {
    label: "AFFILIATION",
    value: "千葉工業大学",
    sub: "認知情報科学科（2025年入学）",
  },
  {
    label: "DISCIPLINES",
    value: "Web × AI × UI",
    sub: "Next.js / TypeScript / Python / Design",
  },
  {
    label: "CERTIFICATES",
    value: "3 資格取得",
    sub: "G検定・基本情報技術者・ITパスポート",
  },
  {
    label: "STATUS",
    value: "相談受付中",
    sub: "Webフロント実務インターン / 共同開発",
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
    period: "2025 – PRESENT",
    title: "千葉工業大学 情報変革科学部 認知情報科学科",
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
    id: "reitaisai",
    number: "01",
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
    featured: true,
  },
  {
    id: "ai-image-gen",
    number: "02",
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
        label: "ソースコードを見る",
        href: encodeURI("/works/ソースコード_長田一輝.txt"),
      },
    ],
    featured: true,
  },
  {
    id: "voice-dialogue",
    number: "03",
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
        label: "ソースコードを見る",
        href: encodeURI("/works/音声認識.py"),
      },
    ],
    featured: true,
  },
  {
    id: "damage-site",
    number: "04",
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
    links: [{ label: "デモを見る", href: "/works/DAMAGE/Home.html" }],
    featured: true,
  },
  {
    id: "face-detection",
    number: "05",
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
        label: "ソースコードを見る",
        href: encodeURI("/works/face recognize.py"),
      },
    ],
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
      "Web サイト制作、対話的 AI アプリ、音声対話や画像処理の実装プロジェクト。",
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
    title: "Programming Languages",
    description: "AI・ツール実装から Web フロントエンド、インタラクティブ開発まで。",
    items: [
      {
        name: "Python",
        level: "Proficient",
        levelScore: 3,
        note: "生成 AI / 音声対話 / 画像処理プロトタイプ",
      },
      {
        name: "TypeScript / JavaScript",
        level: "Working",
        levelScore: 2,
        note: "Next.js / 型安全な UI 実装",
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
    number: "02",
    title: "Web & AI Frameworks",
    description: "モダンなフロントエンド基盤と機械学習ライブラリの統合。",
    items: [
      {
        name: "Next.js / React",
        level: "Working",
        levelScore: 2,
        note: "App Router・コンポーネント設計",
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
    number: "03",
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
