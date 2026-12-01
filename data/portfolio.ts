export interface ProfileInfo {
  nameJa: string;
  nameEn: string;
  role: string;
  tagline: string;
  subTagline: string;
  university: string;
  focus: string;
  bioShort: string;
  bioDetail: string[];
  nowStatus: string;
  interests: string[];
  email: string;
  githubUrl: string;
  githubHandle: string;
  instagramUrl: string;
  instagramHandle: string;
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
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  tech: string[];
  links: WorkLink[];
  featured?: boolean;
}

export interface DesignWork {
  id: string;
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
  note?: string;
}

export interface SkillCategory {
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
  subTagline:
    "技術（Web / AI）とUIデザインの知見を組み合わせ、人の心に自然と馴染み、動かす体験を設計・実装しています。",
  university: "千葉工業大学 情報変革科学部 認知情報科学科（2025年入学）",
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

export const TIMELINE: TimelineItem[] = [
  {
    period: "2025 – Present",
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
    period: "Junior High",
    title: "UI デザインと Python との出会い",
    description:
      "独学で Python と UI デザインに触れ始めたことが、現在の「Web × AI × Design」という制作軸の原点に。",
  },
];

export const WEB_WORKS: WebWork[] = [
  {
    id: "reitaisai",
    title: "博麗神社例大祭ホームページ",
    category: "Web Design / Team",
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
    title: "好み特徴学習 × AI画像生成システム",
    category: "AI / Desktop App",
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
    title: "音声認識 × VOICEVOX 会話システム",
    category: "HCI / Voice AI",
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
    title: "災害時多言語サポート検定（架空サイト）",
    category: "Frontend / UI Design",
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
    title: "リアルタイム顔検出プロトタイプ",
    category: "Computer Vision",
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
    title: "3分RPGプレゼン",
    category: "Planning / Slide",
    description:
      "RPG の構造を取り入れることで、楽しみながらプレゼン練習を継続できる企画提案スライド。",
    href: encodeURI("/works/3プレゼン.pdf"),
  },
  {
    id: "katakanashi",
    title: "かたかなーし",
    category: "Game Design",
    description:
      "ルール設計からビジュアル・体験設計までをまとめたオリジナルカードゲーム企画資料。",
    href: encodeURI("/works/かたかなーし.pdf"),
  },
  {
    id: "my-quest-report",
    title: "My Quest Report",
    category: "Self Analysis",
    description:
      "自分の「好き・強み・価値観」を言語化し、キャリアや創作の軸を整理したレポート。",
    href: encodeURI("/works/My Quest Report.pdf"),
  },
  {
    id: "social-robot",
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
    slug: "web",
    title: "Web / Programming",
    subtitle: "Frontend · AI · HCI",
    description: "Web サイト制作、対話的 AI アプリ、音声対話や画像処理の実装プロジェクト。",
    countLabel: `${WEB_WORKS.length} Projects`,
  },
  {
    href: "/works/design",
    slug: "design",
    title: "Design & Presentation",
    subtitle: "Planning · Research · Slides",
    description: "企画提案スライド、カードゲーム設計、認知科学 × AI の研究資料。",
    countLabel: `${DESIGN_WORKS.length} Documents`,
  },
  {
    href: "/works/learning",
    slug: "learning",
    title: "Learning / Creative",
    subtitle: "Illustration · Animation",
    description: "イラストやアニメーションの学習過程・ビジュアル表現の習作ギャラリー。",
    countLabel: `${ILLUSTRATION_WORKS.length + VIDEO_WORKS.length} Works`,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "AI・ツール実装から Web フロントエンド、ゲーム開発まで幅広く対応。",
    items: [
      { name: "Python", level: "Proficient", note: "生成 AI / 音声対話 / 画像処理" },
      { name: "TypeScript / JavaScript", level: "Working", note: "Next.js / UI インタラクション" },
      { name: "HTML / CSS", level: "Working", note: "レスポンシブ設計・コンポーネント実装" },
      { name: "C#", level: "Learning", note: "Unity を用いたインタラクティブ表現" },
    ],
  },
  {
    title: "Web & AI Frameworks",
    description: "モダンな Web フロントエンド構築と機械学習ライブラリの組み合わせ。",
    items: [
      { name: "Next.js / React", level: "Working", note: "App Router・ポートフォリオ構築" },
      { name: "Tailwind CSS", level: "Working", note: "デザインシステム・ユーティリティ設計" },
      { name: "diffusers / gensim / OpenCV", level: "Working", note: "Stable Diffusion・word2vec・顔検出" },
      { name: "Flet / jQuery", level: "Working", note: "デスクトップ GUI・LP 実装" },
    ],
  },
  {
    title: "Design & Creative Tools",
    description: "UI 設計からロゴ・イラスト・発表資料まで一貫してビジュアル化。",
    items: [
      { name: "Illustrator", note: "ロゴ・アイコン・ベクター素材" },
      { name: "Photoshop", note: "画像補正・ビジュアル制作" },
      { name: "CLIP STUDIO PAINT", note: "イラスト・アニメーション習作" },
      { name: "Git / GitHub · VS Code · Unity", note: "開発環境・バージョン管理" },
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
