// 自動生成ファイル — 編集しないでください。編集は variant-b-sai.jsx を直し、bash tools/build.sh を実行。
// Variant B: 「彩」Layered Washi
// Layered paper-like surfaces, vertical Japanese typography accents.
// Palette: 藍 indigo / 苔 moss / 茜 madder / 生成り off-white / 墨 ink

const saiPalette = {
  paper: '#f1ead8',
  paperDeep: '#e6dcc0',
  ink: '#1f1a14',
  ai: '#1f3552',
  // 藍
  aiDeep: '#13243a',
  koke: '#5a6b3d',
  // 苔
  akane: '#9a3324',
  // 茜
  muted: '#766a52'
};
const saiFont = {
  jpSerif: '"Zen Old Mincho", "Noto Serif JP", serif',
  jpAlt: '"Shippori Mincho", "Noto Serif JP", serif',
  enSerif: '"Cormorant Garamond", serif',
  mono: '"JetBrains Mono", ui-monospace, monospace'
};
function SaiNav() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '24px 56px',
      background: saiVeil(saiPalette.paper, 0.92),
      borderBottom: `1px solid ${saiPalette.ink}22`
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: () => window.saiNavigate && window.saiNavigate('home'),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: 32,
      overflow: 'hidden',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/logo-regionallab.png",
    alt: "Regional Lab",
    style: {
      width: '135%',
      height: '135%',
      objectFit: 'cover',
      display: 'block',
      marginLeft: '-17.5%',
      marginTop: '-17.5%'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      lineHeight: 1.05,
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 13,
      fontWeight: 500,
      letterSpacing: 2,
      color: saiPalette.ink
    }
  }, "Minamiuonuma"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 24,
      fontWeight: 600,
      letterSpacing: 1,
      color: saiPalette.ink
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: saiPalette.koke
    }
  }, "R"), "egional ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: saiPalette.koke
    }
  }, "L"), "ab"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 28,
      fontFamily: saiFont.jpSerif,
      fontSize: 14,
      color: saiPalette.ink,
      alignItems: 'center',
      letterSpacing: 2
    }
  }, [['ホーム', 'home'], ['私たちについて', 'about'], ['会社概要', 'company', 'Profile'], ['事業概要', 'business'], ['お知らせ', 'news'], ['お問い合わせ', 'contact'], ['パートナー', 'partners']].map(([jp, en, sub]) => /*#__PURE__*/React.createElement("div", {
    key: en,
    onClick: () => window.saiNavigate && window.saiNavigate(en),
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 2,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: 'nowrap'
    }
  }, window.t(jp)))), /*#__PURE__*/React.createElement("div", {
    onClick: () => window.saiSetLang(window.saiLang === 'en' ? 'ja' : 'en'),
    title: "Switch language",
    style: {
      padding: '8px 16px',
      border: `1px solid ${saiPalette.ink}`,
      fontFamily: saiFont.mono,
      fontSize: 11,
      letterSpacing: 2,
      cursor: 'pointer',
      display: 'flex',
      gap: 6,
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: window.saiLang === 'ja' ? 1 : 0.4,
      fontWeight: window.saiLang === 'ja' ? 700 : 400
    }
  }, "JP"), /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: 0.4
    }
  }, "/"), /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: window.saiLang === 'en' ? 1 : 0.4,
      fontWeight: window.saiLang === 'en' ? 700 : 400
    }
  }, "EN"))));
}
function SaiHero() {
  const heroRef = saiUseScrollFade();
  return /*#__PURE__*/React.createElement("div", {
    ref: heroRef,
    style: {
      position: 'relative',
      padding: '64px 56px 80px',
      background: `linear-gradient(180deg, ${saiVeil(saiPalette.paper)} 0%, ${saiVeil(saiPalette.paperDeep)} 100%)`,
      overflow: 'hidden',
      minHeight: 760
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sai-hero-piece",
    style: {
      position: 'absolute',
      left: 56,
      top: 64,
      width: 720,
      height: 600,
      background: saiBackdropOn() ? saiPalette.aiDeep : saiPalette.ai
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "sai-hero-piece",
    style: {
      '--sai-hero-step': '0.22s',
      position: 'absolute',
      left: 320,
      top: 180,
      width: 540,
      height: 680,
      overflow: 'hidden',
      background: '#d5d492'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/hero-logo-hq.png",
    alt: "Regional Lab",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  })), window.saiLang === 'en' ? /*#__PURE__*/React.createElement("div", {
    className: "sai-hero-piece",
    style: {
      '--sai-hero-step': '0.48s',
      position: 'absolute',
      right: 72,
      top: 96,
      width: 520,
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: saiFont.jpAlt,
      fontSize: 15,
      lineHeight: 2,
      color: saiOnPhoto(saiPalette.akane),
      textShadow: saiShadow(),
      letterSpacing: '0.18em',
      marginBottom: 20
    }
  }, window.t('新潟県南魚沼市を支え続ける企業へ')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: saiFont.enSerif,
      fontSize: 68,
      lineHeight: 1.15,
      color: saiOnPhoto(saiPalette.ink),
      textShadow: saiShadow(),
      letterSpacing: '0.01em',
      fontWeight: 500
    }
  }, window.t('地方の未来を、'), /*#__PURE__*/React.createElement("br", null), window.t('彩る組織へ'))) : /*#__PURE__*/React.createElement("div", {
    className: "sai-hero-piece",
    style: {
      '--sai-hero-step': '0.48s',
      position: 'absolute',
      right: 80,
      top: 80,
      display: 'flex',
      flexDirection: 'row-reverse',
      alignItems: 'flex-start',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement(Vertical, {
    style: {
      fontFamily: saiFont.jpAlt,
      fontSize: 18,
      lineHeight: 2.2,
      color: saiOnPhoto(saiPalette.akane),
      textShadow: saiShadow(),
      letterSpacing: '0.3em',
      whiteSpace: 'nowrap',
      marginTop: 24
    }
  }, "\u65B0\u6F5F\u770C\u5357\u9B5A\u6CBC\u5E02\u3092\u652F\u3048\u7D9A\u3051\u308B\u4F01\u696D\u3078"), /*#__PURE__*/React.createElement(Vertical, {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 84,
      lineHeight: 1.35,
      color: saiOnPhoto(saiPalette.ink),
      textShadow: saiShadow(),
      letterSpacing: '0.08em',
      fontWeight: 500,
      whiteSpace: 'nowrap'
    }
  }, "\u5730\u65B9\u306E\u672A\u6765\u3092\u3001"), /*#__PURE__*/React.createElement(Vertical, {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 84,
      lineHeight: 1.35,
      color: saiOnPhoto(saiPalette.ink),
      textShadow: saiShadow(),
      letterSpacing: '0.08em',
      fontWeight: 500,
      whiteSpace: 'nowrap',
      marginTop: 88
    }
  }, "\u5F69\u308B\u7D44\u7E54\u3078")), /*#__PURE__*/React.createElement("div", {
    className: "sai-hero-piece",
    style: {
      '--sai-hero-step': '0.74s',
      position: 'absolute',
      left: 56,
      bottom: 40,
      right: 56,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: saiPalette.paper,
      padding: '16px 24px',
      maxWidth: 380,
      border: `1px solid ${saiPalette.ink}22`
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 14,
      lineHeight: 1.9,
      color: saiPalette.ink,
      margin: 0
    }
  }, window.t('イベント、コミュニティ、アパレル、DX&AX、空き家再生。'), /*#__PURE__*/React.createElement("br", null), window.t('五つの事業で、地方創生を立体的に描く。'))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: () => window.saiNavigate && window.saiNavigate('business'),
    style: {
      padding: '14px 28px',
      background: saiPalette.akane,
      color: saiPalette.paper,
      fontFamily: saiFont.jpSerif,
      fontSize: 14,
      letterSpacing: 3,
      cursor: 'pointer'
    }
  }, window.t('事業を見る →')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(SaiSocialLinks, {
    color: saiOnPhoto(saiPalette.ink),
    glow: saiBackdropOn()
  }), /*#__PURE__*/React.createElement("div", {
    onClick: () => window.saiNavigate && window.saiNavigate('contact'),
    style: {
      padding: '14px 28px',
      background: saiBackdropOn() ? 'rgba(16, 13, 8, 0.55)' : 'transparent',
      border: `1px solid ${saiBackdropOn() ? 'rgba(250, 246, 236, 0.85)' : saiPalette.ink}`,
      color: saiOnPhoto(saiPalette.ink),
      textShadow: saiShadow(),
      fontFamily: saiFont.jpSerif,
      fontSize: 14,
      letterSpacing: 3,
      cursor: 'pointer',
      backdropFilter: saiBackdropOn() ? 'blur(2px)' : undefined
    }
  }, window.t('お問い合わせ'))))));
}
function SaiMission() {
  return /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal",
    style: {
      background: saiVeil(saiPalette.paperDeep),
      padding: '96px 56px',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(Vertical, {
    style: {
      position: 'absolute',
      right: 40,
      top: 40,
      fontFamily: saiFont.jpSerif,
      fontSize: 240,
      color: saiOnPhoto(saiPalette.ink),
      opacity: 0.04,
      letterSpacing: 0
    }
  }, "\u5F69"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '200px 1fr',
      gap: 64,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      writingMode: 'vertical-rl',
      fontFamily: saiFont.jpSerif,
      fontSize: 28,
      letterSpacing: 8,
      color: saiOnPhoto(saiPalette.ai),
      textShadow: saiShadow()
    }
  }, window.t('理念 / 使命 / 展望'))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: 24
    }
  }, [{
    label: 'PHILOSOPHY',
    jp: window.t('理念'),
    body: [window.t('個の研鑽をもって、'), window.t('日本の礎であり続ける。')],
    bg: saiPalette.paper,
    color: saiPalette.ink
  }, {
    label: 'MISSION',
    jp: window.t('使命'),
    body: [window.t('地域の歩みに寄り添い、'), window.t('新たな希望を見出す。')],
    bg: saiPalette.ai,
    color: saiPalette.paper
  }, {
    label: 'VISION',
    jp: window.t('展望'),
    body: [window.t('南魚沼を支える企業へ、'), window.t('地方の未来を彩る組織へ。')],
    bg: saiPalette.koke,
    color: saiPalette.paper
  }].map(c => /*#__PURE__*/React.createElement("div", {
    key: c.label,
    style: {
      background: c.bg,
      color: c.color,
      padding: '40px 28px',
      minHeight: 320,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      borderRadius: 4
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 16,
      letterSpacing: 6,
      opacity: 0.85
    }
  }, c.jp)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 22,
      lineHeight: 1.8,
      letterSpacing: '0.04em'
    }
  }, c.body[0], /*#__PURE__*/React.createElement("br", null), c.body[1])))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 15,
      lineHeight: 2.2,
      color: saiOnPhoto(saiPalette.ink),
      textShadow: saiShadow(),
      margin: '32px 0 0',
      maxWidth: 940
    }
  }, window.siteData.mission.body))));
}
function SaiBusiness() {
  const items = window.siteData.business;
  const onPhoto = saiBackdropOn();
  const ink = saiOnPhoto(saiPalette.ink);
  return /*#__PURE__*/React.createElement("div", {
    id: "business-section",
    className: "sai-reveal",
    style: {
      // 箱をなくした分、写真の上では地を暗く落として字を読ませる
      background: onPhoto ? 'linear-gradient(180deg, rgba(16,13,8,0.22) 0%, rgba(16,13,8,0.66) 18%, rgba(16,13,8,0.66) 88%, rgba(16,13,8,0.20) 100%)' : saiVeil(saiPalette.paper),
      padding: '120px 56px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 64,
      fontWeight: 400,
      margin: 0,
      color: ink,
      textShadow: saiShadow(),
      letterSpacing: '0.04em'
    }
  }, window.t('五つの'), /*#__PURE__*/React.createElement("span", {
    style: {
      color: saiOnPhoto(saiPalette.akane)
    }
  }, window.t('柱')))), /*#__PURE__*/React.createElement("div", {
    className: "sai-pillars"
  }, items.map((s, i) => /*#__PURE__*/React.createElement("a", {
    key: s.tag,
    href: s.site,
    className: "sai-pillar",
    style: {
      '--p-accent': saiOnPhoto(s.accent),
      color: 'inherit',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sai-pillar-rule"
  }), /*#__PURE__*/React.createElement("span", {
    className: "sai-pillar-cap"
  }), /*#__PURE__*/React.createElement("span", {
    className: "sai-pillar-num",
    style: {
      fontFamily: saiFont.mono,
      color: ink
    }
  }, '0' + (i + 1)), /*#__PURE__*/React.createElement("span", {
    className: "sai-pillar-tag",
    style: {
      fontFamily: saiFont.jpAlt,
      color: saiOnPhoto(s.accent)
    }
  }, s.tag), /*#__PURE__*/React.createElement("span", {
    className: "sai-pillar-jp",
    style: {
      fontFamily: saiFont.jpSerif,
      color: ink
    }
  }, s.jp), /*#__PURE__*/React.createElement("span", {
    className: "sai-pillar-body",
    style: {
      fontFamily: saiFont.jpSerif,
      color: ink
    }
  }, Array.isArray(s.body) ? s.body.join(window.saiLang === 'en' ? ' ' : '') : s.body), /*#__PURE__*/React.createElement("span", {
    className: "sai-pillar-key",
    style: {
      fontFamily: saiFont.jpSerif,
      color: saiOnPhoto(s.accent)
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sai-pillar-key-text"
  }, "\u300C", s.key, "\u300D"), /*#__PURE__*/React.createElement("span", {
    className: "sai-pillar-arrow",
    "aria-hidden": "true"
  }, "\u2192"))))), /*#__PURE__*/React.createElement("style", null, `
        .sai-pillars {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 0;
        }
        .sai-pillar {
          position: relative;
          display: flex;
          flex-direction: column;
          min-width: 0;
          padding: 30px 26px 26px;
          isolation: isolate;
        }
        /* 柱の縦罫。最初の一本だけ左にも引く */
        .sai-pillar-rule {
          position: absolute; left: 0; top: 0; bottom: 0; width: 1px;
          background: ${saiLine(onPhoto ? '#f1ead8' : saiPalette.ink, '2e')};
        }
        .sai-pillar:last-child::after {
          content: ''; position: absolute; right: 0; top: 0; bottom: 0; width: 1px;
          background: ${saiLine(onPhoto ? '#f1ead8' : saiPalette.ink, '2e')};
        }
        /* 事業の色の帯。普段は短く、近づくと柱の高さまで伸びる */
        .sai-pillar-cap {
          position: absolute; left: 0; top: 0; width: 2px; height: 56px;
          background: var(--p-accent);
          transform-origin: top;
          transition: height 620ms cubic-bezier(.16,.86,.3,1);
        }
        .sai-pillar:hover .sai-pillar-cap,
        .sai-pillar:focus-visible .sai-pillar-cap { height: 100%; }
        .sai-pillar-num { font-size: 10.5px; letter-spacing: 3px; opacity: 0.4; }
        .sai-pillar-tag {
          font-size: 25px; letter-spacing: 0.02em; white-space: nowrap;
          margin-top: 16px; line-height: 1.2;
          text-shadow: ${onPhoto ? '0 1px 16px rgba(0,0,0,0.55)' : 'none'};
        }
        .sai-pillar-jp { font-size: 12px; letter-spacing: 2.5px; opacity: 0.6; margin-top: 7px; }
        .sai-pillar-body {
          font-size: 12.5px; line-height: 2.05; margin-top: 18px; opacity: 0.9;
          flex: 1; text-shadow: ${onPhoto ? '0 1px 14px rgba(0,0,0,0.5)' : 'none'};
        }
        .sai-pillar-key {
          display: inline-flex; align-items: baseline; gap: 8px;
          font-size: 12.5px; letter-spacing: 1px; margin-top: 22px; white-space: nowrap;
        }
        .sai-pillar-key-text {
          position: relative; padding-bottom: 5px;
        }
        /* 合言葉の下線。近づくと左から引かれる */
        .sai-pillar-key-text::after {
          content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 1px;
          background: var(--p-accent);
          transform: scaleX(0); transform-origin: left;
          transition: transform 520ms cubic-bezier(.16,.86,.3,1);
        }
        .sai-pillar:hover .sai-pillar-key-text::after,
        .sai-pillar:focus-visible .sai-pillar-key-text::after { transform: scaleX(1); }
        .sai-pillar-arrow {
          display: inline-block; transition: transform 520ms cubic-bezier(.16,.86,.3,1);
        }
        .sai-pillar:hover .sai-pillar-arrow { transform: translateX(6px); }
        @media (prefers-reduced-motion: reduce) {
          .sai-pillar-cap, .sai-pillar-key-text::after, .sai-pillar-arrow { transition: none; }
        }
      `));
}
function SaiConsulting() {
  const c = window.siteData.consulting;
  return /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal",
    style: {
      background: saiBackdropOn() ? 'linear-gradient(100deg, rgba(16,13,8,0.62) 0%, rgba(16,13,8,0.46) 50%, rgba(16,13,8,0) 92%)' : saiPalette.paper,
      color: saiPalette.ink,
      padding: '96px 56px 56px',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(Vertical, {
    style: {
      position: 'absolute',
      right: 56,
      top: 24,
      fontFamily: saiFont.jpSerif,
      fontSize: 220,
      color: saiOnPhoto(saiPalette.ink),
      opacity: 0.05,
      letterSpacing: 0
    }
  }, "\u5C0E"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 20,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: saiFont.mono,
      fontSize: 11,
      letterSpacing: 3,
      color: saiOnPhoto(saiPalette.akane),
      textShadow: saiShadow(),
      whiteSpace: 'nowrap'
    }
  }, c.scope)), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 'clamp(38px, 4.2vw, 58px)',
      fontWeight: 400,
      margin: 0,
      color: saiOnPhoto(saiPalette.ink),
      textShadow: saiShadow(),
      letterSpacing: '0.06em',
      lineHeight: 1.4
    }
  }, c.heading[0], /*#__PURE__*/React.createElement("span", {
    style: {
      color: saiOnPhoto(saiPalette.akane)
    }
  }, c.heading[1]), c.heading[2]), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 15,
      lineHeight: 2.2,
      color: saiOnPhoto(saiPalette.muted),
      textShadow: saiShadow(),
      margin: '28px 0 0',
      maxWidth: 940
    }
  }, c.body)));
}
function SaiTimeline() {
  const events = window.siteData.timeline;
  return /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal",
    style: {
      background: saiVeil(saiPalette.aiDeep, 0.55),
      padding: '120px 0',
      color: saiPalette.paper,
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(Vertical, {
    style: {
      position: 'absolute',
      right: 56,
      top: 56,
      fontFamily: saiFont.jpSerif,
      fontSize: 160,
      opacity: 0.08,
      letterSpacing: 0
    }
  }, "\u6B69"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 56px',
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      marginBottom: 56,
      position: 'relative',
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 56,
      fontWeight: 400,
      margin: 0,
      letterSpacing: '0.04em'
    }
  }, window.t('歩みは続く'))), /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'hidden',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sai-marquee",
    style: {
      display: 'flex',
      width: 'max-content'
    }
  }, [...events, ...events].map(([date, name, loc, img, glyph], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flexShrink: 0,
      width: 260,
      height: 330,
      marginRight: 20,
      border: `1px solid ${saiPalette.paper}33`,
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative',
      overflow: 'hidden'
    }
  }, img && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("img", {
    src: img,
    alt: name,
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      zIndex: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      background: `linear-gradient(180deg, ${saiPalette.aiDeep}99 0%, ${saiPalette.aiDeep}33 40%, ${saiPalette.aiDeep}ee 100%)`
    }
  })), !img && glyph && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      right: -14,
      bottom: -44,
      zIndex: 0,
      fontFamily: saiFont.jpSerif,
      fontSize: 200,
      lineHeight: 1,
      color: saiPalette.paper,
      opacity: 0.1,
      letterSpacing: 0
    }
  }, glyph), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: saiFont.mono,
      fontSize: 10,
      letterSpacing: 2,
      opacity: 0.9,
      position: 'relative',
      zIndex: 2
    }
  }, date), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 17,
      lineHeight: 1.6,
      letterSpacing: '0.04em'
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: saiFont.mono,
      fontSize: 9,
      letterSpacing: 2,
      opacity: 0.8,
      marginTop: 8
    }
  }, loc)))))), /*#__PURE__*/React.createElement("style", null, `
        @keyframes saiMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .sai-marquee { animation: saiMarquee 95s linear infinite; }
        .sai-marquee:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .sai-marquee { animation: none; } }
      `));
}
function SaiCTA() {
  const tabs = [['私たちについて', 'About', ['目的と設立背景', 'メンバー紹介']], ['会社概要', 'Profile', ['事業紹介', '会社情報', '拠点'], 'company'], ['お知らせ', 'News', ['新着記事', 'プレスリリース', 'メディア掲載']], ['お問い合わせ', 'Contact', ['法人の方', '学生の方', '取材依頼']], ['パートナー', 'Partners', ['H.O.I.Consulting', '(株)遊然', 'LITERAS AI']]];
  return /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal",
    style: {
      background: saiVeil(saiPalette.paper),
      padding: '96px 56px 32px',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      maxWidth: 1200,
      margin: '0 auto 80px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 'clamp(36px, 4.6vw, 60px)',
      fontWeight: 400,
      margin: 0,
      color: saiOnPhoto(saiPalette.ink),
      textShadow: saiShadow(),
      letterSpacing: '0.06em',
      lineHeight: 1.3,
      whiteSpace: 'nowrap'
    }
  }, window.t('その地に、もう一度、'), /*#__PURE__*/React.createElement("span", {
    style: {
      color: saiOnPhoto(saiPalette.ai)
    }
  }, window.t('光を。')))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: 24,
      paddingTop: 48,
      borderTop: `1px solid ${saiLine(saiPalette.ink, '33')}`
    }
  }, tabs.map(([jp, en, sub, id]) => /*#__PURE__*/React.createElement("div", {
    key: en,
    onClick: () => window.saiNavigate && window.saiNavigate(id || en.toLowerCase()),
    style: {
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 15,
      color: saiOnPhoto(saiPalette.ink),
      textShadow: saiShadow(),
      letterSpacing: 2,
      fontWeight: 500
    }
  }, window.t(jp)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      marginTop: 14
    }
  }, sub.map(s => /*#__PURE__*/React.createElement("span", {
    key: s,
    style: {
      fontFamily: saiFont.jpSerif,
      fontSize: 12,
      color: saiOnPhoto(saiPalette.muted),
      textShadow: saiShadow(),
      letterSpacing: 1
    }
  }, window.t(s))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 64,
      paddingTop: 24,
      borderTop: `1px solid ${saiLine(saiPalette.ink, '22')}`,
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: saiFont.mono,
      fontSize: 10,
      letterSpacing: 2,
      color: saiOnPhoto(saiPalette.muted),
      textShadow: saiShadow()
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 REGIONAL LAB 2026"), /*#__PURE__*/React.createElement("span", null, window.t('魚沼エリア × 宮城エリア × 東京エリア')), /*#__PURE__*/React.createElement("span", null, window.t('個の研鑽をもって、日本の礎であり続ける。'))));
}
function SaiVariant() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: saiFont.jpSerif,
      color: saiOnPhoto(saiPalette.ink),
      background: saiBackdropOn() ? 'transparent' : saiPalette.paper
    }
  }, /*#__PURE__*/React.createElement(SaiNav, null), /*#__PURE__*/React.createElement(SaiHero, null), /*#__PURE__*/React.createElement(SaiMission, null), /*#__PURE__*/React.createElement(SaiConsulting, null), /*#__PURE__*/React.createElement(SaiBusiness, null), /*#__PURE__*/React.createElement(SaiTimeline, null), /*#__PURE__*/React.createElement(SaiCTA, null));
}
Object.assign(window, {
  SaiVariant,
  SaiNav,
  SaiCTA
});
