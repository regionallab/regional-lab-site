// 自動生成ファイル — 編集しないでください。編集は business-page.jsx を直し、bash tools/build.sh を実行。
// BUSINESS — 事業概要ページ / デスクトップ
// ここは各事業の専用サイトへの入口だけを置く。中身は各事業のサイトに書く。
const bizB = {
  paper: '#f1ead8',
  paperDeep: '#e6dcc0',
  ink: '#1f1a14',
  ai: '#1f3552',
  koke: '#5a6b3d',
  akane: '#9a3324',
  muted: '#766a52'
};
const bizFont = {
  jpSerif: '"Zen Old Mincho", "Noto Serif JP", serif',
  jpAlt: '"Shippori Mincho", "Noto Serif JP", serif',
  enSerif: '"Cormorant Garamond", serif',
  mono: '"JetBrains Mono", ui-monospace, monospace'
};
function bizPad(n) {
  return (n < 10 ? '0' : '') + n;
}

// ホームの札に書いてある紹介文と合言葉。入口にも同じ言葉を出す。
function bizCard(tag) {
  return (window.siteData.business || []).find(b => b.tag === tag) || {};
}

// ---------------------------------------------------------
// 入口 — 触れるとその事業の色が左から流れ込み、専用サイトへ誘う
// ---------------------------------------------------------
function BizGate({
  unit,
  index
}) {
  const card = bizCard(unit.tag);
  const summary = Array.isArray(card.body) ? card.body.join(window.saiLang === 'en' ? ' ' : '') : card.body || '';
  return /*#__PURE__*/React.createElement("a", {
    className: "biz-gate",
    href: unit.site,
    style: {
      ...saiVars(true),
      textShadow: 'none',
      position: 'relative',
      display: 'block',
      overflow: 'hidden',
      textDecoration: 'none',
      background: bizB.paperDeep,
      borderLeft: `5px solid ${unit.color}`,
      minHeight: 196
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "biz-gate-wash",
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      background: unit.color
    }
  }), card.img && /*#__PURE__*/React.createElement("span", {
    className: "biz-gate-plate",
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      right: 0,
      top: 0,
      bottom: 0,
      width: 320,
      backgroundImage: `url("${card.img}")`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'grid',
      gridTemplateColumns: card.img ? '1fr 340px' : '1fr auto',
      alignItems: 'center',
      gap: 36,
      padding: card.img ? '34px 0 34px 44px' : '34px 56px 34px 44px',
      minHeight: 196,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "biz-gate-tag",
    style: {
      fontFamily: bizFont.jpAlt,
      fontSize: 46,
      color: unit.color,
      letterSpacing: '0.04em',
      lineHeight: 1.1
    }
  }, unit.tag), /*#__PURE__*/React.createElement("span", {
    className: "biz-gate-ink",
    style: {
      fontFamily: bizFont.jpSerif,
      fontSize: 14,
      letterSpacing: 4,
      color: bizB.muted
    }
  }, unit.jp)), summary && /*#__PURE__*/React.createElement("span", {
    className: "biz-gate-ink",
    style: {
      display: 'block',
      marginTop: 12,
      maxWidth: 560,
      fontFamily: bizFont.jpSerif,
      fontSize: 13.5,
      lineHeight: 2,
      color: bizB.ink,
      opacity: 0.88
    }
  }, summary), /*#__PURE__*/React.createElement("span", {
    className: "biz-gate-go",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      marginTop: 18,
      fontFamily: bizFont.jpSerif,
      fontSize: 13.5,
      letterSpacing: 3,
      color: unit.color
    }
  }, window.t('専用サイトを見る'), /*#__PURE__*/React.createElement("span", {
    className: "biz-gate-arrow",
    style: {
      display: 'inline-block'
    }
  }, "\u2192"))), card.img ? /*#__PURE__*/React.createElement("span", null) : card.key ? /*#__PURE__*/React.createElement("span", {
    className: "biz-gate-ink",
    style: {
      fontFamily: bizFont.jpSerif,
      fontSize: 19,
      letterSpacing: '0.2em',
      color: unit.color,
      opacity: 0.85,
      whiteSpace: 'nowrap',
      borderLeft: `1px solid ${unit.color}40`,
      paddingLeft: 36
    }
  }, "\u300C", card.key, "\u300D") : /*#__PURE__*/React.createElement("span", null)));
}
function SaiBusinessPage() {
  const t = window.siteData.businessTree;
  return /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      ...saiVars(false),
      background: saiBackdropOn() ? 'transparent' : bizB.paper,
      fontFamily: bizFont.jpSerif,
      color: 'var(--sai-ink)',
      textShadow: saiShadow()
    }
  }, /*#__PURE__*/React.createElement(SaiPageHeader, {
    no: "06",
    jp: window.t('事業概要'),
    en: "Business",
    lead: t.lead
  }), /*#__PURE__*/React.createElement("style", null, `
        .biz-gate { transition: transform 600ms cubic-bezier(.16,.86,.3,1), box-shadow 600ms ease; }
        .biz-gate:hover, .biz-gate:focus-visible { transform: translateX(6px); box-shadow: 0 18px 44px rgba(16,13,8,0.28); }
        .biz-gate-wash { transform: scaleX(0); transform-origin: left center; transition: transform 820ms cubic-bezier(.16,.86,.3,1); will-change: transform; }
        .biz-gate:hover .biz-gate-wash, .biz-gate:focus-visible .biz-gate-wash { transform: scaleX(1); }
        .biz-gate-plate { transition: transform 1100ms cubic-bezier(.16,.86,.3,1), opacity 820ms ease; }
        .biz-gate:hover .biz-gate-plate, .biz-gate:focus-visible .biz-gate-plate { transform: scale(1.07); opacity: 0.22; }
        .biz-gate-tag, .biz-gate-ink, .biz-gate-go { transition: color 680ms ease, opacity 680ms ease; }
        .biz-gate:hover .biz-gate-tag, .biz-gate:focus-visible .biz-gate-tag,
        .biz-gate:hover .biz-gate-ink, .biz-gate:focus-visible .biz-gate-ink,
        .biz-gate:hover .biz-gate-go, .biz-gate:focus-visible .biz-gate-go { color: ${bizB.paper} !important; opacity: 1; }
        .biz-gate-arrow { transition: transform 620ms cubic-bezier(.16,.86,.3,1); }
        .biz-gate:hover .biz-gate-arrow, .biz-gate:focus-visible .biz-gate-arrow { transform: translateX(10px); }
        @media (prefers-reduced-motion: reduce) {
          .biz-gate, .biz-gate-wash, .biz-gate-plate, .biz-gate-tag, .biz-gate-ink, .biz-gate-go, .biz-gate-arrow { transition: none; }
        }
      `), /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      padding: '56px 56px 40px',
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, t.units.map((u, i) => /*#__PURE__*/React.createElement(BizGate, {
    key: u.tag,
    unit: u,
    index: i
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sai-reveal-each",
    style: {
      padding: '0 56px 88px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: `1px solid ${saiLine(bizB.ink, '33')}`,
      borderBottom: `1px solid ${saiLine(bizB.ink, '33')}`,
      padding: '26px 0',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: bizFont.jpSerif,
      fontSize: 14,
      letterSpacing: '0.06em',
      lineHeight: 1.9,
      color: 'var(--sai-ink)'
    }
  }, t.footer)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 40,
      textAlign: 'center',
      fontFamily: bizFont.jpSerif,
      fontSize: 24,
      letterSpacing: '0.1em',
      lineHeight: 1.8,
      color: 'var(--sai-ai)'
    }
  }, t.tagline)));
}
Object.assign(window, {
  SaiBusinessPage
});
