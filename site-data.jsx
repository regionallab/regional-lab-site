// ==========================================================
// SITE DATA — PC版・スマホ版 共通のコンテンツソース
// ここを編集すると PC版・スマホ版 両方に反映されます。
// 色は全パレット共通の hex を直接指定（akane/ai/koke）。
// ==========================================================

const SITE_COLORS = {
  akane: '#9a3324',
  ai: '#1f3552',
  koke: '#5a6b3d',
  taisha: '#b87d56',  // 代赭（Re.Nova）
};

window.siteDataJa = {
  colors: SITE_COLORS,

  // ----- 背景の風景写真 -----
  // assets/ に置いた写真のパスを並べると、サイト全体の背景でゆっくり
  // 拡大しながら入れ替わります。空のままなら従来どおりの無地（和紙色）。
  // 写真は縮小せずそのままの画素数で置いてください。横長が向いています。
  backdrop: {
    photos: [
      'assets/bg-01-taki-fuchi.jpg',     // 渓流の滝とエメラルドの淵
      'assets/bg-02-dam-lake.jpg',       // ターコイズのダム湖
      'assets/bg-03-emerald-fuchi.jpg',  // 淵（撮影）
      'assets/bg-04-ropeway.jpg',        // 新緑のロープウェイ
      'assets/bg-05-kawara-taki.jpg',    // 河原の小滝（撮影）
      'assets/bg-06-hakkaisan.jpg',      // 八海山と田園（撮影・縦）
      'assets/bg-07-yuzawa.jpg',         // 湯沢の街並みと山
      'assets/bg-08-nyudougumo.jpg',     // 入道雲と盆地（撮影・縦）
    ],
    interval: 14000,    // 1枚を映す時間（ms）
    fade: 4000,         // 入れ替えにかける時間（ms）
    zoomFrom: 1.08,     // 映り始めの拡大率（横に流すための余白をここで確保する）
    zoom: 1.30,         // 表示の終わりまでにここまで拡大する
    driftX: -3.0,       // 表示中に横へ流す量（要素幅に対する％）
    driftY: -2.0,       // 同じく縦へ流す量
    stillZoom: 1.18,    // スマホの1枚表示で、ゆっくり往復させる拡大率
    stillCycle: 32000,  // その往復1回にかける時間（ms）
    veil: 0,            // 見出し帯にかける和紙の濃さ。0 = 写真の色をそのまま出す
    veilPage: 0.88,     // 本文が詰まったページの地だけは和紙を敷く（可読性優先）
    scrim: 0.45,        // 写真を暗く締める膜の濃さ。色は薄まらず、明るい文字が読めるようになる
    scrimColor: '#120f0a',
  },

  // ----- お問い合わせフォーム送信先 -----
  // Formspree のフォームID（https://formspree.io で作成）に置き換えてください。
  // 例: 'https://formspree.io/f/xmyzabcd'
  // 未設定（'REPLACE_...' のまま）の場合は、メールソフト起動（mailto）にフォールバックします。
  formEndpoint: 'https://formspree.io/f/xgoqgned',
  formFallbackEmail: 'souma0615souma@gmail.com',

  // ----- HERO / MISSION (Home) -----
  hero: {
    kicker: '新潟県南魚沼市を支え続ける企業へ',
    title1: '地方の未来を、',
    title2: '彩る組織へ',
  },
  mission: {
    heading: [
      ['日本の', '礎', 'akane', 'として、'],
      ['地方の', '未来', 'ai', 'を彩る。'],
    ],
    body: '私たちは、新潟県南魚沼市に本社を置き、魚沼エリア（南魚沼市・湯沢町）／宮城エリア／東京エリアで実装する地方創生商社です。イベント、コミュニティ、アパレル、DX&AX、空き家再生。五つの事業で、地方創生を立体的に描きます。',
  },

  // ----- CONSULTING キャッチコピー (Home) -----
  consulting: {
    eyebrow: 'CONSULTING',
    scope: '組織 / 人事 / 地域 / 企業',
    heading: ['コンサルティングで、', '未来', 'を彩る。'],
    body: '人事・地域・組織・企業等のコンサルティングを主とした五つの事業を展開しています。',
  },

  // ----- 三つの柱 / BUSINESS (Home) -----
  business: [
    {
      tag: 'Re.Event', jp: 'イベント事業', en: 'Events / Co-creation',
      body: ['行政・地元企業・地元住人との参画で、', '地域課題を扱うアイデアソンやビジコンを開催。', '学生に「人生の分岐点」となる経験を提供します。'],
      accent: SITE_COLORS.akane, key: '人生の分岐点', site: '/re-event/',
    },
    {
      tag: 'Re.Lab', jp: 'コミュニティ事業', en: 'Community / Coaching',
      body: ['招待制・審査制のコミュニティで、', 'ビジネス知識、企業研究、社長1on1、コーチング等提供。', '卒業後、必ず何者かになっている。', 'そんな未来を確約します。'],
      accent: SITE_COLORS.ai, key: '何者かになる', site: '/re-lab/',
    },
    {
      tag: 'Regional.', jp: 'アパレル事業', en: 'Apparel / Heritage',
      body: ['地方の伝統産品を現代の需要へと再構築。', '日本を代表する誇れるブランドとして、', '伝統と未来を形にして残します。'],
      accent: SITE_COLORS.koke, key: '形として残す', site: '/regional/',
    },
    {
      tag: 'Re.Com', jp: 'DX&AX事業', en: 'DX & AX / Digital Shift',
      body: ['地方のアナログの価値を見出しながらも、', 'アナログにより生まれている地方課題を、', 'その価値を残しながら解決していきます。'],
      accent: '#8a6d3b', key: '価値を捉える', site: '/re-com/',
    },
    {
      tag: 'Re.Nova', jp: '空き家再生事業', en: 'Renovation / Machizukuri',
      body: ['使われなくなった家を、もう一度まちへ返す。', '空き家の利活用と再生からまちづくりを進め、', '地域の彩りを取りもどします。'],
      accent: SITE_COLORS.taisha, key: '彩りを取りもどす', site: '/re-nova/',
    },
  ],

  // ----- 歩み / TIMELINE (Home) -----
  timeline: [
    ['2024.12', '地方創生アイデアソン', 'Online', 'assets/event-2024-12.jpg'],
    ['2025.03', '地方創生ビジコン', '東京スクエアガーデン', 'assets/event-2025-03.jpg'],
    ['2025.09', '第1回ビジコン in 秋保', '宮城・蘭亭旅館', 'assets/event-2025-09-akiu.jpg'],
    ['2025.09', '地域創生×国際交流', 'Online', 'assets/event-2025-09-kokusai.jpg'],
    ['2025.12', '地方産品大忘年会', '東京スクエアガーデン', 'assets/event-2025-12.jpg'],
    ['2026.03', '第2回ビジコン in 蔵王', 'メルキュール宮城蔵王', 'assets/event-2026-03.jpg'],
    ['2026.08', 'Event Lab オンライン交流会', 'Online', 'assets/event-2026-08.jpg'],
    ['2026.09', '親子でDIY in 浦佐', 'URASA HOTEIYA', 'assets/event-2026-09-diy.jpg'],
    ['2026.09', '第2回 次につながる交流会', 'Online', 'assets/event-2026-09-meetup.jpg'],
    ['2026.10', '湯沢の旅 フィールドワーク', '新潟・湯沢町', 'assets/event-2026-10-yuzawa.jpg'],
    ['2026.11', '六日町松下村塾 プレリリース', 'ハイブリッド開催', 'assets/event-2026-11-shokasonjuku.jpg'],
    ['2026.12', '第2回 地方産品大忘年会', '東京スクエアガーデン', 'assets/event-2026-12.jpg'],
  ],

  // 歩みの二列目。当日の空気が伝わる一枚を並べる
  moments: [
    'assets/moments-01.jpg',
    'assets/moments-02.jpg',
    'assets/moments-03.jpg',
    'assets/moments-04.jpg',
    'assets/moments-05.jpg',
    'assets/moments-06.jpg',
    'assets/moments-07.jpg',
    'assets/moments-08.jpg',
    'assets/moments-09.jpg',
    'assets/moments-10.jpg',
    'assets/moments-11.jpg',
    'assets/moments-12.jpg',
    'assets/moments-13.jpg',
    'assets/moments-14.jpg',
    'assets/moments-15.jpg',
    'assets/moments-16.jpg',
    'assets/moments-17.jpg',
    'assets/moments-18.jpg',
    'assets/moments-19.jpg',
    'assets/moments-20.jpg',
  ],

  // ----- ABOUT -----
  about: {
    lead: 'Regional Lab はなぜ生まれたのか。何を目指しているのか。私たちの志と、それを担う4人をご紹介します。',
    purpose: {
      heading: '地域そのものではなく、地域に関わる個人の力量を引き上げる。',
      body: '地域に関わる一人ひとりの力量を引き上げ、力をつけた個人が地域に還ることで、結果として地域が動いていく。この順序を守ることが、当社の一貫した姿勢です。私たちは、地方創生を語る組織ではなく、地方創生を事業として成立させる組織です。',
    },
    background: {
      heading: '一観光客の懐疑から、創業へ。',
      paragraphs: [
        '都内出身者にとって、地方は非日常的な存在であり、それ故に、価値ある存在として強く心を揺さぶる魅力が宿っています。',
        'そのきっかけを与えてくれたのが、新潟県南魚沼市です。地方への観光を通じ、その地の衰退状況を様々な観点から実感した時、「この魅力ある地は今後も永続的に残り続けるのか」という懐疑を抱きました。',
        '日本を魅力ある国として存続させるため、世界に誇れる国であり続けさせるため、地方というミクロの視点から課題を解いていくべく、創業に至りました。',
      ],
    },
    pillars: [
      ['理念', '個の研鑽をもって、日本の礎であり続ける。'],
      ['使命', '地域の歩みに寄り添い、新たな希望を見出す。'],
      ['展望', '南魚沼を支える企業へ、地方の未来を彩る組織へ。'],
    ],
    members: [
      { role: '代表', jp: '木寺 蒼真', en: 'Kidera Soma', bio: ['南魚沼に出会い、地方創生に身を投じる。', '観光客から地域課題と向き合い、日本の未来や地方の魅力を', '残していくべく、Regional Lab を創業。'], img: 'assets/member-kidera.jpg' },
      { role: '副代表', jp: '中原 光輝', en: 'Nakahara Koki', bio: ['My Vision Lab 代表。', 'コミュニティ事業を統括し、ToC・ToB 両輪で', '会員の人生設計に伴走する。'], img: 'assets/member-nakahara.jpg' },
      { role: '事業統括責任者 / Re.Event', jp: '峯 奏音', en: 'Mine Kanato', bio: ['HopeCreater 代表、CRENECTION 代表。', 'Events / Event Lab / Consulting を統括し、', 'イベント事業の設計と運営を率いる。'], img: 'assets/member-mine.jpg', // この一枚だけ頭の上の余白が広いので、横長に切り取るときは少し下を見せる
        imgPos: 'center 24%' },
      { role: '事業統括責任者 / Regional.', jp: '渡邉 輝', en: 'Watanabe Akira', bio: ['Global Canvas Japan 代表。', 'アパレル事業を統括し、日本市場と海外市場（店舗・EC）へ', '伝統工芸品を届ける。'], img: 'assets/member-watanabe.jpg' },
    ],
  },

  // ----- COMPANY -----
  company: {
    lead: '会社情報と、行なっている五つの事業。新潟県南魚沼市に本社を置く地方創生商社としての設計図をお示しします。',
    info: {
      founded: '2024年10月09日',
      officers: '4名',
      offices: [
        ['本社', '〒949-7302  新潟県南魚沼市浦佐 2476'],
        ['活動エリア', '魚沼エリア（南魚沼市・湯沢町）／宮城エリア／東京エリア'],
      ],
    },
    services: [
      { tag: 'Re.Event', jp: 'イベント事業', body: '地方創生ビジコンやアイデアソン、地方産品交流会などの企画・運営。集客OS「Event Lab」の提供とコンサルティングを含め、地域への「入口」をつくります。', color: SITE_COLORS.akane },
      { tag: 'Re.Lab', jp: 'コミュニティ事業', body: 'ビジネス教育を軸とした会員コミュニティ。土台のグロース、定員60名のスタンダード、定員20名のプライム、六日町松下村塾、そしてToB向けプログラムで、実践できる人を育てます。', color: SITE_COLORS.ai },
      { tag: 'Regional.', jp: 'アパレル事業', body: '地方の伝統工芸品を現代の需要へ再構築。国内はEC・店舗、海外はEC先行からシンガポールへと販路を広げ、価値を形として残します。', color: SITE_COLORS.koke },
      { tag: 'Re.Com', jp: 'DX&AX事業', body: 'コミュニティではAI人材創出・AIリテラシー研修、企業研修ではAIコンサル・AIセミナーを提供します。', color: '#8a6d3b' },
      { tag: 'Re.Nova', jp: '空き家再生事業', body: '空き家の利活用と再生を起点としたまちづくり。使われなくなった家を地域の担い手とともに再生し、町並みと暮らしに地域の彩りを取りもどします。', color: SITE_COLORS.taisha },
    ],
  },

  // ----- BUSINESS OVERVIEW (事業概要ページ / 組織図) -----
  businessTree: {
    lead: '木の根のように広がる事業構造。五つの事業が独立しながら、人と資金の循環をなしています。それぞれの詳細は、各事業のサイトでご覧ください。',
    footer: '活動エリア：魚沼（南魚沼市・湯沢町）／宮城／東京。今後、ご縁のある各地方地域へ拡大',
    tagline: '地域・人・未来をつなぎ、それぞれに価値を見出す',
    units: [
      {
        tag: 'Re.Event', jp: 'イベント事業', color: SITE_COLORS.ai, slug: 're-event', site: '/re-event/',
        hideBody: true,
        // 背景に流す写真。本体サイトと同じ仕組みで、事業ごとに差し替える
        photos: ['assets/bg-08-nyudougumo.jpg', 'assets/bg-07-yuzawa.jpg'],
        blocks: [
          {
            type: 'choice', title: '二つの入口', coverGroups: ['Events', 'Event Lab'],
            lead: 'イベントそのものと、イベントを支える仕組み。Re.Event には二つの顔があります。',
            items: [
              {
                tag: 'Events', jp: '主催イベント', to: '参加したい・一緒に開きたい方へ',
                body: '地域に入り込み、その土地の人と県外の人が出会う場を、自分たちでつくって開きます。三本を柱に、年間を通して回していきます。',
                listTitle: '三本の柱',
                list: [
                  { name: '地方創生ビジネスコンテスト', body: '地域の課題を題材に、学生が事業案を立てて競う。宮城県の学生団体を巻き込んで運営しています。' },
                  { name: '地方産品交流会', body: '日本各地の特産品を持ち寄り、つくり手と都市の人が直に出会う場。毎年12月の大忘年会もこの一環です。' },
                  { name: '寺社仏閣ライトアップ', body: '伝統とライトアップに親和性のある ENJI と連携し、各地の寺社仏閣の境内を灯します。冬の四ヶ月が舞台です。' },
                ],
              },
              {
                tag: 'Event Lab', jp: '学生団体コミュニティ', to: '集客と運営に悩む主催者の方へ',
                meta: ['審査制', '定員 20団体', '月額 5,000円（税別）'],
                body: '審査を通った二十団体だけが入る、学生団体のためのコミュニティ。一回で終わらないイベント運営を、仕組みの側から支えます。',
                listTitle: '六つの特典',
                list: [
                  { name: '団体紹介' }, { name: '協力団体としての掲載' }, { name: 'イベント割引クーポン' },
                  { name: '学生とのマッチング' }, { name: '協賛企業とのマッチング' }, { name: 'eラーニング教材' },
                ],
              },
            ],
          },
          {
            type: 'series', title: '開催の記録',
            lead: '柱となる二つのイベントが、回を重ねてどう育ってきたか。当日の様子をご覧ください。',
            items: [
              {
                name: '地方創生ビジネスコンテスト',
                note: '地域の課題を題材に、学生が事業案を立てて競う。その土地に入り込み、二泊三日で行います。',
                editions: [
                  {
                    no: '第1回', when: '2025.09', place: '宮城県・秋保 蘭亭旅館',
                    photos: [
                      'assets/bizcon-2025-09-01.jpg',
                      'assets/bizcon-2025-09-02.jpg',
                      'assets/bizcon-2025-09-03.jpg',
                      'assets/bizcon-2025-09-04.jpg',
                      'assets/bizcon-2025-09-05.jpg',
                      'assets/bizcon-2025-09-06.jpg',
                      'assets/bizcon-2025-09-07.jpg',
                      'assets/bizcon-2025-09-08.jpg',
                      'assets/bizcon-2025-09-09.jpg',
                      'assets/bizcon-2025-09-10.jpg',
                      'assets/bizcon-2025-09-11.jpg',
                      'assets/bizcon-2025-09-12.jpg',
                      'assets/bizcon-2025-09-13.jpg',
                      'assets/bizcon-2025-09-14.jpg',
                      'assets/bizcon-2025-09-15.jpg',
                    ],
                  },
                  {
                    no: '第2回', when: '2026.03', place: 'メルキュール宮城蔵王',
                    photos: [
                      'assets/bizcon-2026-03-01.jpg',
                      'assets/bizcon-2026-03-02.jpg',
                      'assets/bizcon-2026-03-03.jpg',
                      'assets/bizcon-2026-03-04.jpg',
                      'assets/bizcon-2026-03-05.jpg',
                      'assets/bizcon-2026-03-06.jpg',
                      'assets/bizcon-2026-03-07.jpg',
                      'assets/bizcon-2026-03-08.jpg',
                      'assets/bizcon-2026-03-09.jpg',
                      'assets/bizcon-2026-03-10.jpg',
                      'assets/bizcon-2026-03-11.jpg',
                      'assets/bizcon-2026-03-12.jpg',
                      'assets/bizcon-2026-03-13.jpg',
                      'assets/bizcon-2026-03-14.jpg',
                      'assets/bizcon-2026-03-15.jpg',
                      'assets/bizcon-2026-03-16.jpg',
                      'assets/bizcon-2026-03-17.jpg',
                      'assets/bizcon-2026-03-18.jpg',
                    ],
                  },
                ],
              },
              {
                name: '地方産品交流会',
                note: '日本各地の特産品を持ち寄り、つくり手と都市の人が直に出会う場。年の終わりの大忘年会が、その本番です。',
                editions: [
                  {
                    no: '第1回', when: '2025.12', place: '東京スクエアガーデン',
                    photos: [
                      'assets/kouryukai-2025-12-01.jpg',
                      'assets/kouryukai-2025-12-02.jpg',
                      'assets/kouryukai-2025-12-03.jpg',
                      'assets/kouryukai-2025-12-04.jpg',
                      'assets/kouryukai-2025-12-05.jpg',
                      'assets/kouryukai-2025-12-06.jpg',
                      'assets/kouryukai-2025-12-07.jpg',
                      'assets/kouryukai-2025-12-08.jpg',
                      'assets/kouryukai-2025-12-09.jpg',
                      'assets/kouryukai-2025-12-10.jpg',
                      'assets/kouryukai-2025-12-11.jpg',
                      'assets/kouryukai-2025-12-12.jpg',
                      'assets/kouryukai-2025-12-13.jpg',
                      'assets/kouryukai-2025-12-14.jpg',
                    ],
                  },
                  {
                    no: '第2回', when: '2026.12', place: '東京スクエアガーデン',
                    body: '全国津々浦々から計25品のご協賛・ご提供を賜り、総勢100名程度の皆さまにご参加いただきました。',
                    photos: [
                      'assets/daikouryukai-2026-12-01.jpg',
                      'assets/daikouryukai-2026-12-02.jpg',
                      'assets/daikouryukai-2026-12-03.jpg',
                      'assets/daikouryukai-2026-12-04.jpg',
                      'assets/daikouryukai-2026-12-05.jpg',
                      'assets/daikouryukai-2026-12-06.jpg',
                      'assets/daikouryukai-2026-12-07.jpg',
                      'assets/daikouryukai-2026-12-08.jpg',
                      'assets/daikouryukai-2026-12-09.jpg',
                      'assets/daikouryukai-2026-12-10.jpg',
                      'assets/daikouryukai-2026-12-11.jpg',
                      'assets/daikouryukai-2026-12-12.jpg',
                      'assets/daikouryukai-2026-12-13.jpg',
                      'assets/daikouryukai-2026-12-14.jpg',
                      'assets/daikouryukai-2026-12-15.jpg',
                      'assets/daikouryukai-2026-12-16.jpg',
                      'assets/daikouryukai-2026-12-17.jpg',
                      'assets/daikouryukai-2026-12-18.jpg',
                      'assets/daikouryukai-2026-12-19.jpg',
                      'assets/daikouryukai-2026-12-20.jpg',
                      'assets/daikouryukai-2026-12-21.jpg',
                      'assets/daikouryukai-2026-12-22.jpg',
                      'assets/daikouryukai-2026-12-23.jpg',
                      'assets/daikouryukai-2026-12-24.jpg',
                      'assets/daikouryukai-2026-12-25.jpg',
                      'assets/daikouryukai-2026-12-26.jpg',
                      'assets/daikouryukai-2026-12-27.jpg',
                      'assets/daikouryukai-2026-12-28.jpg',
                      'assets/daikouryukai-2026-12-29.jpg',
                    ],
                  },
                ],
              },
            ],
          },
          { type: 'gallery', title: 'これまでのイベント', tone: 'deep', lead: '2024年12月から、オンラインと現地で重ねてきた開催の記録です。' },
        ],
        // 事業の主旨と活動目的（木寺の原文をそのまま）
        mission: {
          lead: 'イベント人生の分岐点に。',
          body: [
            '我々は、イベントを通して、皆さんに衝撃や気づき、学び、出会い、感動をお届けします。',
            'そして、地方とのハードルをイベントを通し和らげます。',
            '地方と都市部の架け橋をイベントを通して皆さんに提供いたします。',
          ],
        },
        groups: [
          { name: 'Event Lab', items: ['イベント集客 OS', 'イベント開催支援サービス', '質の高い学生コミュニティ', 'eラーニング教材支援'] },
          { name: 'Events', items: ['地方創生ビジネスコンテスト', '地方産品交流会', '寺社仏閣ライトアップ', '地方創生アイデアソン', '南魚沼諸イベント'] },
          { name: 'Consulting', items: ['イベント企画＆開発壁打ち', 'マネタイズ構築支援', 'イベントの運営サポート', '組織コンサルティング', '人事コンサルティング', '地域コンサルティング', '企業コンサルティング'] },
        ],
      },
      {
        tag: 'Re.Lab', jp: 'コミュニティ事業', color: SITE_COLORS.koke, slug: 're-lab', site: '/re-lab/',
        hideBody: true,
        photos: ['assets/bg-04-ropeway.jpg', 'assets/bg-06-hakkaisan.jpg'],
        blocks: [
          {
            type: 'pyramid', title: '三つのクラス', coverGroups: ['グロース', 'スタンダード', 'プライム', 'Growth', 'Standard', 'Prime'],
            lead: 'グロースが土台にあり、その上にスタンダード、いちばん上にプライム。上にいくほど定員が絞られ、代表との距離が近くなります。',
            // 下から積み上げる。width は図の中での幅の割合
            items: [
              {
                name: 'PRIME', jp: 'プライム', width: 46,
                cap: '定員 20名', price: '月額 15,000円', tax: '税別',
                body: 'スタンダードの全特典に加えて、代表 木寺との1on1と、社長のお繋ぎ申請。',
                perks: ['スタンダードの全特典', '代表 木寺の 1on1', '社長のお繋ぎ申請'],
              },
              {
                name: 'STANDARD', jp: 'スタンダード', width: 73,
                cap: '定員 60名', price: '月額 10,000円', tax: '税別',
                body: '役員による授業と、組織・人事コンサルの1on1。インプットの層です。',
                perks: ['中原・渡邉・峯による教養とマナーの授業', '組織・人事コンサルの 1on1', 'Event Lab の参加権利'],
              },
              {
                name: 'GROWTH', jp: 'グロース', width: 100,
                cap: '定員なし', price: '月額 4,980円', tax: '税込',
                body: 'eラーニングと、全イベントの参加費割引。まずはここから始められます。',
                perks: ['eラーニング教材', '全イベントの参加費割引クーポン'],
              },
            ],
            note: 'スタンダード・プライムの方が eラーニング等をお使いになる場合は、グロースの料金を別途申し受けます。代表の時間が有限であるため、上の層ほど定員を絞っています。',
          },
        ],
        // 事業の主旨と活動目的（木寺の原文をそのまま）
        mission: {
          lead: 'キャリア設計の伴走と自己分析の支援を実施。',
          body: [
            'ワンランク以上、上への知識や情報、経験等の提供を確約いたします。',
            '社会を知りたければ、ビジネスを学び、ビジネスを学びたければ、社会を学ぶ。',
            '我々はどちらも提供いたします。',
          ],
        },
        groups: [
          { branch: 'To C', name: 'グロース', items: ['eラーニング教材', '全イベントの参加費割引クーポン', '経験と情報の蓄積', '自己内省サポート'] },
          { branch: 'To C', name: 'スタンダード', items: ['中原・渡邉・峯による教養とマナーの授業', '組織・人事コンサルの 1on1', '前提必須知識', '時事会議', '企業研究会議', 'Event Lab の参加権利'] },
          { branch: 'To C', name: 'プライム', items: ['スタンダードの全特典', '代表 木寺の 1on1', '社長のお繋ぎ申請', '起業伴走支援', '就職伴走支援', '卒業後の進路伴走支援'] },
          { branch: 'To C', name: '六日町松下村塾', items: ['ビジネスの教養とスキル', 'AIの教養とスキル', 'アプリ開発の教養とスキル', '地方創生の教養とスキル', '人生設計の教養とスキル'] },
          { branch: 'To B', name: 'プレミアム', items: ['法人向けプログラム', '法人向けコミュニティ'] },
        ],
      },
      {
        tag: 'Regional.', jp: 'アパレル事業', color: SITE_COLORS.akane, slug: 'regional', site: '/regional/',
        hideBody: true,
        // 背景に流す写真。本体サイトと同じ仕組みで、事業ごとに差し替える
        photos: ['assets/bg-01-taki-fuchi.jpg', 'assets/bg-05-kawara-taki.jpg'],
        // 和の文様を薄く重ねるページ。伝統工芸の上品さを、文字を読む前に目で伝えるため
        pattern: 'asanoha',
        blocks: [
          {
            type: 'craft', title: '塩沢織という素材', coverGroups: [],
            lead: '南魚沼・塩沢に、千二百年あまり受け継がれてきた織物があります。雪国の高い湿度が、乾燥に弱い麻の糸を扱うのに適していた。だから、この土地で織られてきました。',
            // 映像と写真の置き場所。素材が届いたら video / poster に入れる
            media: {
              video: null,
              poster: null,
              caption: '越後上布の仕事。苧を績み、絣を括り、地機で織り、雪にさらす。',
              pending: null,
              // 産地の写真。横に流して、まとめて見てもらう
              photos: [
                'assets/craft-shiozawa-01.jpg',
                'assets/craft-shiozawa-02.jpg',
                'assets/craft-shiozawa-03.jpg',
                'assets/craft-shiozawa-04.jpg',
              ],
            },
            items: [
              { name: '越後上布', note: 'ユネスコ無形文化遺産／国の重要無形文化財', body: '魚沼でつくられてきた上質な麻織物。雪にさらして白く仕上げる「雪さらし」を経て、一反に気の遠くなる手間がかかります。年に数十反しか織られない、本物志向の極みです。' },
              { name: '本塩沢', note: '国指定伝統的工芸品', body: '越後上布の技術を母体に、十七世紀半ばから育ってきた絹織物。しゃりとした肌ざわりと、細かな絣の柄が身上です。' },
              { name: '塩沢紬', note: '国指定伝統的工芸品', body: '普段に着られる紬。供給に余地があり、日常着として形にしやすい織物です。わたしたちは、まずここから商品をつくります。' },
            ],
            note: '越後上布と本塩沢は、国指定伝統的工芸品の第一号に名を連ねています。それほどの格を持ちながら、全国に知られているとは言いがたい。その隔たりを埋めるのが、この事業です。',
          },
          {
            type: 'roadmap', title: 'これからの段取り', lead: 'まず売る場所をつくり、そのうえで自分たちのブランドを出します。',
            items: [
              { when: '2027', name: '伝統工芸品の販路開拓支援', body: '各地の伝統工芸品に販路をつくる仕事を、国内と国外で進めます。まずは、職人と産地のものが売れる道を開くところから。' },
              { when: '2028', name: '自社ブランドを確立', body: '開いた販路の上に、自分たちのブランドを確立します。国内・国外のどちらでも販売していきます。' },
            ],
          },
        ],
        // 事業の主旨と活動目的（木寺の原文をそのまま）
        mission: {
          lead: 'まだあまり認知されていない伝統工芸を世へ。',
          body: [
            '私たちは、職人にスポットライトを当て、その伝統工芸がどんな工程で、どんな思いで、どんな匠の技で、どんなストーリーで作られているのかを可視化させ、祭事ごと等では終わらせない伝統工芸にします。',
            '日常に溶け込む和の上品さを皆さんに提供いたします。',
          ],
        },
        groups: [
          { name: '日本市場', items: ['地方の伝統工芸品の加工商品販売', '各地の伝統工芸品の仲介販売', '新規ブランド商品開発＆販売', '店舗／EC'] },
          { name: '海外市場', items: ['日本の伝統工芸品の加工商品販売', '日本の伝統工芸品の仲介販売', '販路地の伝統文化との融合商品開発', 'EC先行 → ポップアップ → 卸', 'シンガポール展開'] },
        ],
      },
      {
        tag: 'Re.Com', jp: 'DX&AX事業', color: '#8a6d3b', slug: 're-com', site: '/re-com/',
        hideBody: true,
        // 背景に流す写真。本体サイトと同じ仕組みで、事業ごとに差し替える
        photos: ['assets/bg-02-dam-lake.jpg', 'assets/bg-03-emerald-fuchi.jpg'],
        blocks: [
          {
            type: 'choice', title: '二つの入口', coverGroups: [],
            lead: '企業の中に AI を入れる仕事と、ひとりひとりの AI リテラシーを上げる仕事。',
            items: [
              { tag: 'To B', jp: '企業向け AI 研修', to: 'AI を使いたい地方企業の方へ', body: '株式会社 LITERAS AI との協業です。わたしたちが研修先の企業をお繋ぎし、研修そのものは AI を本業とする LITERAS AI が実施します。都市部のプロフェッショナルを、地方企業の現場に直接つなぐかたちです。' },
              { tag: 'To C', jp: '個人向け AI セミナー', to: 'これから AI に触れる方へ', body: 'AI リテラシーを高めるセミナーを開きます。六日町松下村塾で学んだ人たちが、やがて研修を担う側にまわる。そこまでを含めた仕組みをつくっています。' },
            ],
          },
          {
            type: 'works', title: '取引実績',
            lead: '地方の企業に、都市部のプロフェッショナルをお繋ぎしています。',
            items: [
              {
                when: '2026.12',
                // 研修の中身は伏せ、どの二社を繋いだかだけを載せる。
                // 両端が当事者、真ん中に立つのが当社
                from: { role: '研修を提供', name: '株式会社 LITERAS AI' },
                via: 'Regional Lab',
                viaRole: 'お繋ぎ',
                to: { role: '研修を導入', name: '株式会社 島田組' },
              },
            ],
          },
        ],
        // 事業の主旨と活動目的（木寺の原文をそのまま）
        mission: {
          lead: '都市部と地方のデジタルデバイドを是正します。',
          body: [
            '我々は都市部のプロフェッショナルなAX&DX企業と地方の企業とのマッチング支援を行い、都市部と地方の情報格差の是正を行い、日本社会全体で世界に追いつける土壌形成を行います。',
          ],
        },
        groups: [
          { name: '企業研修', items: ['株式会社 LITERAS AI との協業', '研修先企業のご紹介', 'AIコンサル', '六日町松下村塾の卒業生による研修体制'] },
          { name: 'コミュニティ', items: ['AI人材創出', 'AIリテラシー研修', 'AIセミナー', 'eラーニング教材支援'] },
        ],
      },
      {
        tag: 'Re.Nova', jp: '空き家再生事業', color: SITE_COLORS.taisha, slug: 're-nova', site: '/re-nova/',
        hideBody: true,
        photos: ['assets/bg-06-hakkaisan.jpg', 'assets/bg-07-yuzawa.jpg'],
        blocks: [
          {
            type: 'map', title: '空き家の拠点', lead: '空き家を引き受け、三つの拠点として再生しています。',
            // 略図に添える地名。位置は図（1000×1000）の中の割合
            labels: [
              { text: '南魚沼', x: 0.330, y: 0.592, anchor: 'end', lx: 0.398, ly: 0.568 },
              { text: '蔵王', x: 0.700, y: 0.428, lx: 0.632, ly: 0.430 },
            ],
            points: [
              { name: 'HOTEIYA', pref: '新潟県南魚沼市浦佐', state: '稼働中', mx: 0.4263, my: 0.5599, body: '空き家を改修してシェアオフィス化し、事務所を登記しました。一つの施設で「住・仕事・食」を体現し、イベントを通じて、浦佐のまちづくり拠点、地域の溜まり場にしていきます。' },
              { name: '六日町松下村塾', pref: '新潟県南魚沼市六日町', state: '改修中', mx: 0.4201, my: 0.5737, body: '駅前の空き家テナントを改修しています。2027年4月に開塾。地方と都市部の情報格差を是正し、コミュニティとイベントで、行政・企業・個人が集まる六日町のまちづくり拠点へ。' },
              { name: '蔵王ペンション', pref: '宮城県刈田郡蔵王町', state: '準備中', mx: 0.6167, my: 0.4301, body: '別荘エリアの空き家ペンションを再生します。空き家の再生・利活用に取り組む学生団体と協業し、別荘地そのものの再生と、別荘オーナーに向けたビジネスの構築拠点にしていきます。' },
            ],
            note: '空き家の利活用・再生は、2029年から事業承継とあわせて本格展開します。',
          },
          {
            type: 'places', title: '拠点の様子',
            lead: '引き受けた空き家が、いまどうなっているか。現地の様子をご覧ください。',
            items: [
              {
                name: 'URASA HOTEIYA', where: '新潟県南魚沼市浦佐', state: '稼働中',
                note: '空き家を改修したシェアオフィス。住・仕事・食を一つの施設で体現し、浦佐のまちづくり拠点にしていきます。',
                photos: [
                  'assets/hoteiya-01.jpg',
                  'assets/hoteiya-02.jpg',
                  'assets/hoteiya-03.jpg',
                  'assets/hoteiya-04.jpg',
                  'assets/hoteiya-05.jpg',
                  'assets/hoteiya-06.jpg',
                ],
              },
              {
                name: '六日町松下村塾', where: '新潟県南魚沼市六日町', state: '改修中',
                note: '六日町駅前の空き家テナント。2027年4月に開塾し、行政・企業・個人が集まる六日町のまちづくり拠点へ。',
                photos: [
                  'assets/shokasonjuku-01.jpg',
                  'assets/shokasonjuku-02.jpg',
                  'assets/shokasonjuku-03.jpg',
                  'assets/shokasonjuku-04.jpg',
                  'assets/shokasonjuku-05.jpg',
                  'assets/shokasonjuku-06.jpg',
                  'assets/shokasonjuku-07.jpg',
                ],
              },
              {
                name: '蔵王ペンション', where: '宮城県刈田郡蔵王町', state: '準備中',
                note: '別荘エリアの空き家ペンション。別荘地そのものの再生と、別荘オーナーに向けたビジネスの構築拠点にしていきます。',
                photos: [
                  'assets/zao-pension-01.jpg',
                  'assets/zao-pension-02.jpg',
                  'assets/zao-pension-03.jpg',
                  'assets/zao-pension-04.jpg',
                  'assets/zao-pension-05.jpg',
                  'assets/zao-pension-06.jpg',
                  'assets/zao-pension-07.jpg',
                  'assets/zao-pension-08.jpg',
                  'assets/zao-pension-09.jpg',
                  'assets/zao-pension-10.jpg',
                  'assets/zao-pension-11.jpg',
                ],
              },
            ],
          },
        ],
        // 事業の主旨と活動目的（木寺の原文をそのまま）
        mission: {
          lead: '我々は地方のまちづくりを空き家の再生を通して行います。',
          body: [
            'まちの彩りを空き家の再生とともに行い、人と建物とまちを一体化させ、地域の彩りを取り戻します。',
          ],
        },
        groups: [
          { name: '利活用', items: ['空き家の調査と活用提案', '所有者と担い手のマッチング', '利活用プランの設計'] },
          { name: '再生', items: ['改修・リノベーション', '地域の担い手との共同施工', '再生後の運営支援'] },
          { name: 'まちづくり', items: ['町並みの再生', '地域住民との合意形成', '人が集まる場づくり'] },
        ],
      },
    ],
  },

  // ----- NEWS -----
  news: {
    lead: 'プロダクト、イベント、メディア掲載。Regional Lab からの最新のお知らせです。',
    articles: [
      {
        no: '01', date: '2026.12.20', cat: 'イベント', catColor: SITE_COLORS.ai,
        title: '第2回 地方産品大忘年会を、東京スクエアガーデンにて開催いたしました。',
        lead: '全国津々浦々から届いた25品を囲み、総勢100名が年の終わりに集いました。',
        body: [
          '2026年12月20日（日）、東京スクエアガーデン7階にて、第2回 地方産品大忘年会を開催いたしました。',
          '昨年の第1回がご好評につき、今年も続けての開催となりました。',
          '全国津々浦々の産地から、計25品のご協賛・ご提供を賜りました。その土地でしか出会えない味が一堂に並び、同じ食卓を囲むところから会話が始まっていきます。',
          '当日は総勢100名程度の皆さまにご参加いただきました。地方に関わりたい学生と、地域で働く社会人が、立場を越えて交わる一夜となりました。',
          '16時からの大交流会では特産品を囲んで。18時からの縁会では一対一で。大人数では聞けない話を、じっくりと交わす時間を設けました。',
          'ご協賛・ご提供を賜りました皆さま、会場をご提供いただいた株式会社顧問名鑑様、そしてご参加いただいたすべての皆さまに、心より御礼申し上げます。',
          '来年も、年の終わりに全国の味と人が集まる場をつくってまいります。',
        ],
        img: 'assets/news-bounenkai-2026-12.jpg',
      },
      {
        no: '02', date: '2026.10.27', cat: 'イベント', catColor: SITE_COLORS.ai,
        title: '2027年4月、六日町松下村塾を南魚沼市六日町駅前にて開塾。',
        lead: '「君は何を成すためにこの世に生を受けたのか。」この地から、日本の礎を築く人材を。',
        body: [
          'この度、新潟県南魚沼市の中心地である六日町にて、松下村塾を立ち上げます。',
          '幕末のあの時代に、山口県の小さな村の小さな塾から日本の未来を変えた偉人を次々と輩出した「松下村塾」。',
          '吉田松陰が先生となり、「君は何を成すためにこの世に生を受けたのか」という志を生徒一人一人に問わせ、各々の未来への可能性とその術を与えた塾でありました。',
          '科学技術の進歩が目まぐるしく、情報化社会となった現代において、超少子高齢化を根幹に、様々な顕在的課題を有する日本にて、常に複雑に物事が絡み合い、先行きの暗い状況な今、「君は何を成すためにこの世に生を受けたのか。」を問いたいものであります。',
          'AIという次世代の武器をものにし、一人一人が自立できる現代の環境において、殻に籠るのか、殻を破るのか。',
          '2027年4月からオフラインで始まるこの六日町松下村塾にあたって、実装する4ヶ月のプログラムを、プレイベントで、定員10名程度に向け、今回11月からプレリリースします。',
          '既に、定員の半数以上が参加確定しており、残り数名しか枠がないですが、ご興味ある方は、DMもしくは、コメントにてお待ちしております。',
          '旧来の松下村塾は、利用者に利用料を求めていなかったため、基本的には六日町松下村塾もプログラム参加者や利用者には、常に参加費をかけずに、学びたい人、何者かになりたい人、社会を変えたい人向けに常に開かれた塾として開校します。',
          'この地から日本の礎を築く人材を輩出すべく、我々も尽力して参ります。',
        ],
        img: 'assets/news-shokasonjuku.jpg',
        imgPos: '50% 42%',
        imgPosWide: '50% 31%',
      },
      {
        no: '03', date: '2026.10.13', cat: 'プロダクト', catColor: SITE_COLORS.koke,
        title: 'Re.Event 公式LINE 開設のお知らせ',
        lead: 'イベントを探す。人とつながる。相談する。その入口を、ひとつにまとめました。',
        body: 'Event Lab だけでなく、Re.Event 全体の情報とサービスを LINE から見られるようになりました。Events では月間カレンダーで、Re.Event 主催のイベントも他団体のイベントもまとめて確認でき、気になるものからそのまま申し込みへ進めます。Event Lab は人とつながり活動を広げる場、Consulting は企画や活動についてご相談いただく場です。共催申請・協賛申請や過去イベントの実績も、画面下のメニューからすぐにたどり着けます。',
        cover: { label: 'Re.Event', bg: SITE_COLORS.koke },
        url: 'https://line.me/R/ti/p/@129fzdbv',
        urlLabel: 'Re.Event公式LINEを見る',
      },
      {
        no: '04', date: '2026.05.10', cat: 'プロダクト', catColor: SITE_COLORS.ai,
        title: 'Re.Lab バージョン 2.0 リリースのお知らせ',
        lead: 'コミュニティの根幹を見直し、より個に寄り添うコーチング体験へ。新たな招待制システムと選抜プロセスを実装しました。',
        body: '個別最適化された伴走、企業研究会議のオンライン化、コーチングログのアーカイブ機能など、卒業後の進路実現をより強力にサポートします。',
        img: 'assets/news-relab-v2.jpg',
      },
      {
        no: '05', date: '2026.05.10', cat: 'プロダクト', catColor: SITE_COLORS.akane,
        title: 'Re.Event「Event Lab」リリースのお知らせ',
        lead: 'イベント主催者の集客課題を解決する、質と集客力を両立した次世代プラットフォームが誕生。',
        body: 'Event Lab は、イベント開催における集客のお悩みを解決する集客プラットフォームです。質の高いイベント情報の閲覧、質の高い学生との接点、(株)遊然様提供のマーケティング商材の学習機会、そして集客を確約するサービスまで。イベントに特化した魅力ある場をご用意しました。',
        img: 'assets/news-event-lab.jpg',
      },
      {
        no: '06', date: '2026.04.20', cat: 'イベント', catColor: SITE_COLORS.koke,
        title: '第3回 地方創生ビジネスコンテスト 9月開催のお知らせ',
        lead: '地域密着型の本質的な地方創生ビジコン、第3回の開催地・日程が決定しました。',
        body: '第3回となる今回も、対象地域に深く根を下ろし、2泊3日の没入型プログラムとして実施します。詳細は順次お知らせいたします。',
        img: 'assets/news-bizcon3.jpg',
      },
      {
        no: '07', date: '2026.04.15', cat: 'イベント', catColor: SITE_COLORS.akane,
        title: '第2回 地方産品大忘年会、今年も年末に開催決定',
        lead: '日本各地の特産品を持ち寄り、垣根を超えた交流の場を、今年も東京にて。',
        body: '昨年好評をいただいた地方産品大忘年会、第2回も2026年末に開催いたします。学生、社会人、社長と、立場の異なる方々が地方の魅力を味わいながら交わる、特別な一夜を演出します。',
        img: 'assets/news-bonenkai2.jpg',
      },
    ],
  },

  // ----- PARTNERS -----
  partners: {
    lead: '共に地方の未来を彩る、私たちの大切なパートナー様をご紹介します。',
    list: [
      {
        no: '01', name: 'H.O.I.Consulting 株式会社', en: 'H.O.I.Consulting, Inc.',
        relation: 'イベント支援・Re.Lab連携',
        url: 'https://eichi-oi.co.jp/company/',
        body: '2025年3月に開催しました地方創生ビジネスコンテストや2025年12月に開催しました地方産品大忘年会の両イベントにて、東京スクエアガーデン7Fの事務所を貸してくださり、同時に、両イベントの後援企業様として様々なご支援をご提供してくださった企業様であり、今後も、定例化していく地方産品大忘年会のイベントや多方面において、パートナー企業様として連携。',
        tags: ['イベント支援', 'コーチング提供', 'Re.Lab連携'],
        color: SITE_COLORS.ai,
      },
      {
        no: '02', name: '株式会社 遊然', en: 'Yuzen, Inc.',
        relation: 'マーケティング教材支援・イベント共催',
        url: 'https://yuu-zen.co.jp/',
        body: '2025年9月に開催しました第1回地方創生ビジネスコンテスト in 秋保や2026年3月に開催しました第2回地方創生ビジネスコンテスト in 蔵王の両イベントにて、イベントの共催を行い、他にも Re.Event の Event Lab にて、マーケティング教材の資料提供をしてくださるなど、多岐に渡り連携を行っており、今後も、定例化していくビジネスコンテストや多方面において、パートナー企業様として連携。',
        tags: ['マーケティング', 'イベント共催', 'Event Lab連携'],
        color: SITE_COLORS.akane,
      },
      {
        no: '03', name: '株式会社 LITERAS AI', en: 'LITERAS AI, Inc.',
        relation: '地方のDX&AX事業で協業提携',
        url: 'https://literas-ai.jp/',
        body: '地方のDX&AX事業で協業提携。',
        tags: ['DX', 'AX', '協業提携'],
        color: '#8a6d3b',
      },
      {
        no: '04', name: '株式会社 島田組', en: 'Shimadagumi, Inc.',
        relation: 'DX&AX・イベント・コミュニティ協業',
        url: 'https://simadagumi.co.jp/',
        body: '新潟県南魚沼市におけるDX&AX事業、イベント事業、コミュニティ事業において、協業の提携。',
        tags: ['DX&AX', 'イベント事業', 'コミュニティ事業'],
        color: '#5d6e86',
      },
    ],
  },
};

// 言語に応じて日本語版 / 英語版を返す（コンポーネントは window.siteData を読むだけでよい）
Object.defineProperty(window, 'siteData', {
  configurable: true,
  get: function () {
    return (window.saiLang === 'en' && window.siteDataEn) ? window.siteDataEn : window.siteDataJa;
  },
});
