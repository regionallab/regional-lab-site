// 自動生成ファイル — 編集しないでください。編集は mobile-site.jsx を直し、bash tools/build.sh を実行。
// ==========================================================
// MOBILE SITE — Regional Lab 専用モバイルレイアウト
// ==========================================================

const mPalette = {
  paper: '#f1ead8',
  paperDeep: '#e6dcc0',
  ink: '#1f1a14',
  ai: '#1f3552',
  aiDeep: '#13243a',
  koke: '#5a6b3d',
  akane: '#9a3324',
  muted: '#766a52'
};
const mFont = {
  jpSerif: '"Zen Old Mincho", "Noto Serif JP", serif',
  jpAlt: '"Shippori Mincho", "Noto Serif JP", serif',
  enSerif: '"Cormorant Garamond", serif',
  mono: '"JetBrains Mono", ui-monospace, monospace'
};

// ----------------------------------------------------------
// Mobile Nav (hamburger drawer)
// ----------------------------------------------------------
// 読点で改行し、語の途中で折り返されないようにする（英語は読点が無いので1行のまま）
// 日本語は文節の切れ目で折り返すと、ぐっと読みやすくなる。
// 句読点と助詞を手がかりに文節へ分け、それぞれを inline-block にして、
// 一つの文節が行をまたいで割れないようにする。英文はそのまま一塊で返る。
const M_PARTICLE = 'をにはがもへとでやの';
const M_STOP = '、。！？';
// 文節の切れ目にしない文字（行頭に来てはいけないもの・助詞が続くもの）
const M_NOHEAD = '、。！？」』）)】］〕・…ーっゃゅょァィゥェォッャュョ';
function mIsKana(ch) {
  return ch >= '\u3041' && ch <= '\u309f';
}
function mPhrases(text) {
  const s = Array.isArray(text) ? text.join('') : String(text == null ? '' : text);
  const out = [];
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    cur += ch;
    const next = s[i + 1];
    if (!next) continue;
    // 句読点のうしろは必ず切れ目
    if (M_STOP.indexOf(ch) >= 0) {
      out.push(cur);
      cur = '';
      continue;
    }
    // 助詞のうしろ。前が漢字・カタカナ・閉じ括弧のときだけ（語の途中で切らないため）
    if (M_PARTICLE.indexOf(ch) >= 0 && i > 0 && !mIsKana(s[i - 1]) && M_PARTICLE.indexOf(next) < 0 && M_NOHEAD.indexOf(next) < 0 && cur.length >= 2) {
      out.push(cur);
      cur = '';
    }
  }
  if (cur) out.push(cur);
  return out;
}
// 本文を文節ごとの inline-block にして返す
function mFlow(text) {
  return mPhrases(text).map((w, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      display: 'inline-block'
    }
  }, w));
}
function mBreakAtComma(text) {
  const parts = String(text).split('、');
  return parts.map((part, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, part, i < parts.length - 1 ? '、' : '', i < parts.length - 1 ? /*#__PURE__*/React.createElement("br", null) : null));
}
function MobileNav() {
  const [open, setOpen] = React.useState(false);
  const navItems = [['ホーム', 'home'], ['私たちについて', 'about'], ['会社概要', 'company', 'Profile'], ['事業概要', 'business'], ['お知らせ', 'news'], ['パートナー', 'partners'], ['お問い合わせ', 'contact']];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    "data-sai-sticky": "true",
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 18px',
      ...saiVars(true),
      color: 'var(--sai-ink)',
      textShadow: 'none',
      background: saiVeil(mPalette.paper, 0.92),
      borderBottom: `1px solid ${saiLine(mPalette.ink, '22')}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: () => {
      window.saiNavigate && window.saiNavigate('home');
      setOpen(false);
    },
    style: {
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/logo-lockup.png",
    alt: "Minamiuonuma Regional Lab",
    style: {
      height: 38,
      width: 'auto',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(!open),
    "aria-label": "Menu",
    style: {
      background: 'none',
      border: 'none',
      padding: 8,
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      gap: 5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 2,
      background: mPalette.ink,
      display: 'block',
      transition: 'all 0.4s',
      transform: open ? 'translateY(7px) rotate(45deg)' : 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 2,
      background: mPalette.ink,
      display: 'block',
      opacity: open ? 0 : 1,
      transition: 'all 0.4s'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 2,
      background: mPalette.ink,
      display: 'block',
      transition: 'all 0.4s',
      transform: open ? 'translateY(-7px) rotate(-45deg)' : 'none'
    }
  }))), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      top: 73,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 99,
      ...saiVars(true),
      color: 'var(--sai-ink)',
      textShadow: 'none',
      background: mPalette.paper,
      padding: '40px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, navItems.map(([jp, en, sub]) => /*#__PURE__*/React.createElement("div", {
    key: en,
    onClick: () => {
      window.saiNavigate && window.saiNavigate(en);
      setOpen(false);
    },
    style: {
      padding: '18px 8px',
      borderBottom: `1px solid ${saiLine(mPalette.ink, '22')}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 18,
      color: 'var(--sai-ink)',
      letterSpacing: 2
    }
  }, window.t(jp)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 15,
      color: 'var(--sai-akane)'
    }
  }, "\u2192"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24,
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(SaiSocialLinks, {
    size: 24,
    gap: 26,
    color: mPalette.ink
  })), /*#__PURE__*/React.createElement("div", {
    onClick: () => window.saiSetLang(window.saiLang === 'en' ? 'ja' : 'en'),
    style: {
      marginTop: 24,
      padding: '14px 8px',
      border: `1px solid ${saiLine(mPalette.ink, 'ff')}`,
      display: 'flex',
      gap: 8,
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: mFont.mono,
      fontSize: 13,
      letterSpacing: 2,
      cursor: 'pointer'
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

// ----------------------------------------------------------
// Mobile Footer (compact CTA + sitemap)
// ----------------------------------------------------------
function MobileFooter() {
  const navItems = [['私たちについて', 'about'], ['会社概要', 'company', 'Profile'], ['事業概要', 'business'], ['お知らせ', 'news'], ['パートナー', 'partners'], ['お問い合わせ', 'contact']];
  return /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal",
    style: {
      background: saiVeil(mPalette.paper),
      padding: '64px 24px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 28,
      fontWeight: 400,
      margin: 0,
      color: saiOnPhoto(mPalette.ink),
      textShadow: saiShadow(),
      letterSpacing: '0.04em',
      lineHeight: 1.5
    }
  }, window.t('その地に、もう一度、'), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: saiOnPhoto(mPalette.ai)
    }
  }, window.t('彩りを。')))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: `1px solid ${saiLine(mPalette.ink, '33')}`,
      paddingTop: 28,
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, navItems.map(([jp, en, sub]) => /*#__PURE__*/React.createElement("div", {
    key: en,
    onClick: () => window.saiNavigate && window.saiNavigate(en),
    style: {
      padding: '14px 4px',
      borderBottom: `1px solid ${saiLine(mPalette.ink, '11')}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 15,
      letterSpacing: 2,
      color: saiOnPhoto(mPalette.ink),
      textShadow: saiShadow()
    }
  }, window.t(jp))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32,
      paddingTop: 20,
      borderTop: `1px solid ${saiLine(mPalette.ink, '22')}`,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      fontFamily: mFont.mono,
      fontSize: 10,
      letterSpacing: 1.5,
      color: saiOnPhoto(mPalette.muted),
      textShadow: saiShadow(),
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 REGIONAL LAB 2026"), /*#__PURE__*/React.createElement("span", null, window.t('魚沼エリア × 宮城エリア × 東京エリア'))));
}

// ----------------------------------------------------------
// Mobile Page Header (used by sub-pages)
// ----------------------------------------------------------
function MobilePageHeader({
  no,
  jp,
  en,
  lead
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: saiVeil(mPalette.paperDeep),
      padding: '48px 24px 40px',
      borderBottom: `1px solid ${saiLine(mPalette.ink, '22')}`
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 40,
      fontWeight: 500,
      margin: 0,
      color: 'var(--sai-ink)',
      letterSpacing: '0.05em',
      lineHeight: 1.2
    }
  }, jp), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.enSerif,
      fontStyle: 'italic',
      fontSize: 20,
      color: 'var(--sai-muted)',
      marginTop: 8
    }
  }, en), lead && /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 20,
      fontFamily: mFont.jpSerif,
      fontSize: 14,
      color: 'var(--sai-ink)',
      lineHeight: 2,
      margin: '20px 0 0'
    }
  }, mFlow(lead)));
}

// ----------------------------------------------------------
// HOME
// ----------------------------------------------------------
function MobileHome() {
  const heroRef = saiUseScrollFade();
  const business = window.siteData.business.map(b => ({
    ...b,
    bodyText: Array.isArray(b.body) ? b.body.join('') : b.body
  }));
  const events = window.siteData.timeline.map(([date, title, place]) => [date, title, place]);
  const consulting = window.siteData.consulting;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...saiVars(false),
      background: saiBackdropOn() ? 'transparent' : mPalette.paper
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: heroRef,
    style: {
      padding: '40px 24px 56px',
      background: `linear-gradient(180deg, ${saiVeil(mPalette.paper)} 0%, ${saiVeil(mPalette.paperDeep)} 100%)`,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sai-hero-piece",
    style: {
      fontFamily: mFont.mono,
      fontSize: 10,
      letterSpacing: 3,
      color: saiOnPhoto(mPalette.akane),
      textShadow: saiShadow(),
      marginBottom: 24
    }
  }, window.t('新潟県南魚沼市を支え続ける企業へ')), /*#__PURE__*/React.createElement("h1", {
    className: "sai-hero-piece",
    style: {
      '--sai-hero-step': '0.22s',
      fontFamily: mFont.jpSerif,
      fontSize: 44,
      fontWeight: 500,
      margin: 0,
      color: saiOnPhoto(mPalette.ink),
      textShadow: saiShadow(),
      letterSpacing: '0.04em',
      lineHeight: 1.3
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      whiteSpace: window.saiLang === 'en' ? 'normal' : 'nowrap'
    }
  }, window.t('地方の未来を、')), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      whiteSpace: window.saiLang === 'en' ? 'normal' : 'nowrap'
    }
  }, window.t('彩る組織へ'))), /*#__PURE__*/React.createElement("div", {
    className: "sai-hero-piece",
    style: {
      '--sai-hero-step': '0.48s',
      marginTop: 32,
      position: 'relative',
      paddingTop: 64,
      paddingLeft: 52
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '94%',
      height: '90%',
      background: saiBackdropOn() ? mPalette.aiDeep : mPalette.ai
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: '100%',
      aspectRatio: '4/5',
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
  })))), /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal",
    style: {
      background: saiVeil(mPalette.paperDeep),
      padding: '64px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.mono,
      fontSize: 10,
      letterSpacing: 3,
      color: saiOnPhoto(mPalette.akane),
      textShadow: saiShadow(),
      marginBottom: 18
    }
  }, window.t('理念 / 使命 / 展望')), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 30,
      fontWeight: 400,
      color: saiOnPhoto(mPalette.ink),
      textShadow: saiShadow(),
      letterSpacing: '0.04em',
      lineHeight: 1.5,
      margin: 0
    }
  }, window.siteData.mission.heading.map((h, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, h[0], /*#__PURE__*/React.createElement("span", {
    style: {
      color: saiOnPhoto(h[2] === 'akane' ? mPalette.akane : mPalette.ai)
    }
  }, h[1]), h[3], i === 0 && /*#__PURE__*/React.createElement("br", null)))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 14,
      color: saiOnPhoto(mPalette.ink),
      textShadow: saiShadow(),
      lineHeight: 2,
      margin: '28px 0 32px'
    }
  }, window.siteData.mission.body), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, [{
    label: 'PHILOSOPHY',
    jp: window.t('理念'),
    body: window.siteData.about.pillars[0][1],
    bg: mPalette.paper,
    color: mPalette.ink
  }, {
    label: 'MISSION',
    jp: window.t('使命'),
    body: window.siteData.about.pillars[1][1],
    bg: mPalette.ai,
    color: mPalette.paper
  }, {
    label: 'VISION',
    jp: window.t('展望'),
    body: window.siteData.about.pillars[2][1],
    bg: mPalette.koke,
    color: mPalette.paper
  }].map(c =>
  /*#__PURE__*/
  // スマホは画面の幅いっぱいに一枚ずつ並ぶので、PCのような背の高い札だと縦に間延びする。
  // 見出しと言葉を近づけ、横長の短い札にする。
  React.createElement("div", {
    key: c.label,
    style: {
      background: c.bg,
      color: c.color,
      textShadow: 'none',
      padding: '24px 22px',
      borderRadius: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 14,
      letterSpacing: 5,
      opacity: 0.85
    }
  }, c.jp), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 20,
      lineHeight: 1.75,
      letterSpacing: '0.04em',
      marginTop: 16
    }
  }, mBreakAtComma(c.body)))))), /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal",
    style: {
      background: saiBackdropOn() ? 'linear-gradient(170deg, rgba(16,13,8,0.6) 0%, rgba(16,13,8,0.44) 60%, rgba(16,13,8,0) 100%)' : mPalette.paper,
      color: 'var(--sai-ink)',
      padding: '56px 24px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.mono,
      fontSize: 10,
      letterSpacing: 3,
      color: saiOnPhoto(mPalette.akane),
      textShadow: saiShadow(),
      marginBottom: 16
    }
  }, consulting.eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 30,
      fontWeight: 400,
      margin: 0,
      color: saiOnPhoto(mPalette.ink),
      textShadow: saiShadow(),
      letterSpacing: '0.04em',
      lineHeight: 1.5
    }
  }, consulting.heading[0], /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: saiOnPhoto(mPalette.akane)
    }
  }, consulting.heading[1]), consulting.heading[2]), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.mono,
      fontSize: 10,
      letterSpacing: 2,
      color: saiOnPhoto(mPalette.muted),
      textShadow: saiShadow(),
      marginTop: 14,
      lineHeight: 1.8
    }
  }, consulting.scope), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 14,
      color: saiOnPhoto(mPalette.muted),
      textShadow: saiShadow(),
      lineHeight: 2,
      margin: '20px 0 0'
    }
  }, mFlow(consulting.body))), /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal",
    style: {
      background: saiBackdropOn() ? 'linear-gradient(180deg, rgba(16,13,8,0.20) 0%, rgba(16,13,8,0.62) 14%, rgba(16,13,8,0.62) 90%, rgba(16,13,8,0.18) 100%)' : saiVeil(mPalette.paper),
      padding: '64px 24px 56px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 40,
      fontWeight: 400,
      margin: 0,
      color: saiOnPhoto(mPalette.ink),
      textShadow: saiShadow(),
      letterSpacing: '0.04em'
    }
  }, window.t('五つの'), /*#__PURE__*/React.createElement("span", {
    style: {
      color: saiOnPhoto(mPalette.akane)
    }
  }, window.t('柱')))), /*#__PURE__*/React.createElement("style", null, `
          .m-pillar { display: block; text-decoration: none; position: relative; padding: 26px 0 28px 18px; }
          .m-pillar-cap { position: absolute; left: 0; top: 26px; width: 2px; height: 46px; }
          .m-pillar-rule { position: absolute; left: 0; right: 0; top: 0; height: 1px; }
          .m-pillar-arrow { display: inline-block; transition: transform 460ms cubic-bezier(.16,.86,.3,1); }
          .m-pillar:active .m-pillar-arrow { transform: translateX(7px); }
          @media (prefers-reduced-motion: reduce) { .m-pillar-arrow { transition: none; } }
        `), /*#__PURE__*/React.createElement("div", null, business.map((s, i) => {
    const ink = saiOnPhoto(mPalette.ink);
    return /*#__PURE__*/React.createElement("a", {
      key: s.tag,
      href: s.site,
      className: "m-pillar",
      style: {
        color: 'inherit'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "m-pillar-rule",
      "aria-hidden": "true",
      style: {
        background: saiLine(mPalette.ink, '2e')
      }
    }), /*#__PURE__*/React.createElement("span", {
      className: "m-pillar-cap",
      "aria-hidden": "true",
      style: {
        background: saiOnPhoto(s.accent)
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        fontFamily: mFont.jpAlt,
        fontSize: 25,
        letterSpacing: '0.02em',
        lineHeight: 1.2,
        color: saiOnPhoto(s.accent),
        textShadow: saiShadow()
      }
    }, s.tag), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        fontFamily: mFont.jpSerif,
        fontSize: 11.5,
        letterSpacing: 2.5,
        opacity: 0.62,
        marginTop: 7,
        color: ink,
        textShadow: saiShadow()
      }
    }, s.jp)), s.img && /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        width: 76,
        height: 76,
        overflow: 'hidden',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("img", {
      loading: "lazy",
      decoding: "async",
      src: s.img,
      alt: "",
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block'
      }
    }))), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        fontFamily: mFont.jpSerif,
        fontSize: 13,
        lineHeight: 2.05,
        marginTop: 16,
        opacity: 0.92,
        color: ink,
        textShadow: saiShadow()
      }
    }, mFlow(s.bodyText)), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginTop: 16,
        fontFamily: mFont.jpSerif,
        fontSize: 13,
        letterSpacing: '0.16em',
        color: saiOnPhoto(s.accent),
        textShadow: saiShadow()
      }
    }, "\u300C", s.key, "\u300D", /*#__PURE__*/React.createElement("span", {
      className: "m-pillar-arrow",
      "aria-hidden": "true"
    }, "\u2192")));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: saiLine(mPalette.ink, '2e')
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: mPalette.aiDeep || '#13243a',
      padding: '56px 0',
      color: mPalette.paper,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 24px',
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 32,
      fontWeight: 400,
      margin: 0,
      color: mPalette.paper,
      letterSpacing: '0.04em'
    }
  }, window.t('歩みは続く')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.mono,
      fontSize: 10,
      letterSpacing: 3,
      color: mPalette.paper,
      opacity: 0.7,
      marginTop: 8
    }
  }, "EVENTS 2024\u301C2026")), /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'hidden',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "m-marquee",
    style: {
      display: 'flex',
      gap: 14,
      width: 'max-content',
      paddingLeft: 14
    }
  }, [...window.siteData.timeline, ...window.siteData.timeline].map(([date, name, loc, img, glyph], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flexShrink: 0,
      width: 200,
      height: 280,
      border: `1px solid ${mPalette.paper}33`,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: 16
    }
  }, img && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("img", {
    loading: "lazy",
    decoding: "async",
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
      background: 'linear-gradient(180deg, rgba(19,36,58,0.6) 0%, rgba(19,36,58,0.2) 40%, rgba(19,36,58,0.93) 100%)'
    }
  })), !img && glyph && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      right: -10,
      bottom: -34,
      zIndex: 0,
      fontFamily: mFont.jpSerif,
      fontSize: 150,
      lineHeight: 1,
      color: mPalette.paper,
      opacity: 0.1,
      letterSpacing: 0
    }
  }, glyph), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.mono,
      fontSize: 10,
      letterSpacing: 2,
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
      fontFamily: mFont.jpSerif,
      fontSize: 15,
      lineHeight: 1.6,
      letterSpacing: '0.04em'
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.mono,
      fontSize: 9,
      letterSpacing: 2,
      opacity: 0.85,
      marginTop: 6
    }
  }, loc)))))), (window.siteData.moments || []).length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'hidden',
      width: '100%',
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "m-marquee m-marquee-back",
    style: {
      display: 'flex',
      gap: 14,
      width: 'max-content',
      paddingLeft: 14
    }
  }, [...window.siteData.moments, ...window.siteData.moments].map((src, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flexShrink: 0,
      width: 300,
      height: 200,
      border: `1px solid ${mPalette.paper}33`,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "",
    loading: "lazy",
    decoding: "async",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }))))), /*#__PURE__*/React.createElement("style", null, `
          @keyframes mMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
          .m-marquee { animation: mMarquee 88s linear infinite; will-change: transform; backface-visibility: hidden; }
          /* 逆向きに流す列。速さを少し変えて、二列が揃って見えないようにする */
          .m-marquee-back { animation-direction: reverse; animation-duration: 155s; }
          @media (prefers-reduced-motion: reduce) { .m-marquee { animation: none; } }
        `)), /*#__PURE__*/React.createElement(MobileFooter, null));
}

// ----------------------------------------------------------
// ABOUT
// ----------------------------------------------------------
function MobileAbout() {
  const about = window.siteData.about;
  const members = about.members.map(m => ({
    ...m,
    bio: Array.isArray(m.bio) ? m.bio.join('') : m.bio
  }));
  const pillarColors = ['#c2452f', '#d8a13a', '#9bb06a'];
  return /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      ...saiVars(false),
      background: saiBackdropOn() ? 'transparent' : mPalette.paper,
      color: 'var(--sai-ink)',
      textShadow: saiShadow()
    }
  }, /*#__PURE__*/React.createElement(MobilePageHeader, {
    no: "01",
    jp: window.t('私たちについて'),
    en: "About Us",
    lead: about.lead
  }), /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      padding: '48px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...saiVars(true),
      color: 'var(--sai-ink)',
      textShadow: 'none',
      background: mPalette.paperDeep,
      padding: 22,
      borderLeft: `4px solid ${mPalette.akane}`
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 22,
      fontWeight: 500,
      margin: '0 0 16px',
      color: 'var(--sai-ink)',
      letterSpacing: '0.04em',
      lineHeight: 1.6
    }
  }, about.purpose.heading), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 14,
      color: 'var(--sai-muted)',
      lineHeight: 2,
      margin: 0
    }
  }, about.purpose.body))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 20,
      fontWeight: 500,
      margin: '0 0 16px',
      color: 'var(--sai-ink)',
      letterSpacing: '0.04em'
    }
  }, about.background.heading), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, about.background.paragraphs.map((p, i) => /*#__PURE__*/React.createElement("p", {
    key: i,
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 14,
      color: 'var(--sai-ink)',
      lineHeight: 2,
      margin: 0
    }
  }, p)))), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '0 -24px 40px',
      background: mPalette.ai,
      color: mPalette.paper,
      padding: '36px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, about.pillars.map(([label, body], i) => /*#__PURE__*/React.createElement("div", {
    key: label,
    style: {
      borderLeft: `2px solid ${pillarColors[i]}`,
      paddingLeft: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 13,
      letterSpacing: 4,
      opacity: 0.75
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 17,
      lineHeight: 1.8,
      marginTop: 8,
      letterSpacing: '0.04em'
    }
  }, mBreakAtComma(body)))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, members.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: m.jp,
    style: {
      ...saiVars(true),
      color: 'var(--sai-ink)',
      textShadow: 'none',
      background: mPalette.paperDeep,
      padding: 22
    }
  }, m.img &&
  /*#__PURE__*/
  // 横長に切り取るので、中央で合わせると頭の上が切れる。上端を基準に置く。
  // 元の写真で頭の上が空いている一枚だけ、imgPos で見せる位置をずらす。
  React.createElement("div", {
    style: {
      width: '100%',
      aspectRatio: '4/3',
      overflow: 'hidden',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("img", {
    loading: "lazy",
    decoding: "async",
    src: m.img,
    alt: m.jp,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: m.imgPos || 'center top',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.mono,
      fontSize: 10,
      letterSpacing: 2,
      color: 'var(--sai-akane)',
      marginBottom: 10
    }
  }, m.role), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 22,
      color: 'var(--sai-ink)',
      letterSpacing: '0.05em'
    }
  }, m.jp), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.enSerif,
      fontStyle: 'italic',
      fontSize: 16,
      color: 'var(--sai-ai)',
      marginTop: 4
    }
  }, m.en), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 13,
      color: 'var(--sai-ink)',
      lineHeight: 1.9,
      marginTop: 14,
      margin: '14px 0 0'
    }
  }, m.bio)))))), /*#__PURE__*/React.createElement(MobileFooter, null));
}

// ----------------------------------------------------------
// COMPANY
// ----------------------------------------------------------
function MobileCompany() {
  const services = window.siteData.company.services;
  const companyInfo = window.siteData.company.info;
  const info = [[window.t('会社名'), window.saiLang === 'en' ? 'Regional Lab' : 'Regional Lab / リージョナルラボ'], [window.t('設立'), companyInfo.founded], [window.t('代表'), window.saiLang === 'en' ? 'Kidera Soma' : '木寺 蒼真'], [window.t('役員'), companyInfo.officers]];
  const offices = companyInfo.offices;
  return /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      ...saiVars(false),
      background: saiBackdropOn() ? 'transparent' : mPalette.paper,
      color: 'var(--sai-ink)',
      textShadow: saiShadow()
    }
  }, /*#__PURE__*/React.createElement(MobilePageHeader, {
    no: "02",
    jp: window.t('会社概要'),
    en: "Profile",
    lead: window.siteData.company.lead
  }), /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      padding: '48px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 28,
      margin: '0 0 24px',
      color: 'var(--sai-ink)',
      letterSpacing: '0.04em',
      fontWeight: 500
    }
  }, window.t('事業紹介')), /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, services.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.tag,
    style: {
      ...saiVars(true),
      color: 'var(--sai-ink)',
      textShadow: 'none',
      background: mPalette.paperDeep,
      padding: 20,
      borderTop: `2px solid ${s.color}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.jpAlt,
      fontSize: 22,
      color: s.color,
      letterSpacing: 1
    }
  }, s.tag), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 13,
      letterSpacing: 3,
      color: 'var(--sai-muted)',
      marginTop: 4
    }
  }, s.jp), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 13,
      lineHeight: 1.9,
      color: 'var(--sai-ink)',
      marginTop: 12,
      margin: '12px 0 0'
    }
  }, s.body))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 28,
      margin: '0 0 24px',
      color: 'var(--sai-ink)',
      letterSpacing: '0.04em',
      fontWeight: 500
    }
  }, window.t('会社情報')), /*#__PURE__*/React.createElement("div", {
    style: {
      ...saiVars(true),
      color: 'var(--sai-ink)',
      textShadow: 'none',
      background: mPalette.paperDeep,
      padding: 22,
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, info.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      paddingBottom: 12,
      borderBottom: `1px solid ${saiLine(mPalette.ink, '22')}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 12,
      letterSpacing: 2,
      color: 'var(--sai-akane)'
    }
  }, k), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 14,
      color: 'var(--sai-ink)',
      letterSpacing: 1
    }
  }, v))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 12,
      letterSpacing: 2,
      color: 'var(--sai-akane)'
    }
  }, window.t('拠点')), offices.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      background: mPalette.akane,
      color: mPalette.paper,
      fontFamily: mFont.jpSerif,
      fontSize: 11,
      letterSpacing: 2,
      padding: '4px 10px',
      alignSelf: 'flex-start'
    }
  }, k), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 13,
      color: 'var(--sai-ink)',
      lineHeight: 1.7
    }
  }, v))))))), /*#__PURE__*/React.createElement(MobileFooter, null));
}

// ----------------------------------------------------------
// NEWS
// ----------------------------------------------------------
// 記事カバー（文字を画像に焼かずに描く）
function MobileNewsCover({
  cover,
  ratio
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      aspectRatio: ratio,
      background: cover.bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 320 64",
    role: "img",
    "aria-label": cover.label,
    style: {
      width: '64%',
      height: 'auto',
      display: 'block',
      overflow: 'visible'
    }
  }, /*#__PURE__*/React.createElement("text", {
    x: "160",
    y: "46",
    textAnchor: "middle",
    fill: mPalette.paper,
    fontFamily: mFont.enSerif,
    fontSize: "48",
    letterSpacing: "0.5"
  }, cover.label)));
}
function MobileNews() {
  const articles = window.siteData.news.articles;
  const cats = ['ALL', ...Array.from(new Set(articles.map(a => a.cat)))];
  const [active, setActive] = React.useState('ALL');
  const [open, setOpen] = React.useState(null);
  const shown = active === 'ALL' ? articles : articles.filter(a => a.cat === active);
  return /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      ...saiVars(false),
      background: saiBackdropOn() ? 'transparent' : mPalette.paper,
      color: 'var(--sai-ink)',
      textShadow: saiShadow()
    }
  }, /*#__PURE__*/React.createElement(MobilePageHeader, {
    no: "03",
    jp: window.t('お知らせ'),
    en: "News",
    lead: window.siteData.news.lead
  }), /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      padding: '40px 24px 48px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 24,
      flexWrap: 'wrap'
    }
  }, cats.map(c => /*#__PURE__*/React.createElement("div", {
    key: c,
    onClick: () => setActive(c),
    style: {
      padding: '8px 16px',
      border: `1px solid ${saiLine(mPalette.ink, 'ff')}`,
      background: active === c ? mPalette.ink : 'transparent',
      color: active === c ? mPalette.paper : 'var(--sai-ink)',
      fontFamily: mFont.mono,
      fontSize: 11,
      letterSpacing: 2,
      cursor: 'pointer'
    }
  }, c === 'ALL' ? window.t('すべて') : c))), /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, shown.map(a => /*#__PURE__*/React.createElement("div", {
    key: a.no,
    onClick: () => setOpen(a),
    style: {
      ...saiVars(true),
      color: 'var(--sai-ink)',
      textShadow: 'none',
      background: mPalette.paperDeep,
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      borderLeft: `4px solid ${a.catColor}`,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mFont.mono,
      fontSize: 10,
      letterSpacing: 2,
      color: 'var(--sai-muted)'
    }
  }, a.date), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mFont.mono,
      fontSize: 9,
      letterSpacing: 2,
      color: a.catColor,
      border: `1px solid ${a.catColor}`,
      padding: '3px 8px'
    }
  }, a.cat)), a.img ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      aspectRatio: '4/3',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    loading: "lazy",
    decoding: "async",
    src: a.img,
    alt: a.title,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: a.imgPos || 'center',
      display: 'block'
    }
  })) : a.cover ? /*#__PURE__*/React.createElement(MobileNewsCover, {
    cover: a.cover,
    ratio: "4/3"
  }) : null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 17,
      fontWeight: 500,
      margin: 0,
      letterSpacing: '0.04em',
      lineHeight: 1.55
    }
  }, a.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 13,
      lineHeight: 1.95,
      color: 'var(--sai-akane)',
      margin: 0
    }
  }, mFlow(a.lead)), /*#__PURE__*/React.createElement(NewsBody, {
    body: a.body,
    firstOnly: true,
    style: {
      fontSize: 12,
      lineHeight: 2,
      color: 'var(--sai-ink)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.enSerif,
      fontStyle: 'italic',
      fontSize: 13,
      color: 'var(--sai-ink)',
      borderBottom: `1px solid ${saiLine(mPalette.ink, 'ff')}`,
      display: 'inline-block',
      alignSelf: 'flex-start',
      paddingBottom: 2
    }
  }, "Read more \u2192"))))), open && /*#__PURE__*/React.createElement(MobileNewsModal, {
    article: open,
    onClose: () => setOpen(null)
  }), /*#__PURE__*/React.createElement(MobileFooter, null));
}
function MobileNewsModal({
  article: a,
  onClose
}) {
  React.useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: 'rgba(20,16,10,0.6)',
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      ...saiVars(true),
      color: 'var(--sai-ink)',
      textShadow: 'none',
      background: mPalette.paper,
      minHeight: '100%',
      flexShrink: 0,
      borderTop: `5px solid ${a.catColor}`,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "\u9589\u3058\u308B",
    style: {
      position: 'fixed',
      top: 16,
      right: 16,
      zIndex: 2,
      width: 46,
      height: 46,
      borderRadius: 23,
      border: 'none',
      background: mPalette.ink,
      color: mPalette.paper,
      fontSize: 22,
      cursor: 'pointer'
    }
  }, "\xD7"), a.img ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      aspectRatio: '4/3',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    loading: "lazy",
    decoding: "async",
    src: a.img,
    alt: a.title,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: a.imgPos || 'center',
      display: 'block'
    }
  })) : a.cover ? /*#__PURE__*/React.createElement(MobileNewsCover, {
    cover: a.cover,
    ratio: "4/3"
  }) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 24px 64px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mFont.mono,
      fontSize: 10,
      letterSpacing: 2,
      color: a.catColor,
      border: `1px solid ${a.catColor}`,
      padding: '4px 10px'
    }
  }, a.cat), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mFont.mono,
      fontSize: 11,
      letterSpacing: 2,
      color: 'var(--sai-muted)'
    }
  }, a.date)), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 24,
      fontWeight: 500,
      margin: 0,
      letterSpacing: '0.04em',
      lineHeight: 1.5
    }
  }, a.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 15,
      lineHeight: 2,
      color: a.catColor,
      margin: '18px 0 20px'
    }
  }, mFlow(a.lead)), /*#__PURE__*/React.createElement(NewsBody, {
    body: a.body,
    style: {
      fontSize: 14,
      lineHeight: 2.2,
      color: 'var(--sai-ink)'
    }
  }), a.url && /*#__PURE__*/React.createElement("a", {
    href: a.url,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      marginTop: 26,
      display: 'block',
      textAlign: 'center',
      padding: '15px 20px',
      background: a.catColor,
      color: mPalette.paper,
      textDecoration: 'none',
      fontFamily: mFont.jpSerif,
      fontSize: 14,
      letterSpacing: 2
    }
  }, a.urlLabel, " \u2192"))));
}

// ----------------------------------------------------------
// PARTNERS
// ----------------------------------------------------------
function MobilePartners() {
  const partners = window.siteData.partners.list;
  return /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      ...saiVars(false),
      background: saiBackdropOn() ? 'transparent' : mPalette.paper,
      color: 'var(--sai-ink)',
      textShadow: saiShadow()
    }
  }, /*#__PURE__*/React.createElement(MobilePageHeader, {
    no: "04",
    jp: window.t('パートナー'),
    en: "Partners",
    lead: window.siteData.partners.lead
  }), /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      padding: '48px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 22
    }
  }, partners.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.no,
    style: {
      ...saiVars(true),
      color: 'var(--sai-ink)',
      textShadow: 'none',
      background: mPalette.paperDeep,
      padding: 22,
      borderLeft: `4px solid ${p.color}`,
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.mono,
      fontSize: 9,
      letterSpacing: 2,
      color: p.color,
      marginBottom: 4
    }
  }, p.relation), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 17,
      color: 'var(--sai-ink)',
      letterSpacing: '0.04em',
      lineHeight: 1.4
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.enSerif,
      fontStyle: 'italic',
      fontSize: 13,
      color: 'var(--sai-muted)'
    }
  }, p.en))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, p.tags.map(t => /*#__PURE__*/React.createElement("span", {
    key: t,
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 10,
      letterSpacing: 1.5,
      padding: '4px 8px',
      border: `1px solid ${saiLine(mPalette.ink, '55')}`,
      color: 'var(--sai-ink)'
    }
  }, t))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 13,
      lineHeight: 1.9,
      color: 'var(--sai-ink)',
      margin: 0
    }
  }, p.body), p.url && /*#__PURE__*/React.createElement("a", {
    href: p.url,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      fontFamily: mFont.enSerif,
      fontStyle: 'italic',
      fontSize: 14,
      color: 'var(--sai-ai)',
      borderBottom: `1px solid ${mPalette.ai}`,
      alignSelf: 'flex-start',
      paddingBottom: 2,
      textDecoration: 'none'
    }
  }, window.t('パートナーを見る →'))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32,
      padding: 28,
      border: `1px dashed ${saiLine(mPalette.ink, '55')}`,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 19,
      marginTop: 10,
      letterSpacing: '0.04em',
      color: 'var(--sai-ink)',
      lineHeight: 1.6
    }
  }, window.t('地方の未来を、共に彩りませんか。')), /*#__PURE__*/React.createElement("div", {
    onClick: () => window.saiNavigate && window.saiNavigate('contact'),
    style: {
      marginTop: 18,
      padding: '14px 28px',
      background: mPalette.ink,
      color: mPalette.paper,
      fontFamily: mFont.jpSerif,
      fontSize: 14,
      letterSpacing: 3,
      display: 'inline-block',
      cursor: 'pointer'
    }
  }, window.t('協業のご相談 →')))), /*#__PURE__*/React.createElement(MobileFooter, null));
}

// ----------------------------------------------------------
// CONTACT
// ----------------------------------------------------------
function MobileContact() {
  const mInputStyle = {
    fontFamily: '"Zen Old Mincho", serif',
    fontSize: 16,
    padding: '14px 14px',
    ...saiVars(true),
    color: 'var(--sai-ink)',
    textShadow: 'none',
    background: mPalette.paper,
    border: `1px solid ${saiLine(mPalette.ink, '33')}`,
    color: 'var(--sai-ink)',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box'
  };
  const [sending, setSending] = React.useState(false);
  const handleSubmit = async e => {
    e.preventDefault();
    const f = e.target;
    const cat = f.category.value,
      name = f.name.value,
      email = f.email.value,
      tel = f.tel.value,
      msg = f.message.value;
    if (!cat || !name || !email || !msg) {
      alert('必須項目（種別・お名前・メール・内容）をご入力ください。');
      return;
    }
    const endpoint = window.siteData.formEndpoint;
    const fallback = window.siteData.formFallbackEmail;
    const payload = {
      'お問い合わせ種別': cat,
      'お名前': name,
      'メールアドレス': email,
      'お電話番号': tel,
      'お問い合わせ内容': msg,
      _subject: `【お問い合わせ】${cat} / ${name} 様`
    };
    if (endpoint && !endpoint.includes('REPLACE_WITH_YOUR_ID')) {
      try {
        setSending(true);
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });
        setSending(false);
        if (res.ok) {
          alert('お問い合わせを送信しました。ありがとうございます。');
          f.reset();
        } else {
          alert('送信に失敗しました。お手数ですが、お電話または直接メールにてご連絡ください。');
        }
      } catch (err) {
        setSending(false);
        alert('送信に失敗しました。お手数ですが、お電話または直接メールにてご連絡ください。');
      }
      return;
    }
    const body = `お問い合わせ種別：${cat}\nお名前：${name}\nメールアドレス：${email}\n` + `お電話番号：${tel}\n\n【お問い合わせ内容】\n${msg}\n`;
    window.location.href = `mailto:${fallback}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(body)}`;
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      ...saiVars(false),
      background: saiBackdropOn() ? 'transparent' : mPalette.paper,
      color: 'var(--sai-ink)',
      textShadow: saiShadow()
    }
  }, /*#__PURE__*/React.createElement(MobilePageHeader, {
    no: "05",
    jp: window.t('お問い合わせ'),
    en: "Contact",
    lead: window.t('ご相談・取材・パートナーシップ等のお問い合わせを承っております。お気軽にご連絡ください。')
  }), /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      padding: '48px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      marginBottom: 32
    }
  }, [{
    tag: 'PHONE',
    jp: 'お電話でのご連絡',
    lines: ['FAX : 03-5391-6870', '携帯 : 080-9541-6870', '受付 : 平日 9:00〜18:00'],
    color: 'var(--sai-akane)'
  }, {
    tag: 'OFFICE',
    jp: '本社所在地',
    lines: ['〒949-7302', '新潟県南魚沼市浦佐 2476'],
    color: 'var(--sai-koke)'
  }].map(c => /*#__PURE__*/React.createElement("div", {
    key: c.tag,
    style: {
      ...saiVars(true),
      color: 'var(--sai-ink)',
      textShadow: 'none',
      background: mPalette.paperDeep,
      padding: 20,
      borderTop: `2px solid ${c.color}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 17,
      color: 'var(--sai-ink)',
      letterSpacing: '0.04em'
    }
  }, c.jp), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, c.lines.map((l, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 13,
      color: 'var(--sai-ink)',
      lineHeight: 1.7
    }
  }, l)))))), /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSubmit,
    style: {
      ...saiVars(true),
      color: 'var(--sai-ink)',
      textShadow: 'none',
      background: mPalette.paperDeep,
      padding: 22,
      display: 'flex',
      flexDirection: 'column',
      gap: 18,
      borderTop: `2px solid ${mPalette.ai}`
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 20,
      margin: '6px 0 0',
      color: 'var(--sai-ink)',
      letterSpacing: '0.04em'
    }
  }, window.t('お問い合わせフォーム'))), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 13,
      color: 'var(--sai-ink)',
      letterSpacing: 2
    }
  }, window.t('お問い合わせ種別'), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--sai-akane)',
      marginLeft: 4
    }
  }, "*")), /*#__PURE__*/React.createElement("select", {
    name: "category",
    style: mInputStyle,
    defaultValue: ""
  }, /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, window.t('選択してください')), ['法人の方', '学生の方', '取材・メディア', 'パートナー協業', 'その他'].map(c => /*#__PURE__*/React.createElement("option", {
    key: c,
    value: c
  }, window.t(c))))), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 13,
      color: 'var(--sai-ink)',
      letterSpacing: 2
    }
  }, window.t('お名前'), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--sai-akane)',
      marginLeft: 4
    }
  }, "*")), /*#__PURE__*/React.createElement("input", {
    name: "name",
    type: "text",
    placeholder: "\u5C71\u7530 \u592A\u90CE",
    style: mInputStyle
  })), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 13,
      color: 'var(--sai-ink)',
      letterSpacing: 2
    }
  }, window.t('メールアドレス'), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--sai-akane)',
      marginLeft: 4
    }
  }, "*")), /*#__PURE__*/React.createElement("input", {
    name: "email",
    type: "email",
    placeholder: "example@example.com",
    style: mInputStyle
  })), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 13,
      color: 'var(--sai-ink)',
      letterSpacing: 2
    }
  }, window.t('お電話番号')), /*#__PURE__*/React.createElement("input", {
    name: "tel",
    type: "tel",
    placeholder: "090-0000-0000",
    style: mInputStyle
  })), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 13,
      color: 'var(--sai-ink)',
      letterSpacing: 2
    }
  }, window.t('お問い合わせ内容'), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--sai-akane)',
      marginLeft: 4
    }
  }, "*")), /*#__PURE__*/React.createElement("textarea", {
    name: "message",
    rows: 6,
    placeholder: "\u3054\u76F8\u8AC7\u5185\u5BB9\u3092\u3054\u8A18\u5165\u304F\u3060\u3055\u3044\u3002",
    style: {
      ...mInputStyle,
      resize: 'vertical',
      lineHeight: 1.7
    }
  })), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: sending,
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 15,
      letterSpacing: 4,
      padding: '16px 0',
      background: mPalette.ink,
      color: mPalette.paper,
      border: 'none',
      cursor: sending ? 'wait' : 'pointer',
      marginTop: 4,
      opacity: sending ? 0.6 : 1
    }
  }, sending ? window.t('送信中…') : window.t('送信する　→')))), /*#__PURE__*/React.createElement(MobileFooter, null));
}

// ----------------------------------------------------------
// BUSINESS OVERVIEW — 事業概要（組織図）
// ----------------------------------------------------------
function mBizSections(groups) {
  const out = [];
  groups.forEach(g => {
    const last = out[out.length - 1];
    if (last && last.branch === (g.branch || '')) last.groups.push(g);else out.push({
      branch: g.branch || '',
      groups: [g]
    });
  });
  return out;
}
function mBizPad(n) {
  return (n < 10 ? '0' : '') + n;
}
function mBizCount(n) {
  return window.saiLang === 'en' ? n + (n === 1 ? ' area' : ' areas') : n + ' 領域';
}
function mBizScrollTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const target = () => saiLayoutTop(el) - saiStickyGap(12);
  window.scrollTo({
    top: target(),
    behavior: reduce ? 'auto' : 'smooth'
  });
  // 動き終わってからもう一度測り直し、最後はその事業の頭に合わせる
  let placed = null;
  setTimeout(() => {
    placed = target();
    if (Math.abs(window.pageYOffset - placed) > 4) window.scrollTo(0, placed);
    // 写真が遅れて入ると上の高さがまた変わるので、もう一度だけ合わせ直す。
    // ただし、その間に読み手が自分で動かしていたら触らない。
    setTimeout(() => {
      if (placed == null || Math.abs(window.pageYOffset - placed) > 24) return;
      const y = target();
      if (Math.abs(window.pageYOffset - y) > 4) window.scrollTo(0, y);
    }, 1000);
  }, 900);
}
function MobileBizGroup({
  group,
  color,
  n
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...saiVars(true),
      color: 'var(--sai-ink)',
      textShadow: 'none',
      background: mPalette.paper,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: color,
      color: mPalette.paper,
      padding: '10px 13px',
      display: 'flex',
      alignItems: 'baseline',
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 15,
      fontWeight: 500,
      letterSpacing: '0.06em',
      lineHeight: 1.4
    }
  }, group.name)), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: '2px 13px 5px',
      background: color + '0f'
    }
  }, group.items.map((it, i) => /*#__PURE__*/React.createElement("li", {
    key: it,
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 13,
      lineHeight: 1.8,
      color: 'var(--sai-ink)',
      padding: '9px 0',
      borderTop: i === 0 ? 'none' : `1px solid ${saiLine(mPalette.ink, '18')}`
    }
  }, it))));
}
function MobileBusiness() {
  const t = window.siteData.businessTree;
  return /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      ...saiVars(false),
      background: saiBackdropOn() ? 'transparent' : mPalette.paper,
      color: 'var(--sai-ink)',
      textShadow: saiShadow()
    }
  }, /*#__PURE__*/React.createElement(MobilePageHeader, {
    no: "06",
    jp: window.t('事業概要'),
    en: "Business",
    lead: t.lead
  }), /*#__PURE__*/React.createElement("style", null, `
        .m-gate { display: block; text-decoration: none; position: relative; }
        .m-gate-plate { transition: opacity 520ms ease; }
        .m-gate:active .m-gate-plate { opacity: 0.82; }
        .m-gate-arrow { display: inline-block; transition: transform 520ms cubic-bezier(.16,.86,.3,1); }
        .m-gate:active .m-gate-arrow { transform: translateX(8px); }
        @media (prefers-reduced-motion: reduce) { .m-gate-plate, .m-gate-arrow { transition: none; } }
      `), /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      padding: '24px 24px 40px'
    }
  }, t.units.map((u, i) => {
    const card = (window.siteData.business || []).find(b => b.tag === u.tag) || {};
    const summary = Array.isArray(card.body) ? card.body.join(window.saiLang === 'en' ? ' ' : '') : card.body || '';
    const ink = saiOnPhoto(mPalette.ink);
    return /*#__PURE__*/React.createElement("a", {
      key: u.tag,
      className: "m-gate",
      href: u.site,
      style: {
        color: 'inherit',
        padding: '26px 0 30px',
        borderTop: `1px solid ${saiLine(mPalette.ink, '2e')}`,
        borderBottom: i === t.units.length - 1 ? `1px solid ${saiLine(mPalette.ink, '2e')}` : 'none'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        display: 'block',
        width: 2,
        alignSelf: 'stretch',
        background: saiOnPhoto(u.color),
        flexShrink: 0
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        fontFamily: mFont.jpAlt,
        fontSize: 27,
        letterSpacing: '0.02em',
        lineHeight: 1.2,
        color: saiOnPhoto(u.color),
        textShadow: saiShadow()
      }
    }, u.tag), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        fontFamily: mFont.jpSerif,
        fontSize: 11.5,
        letterSpacing: 2.5,
        opacity: 0.62,
        marginTop: 7,
        color: ink,
        textShadow: saiShadow()
      }
    }, u.jp)), card.img && /*#__PURE__*/React.createElement("span", {
      className: "m-gate-plate",
      style: {
        display: 'block',
        width: 92,
        height: 92,
        overflow: 'hidden',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("img", {
      loading: "lazy",
      decoding: "async",
      src: card.img,
      alt: "",
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block'
      }
    }))), summary && /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        marginTop: 16,
        paddingLeft: 18,
        fontFamily: mFont.jpSerif,
        fontSize: 13,
        lineHeight: 2.05,
        opacity: 0.92,
        color: ink,
        textShadow: saiShadow()
      }
    }, mFlow(summary)), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginTop: 18,
        marginLeft: 18,
        fontFamily: mFont.jpSerif,
        fontSize: 12.5,
        letterSpacing: '0.18em',
        color: saiOnPhoto(u.color),
        textShadow: saiShadow()
      }
    }, window.t('事業概要を見る'), /*#__PURE__*/React.createElement("span", {
      className: "m-gate-arrow",
      "aria-hidden": "true"
    }, "\u2192")));
  })), /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      padding: '0 24px 56px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: `1px solid ${saiLine(mPalette.ink, '33')}`,
      borderBottom: `1px solid ${saiLine(mPalette.ink, '33')}`,
      padding: '18px 0',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: mFont.jpSerif,
      fontSize: 12.5,
      letterSpacing: '0.04em',
      lineHeight: 1.9,
      color: 'var(--sai-ink)'
    }
  }, t.footer)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 26,
      textAlign: 'center',
      fontFamily: mFont.jpSerif,
      fontSize: 17,
      letterSpacing: '0.08em',
      lineHeight: 1.8,
      color: 'var(--sai-ai)'
    }
  }, t.tagline)));
}
function MobileApp({
  page
}) {
  switch (page) {
    case 'about':
      return /*#__PURE__*/React.createElement(MobileAbout, null);
    case 'company':
      return /*#__PURE__*/React.createElement(MobileCompany, null);
    case 'news':
      return /*#__PURE__*/React.createElement(MobileNews, null);
    case 'partners':
      return /*#__PURE__*/React.createElement(MobilePartners, null);
    case 'contact':
      return /*#__PURE__*/React.createElement(MobileContact, null);
    case 'business':
      return /*#__PURE__*/React.createElement(MobileBusiness, null);
    case 'home':
    default:
      return /*#__PURE__*/React.createElement(MobileHome, null);
  }
}
function MobileSite({
  page
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...saiVars(false),
      fontFamily: mFont.jpSerif,
      color: 'var(--sai-ink)',
      textShadow: saiShadow(),
      background: saiBackdropOn() ? 'transparent' : mPalette.paper,
      minHeight: '100vh'
    }
  }, /*#__PURE__*/React.createElement(MobileNav, null), /*#__PURE__*/React.createElement(MobileApp, {
    page: page
  }));
}
Object.assign(window, {
  MobileSite
});
