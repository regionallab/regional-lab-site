// 自動生成ファイル — 編集しないでください。編集は unit-site.jsx を直し、bash tools/build.sh を実行。
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// 事業専用サイト — /re-event/ などで開く、一つの事業だけのページ。
// 本体サイトと同じ台本（site-data.jsx）と同じ背景写真レイヤー（backdrop.jsx）を使う。
// どの事業かは住所（/re-nova/ の re-nova）で決める。CSP の都合で、
// ページごとの読み分けに埋め込みスクリプトは使えないため。

const uPal = {
  paper: '#f1ead8',
  paperDeep: '#e6dcc0',
  ink: '#1f1a14',
  muted: '#766a52'
};
const uFont = {
  jpSerif: '"Zen Old Mincho", "Noto Serif JP", serif',
  jpAlt: '"Shippori Mincho", "Noto Serif JP", serif',
  enSerif: '"Cormorant Garamond", serif',
  mono: '"JetBrains Mono", ui-monospace, monospace'
};
function uSlug() {
  return (window.location.pathname.split('/').filter(Boolean)[0] || '').toLowerCase();
}
function uUnit() {
  const units = window.siteData.businessTree.units || [];
  const slug = uSlug();
  return units.find(u => u.slug === slug) || null;
}

// ホームの札に書いてある合言葉。事業サイトの頭でも使う。
function uCard(tag) {
  return (window.siteData.business || []).find(b => b.tag === tag) || {};
}

// 台本の中の写真は 'assets/…' という相対パスで書かれている。
// この事業サイトは /re-event/ のような階層の下にあるので、頭に / を足して絶対パスにする。
function uAsset(path) {
  if (!path) return path;
  return /^(https?:|\/)/.test(path) ? path : '/' + path;
}

// 背景に流す写真を、この事業のものに差し替える。
// Backdrop は window.siteData.backdrop を読むので、描き始める前に入れ替えておく。
function uApplyPhotos(unit) {
  if (!unit || !unit.photos || !unit.photos.length) return;
  [window.siteDataJa, window.siteDataEn].forEach(d => {
    if (d && d.backdrop) {
      // 専用サイトは本文がパネルの上に乗るので、写真を暗く締めすぎない。
      // 入りも短くして、開いた瞬間に風景が見えるようにする。
      d.backdrop = Object.assign({}, d.backdrop, {
        photos: unit.photos.map(uAsset),
        scrim: 0.3,
        fade: 1800
      });
    }
  });
}

// 画面幅で組み方を変える。本体サイトと同じ 768px で切り替える。
function uNarrow() {
  const [narrow, setNarrow] = React.useState(() => window.matchMedia('(max-width: 768px)').matches);
  React.useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const on = () => setNarrow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return narrow;
}

// 連続する同じ branch（To C / To B 等）のグループを一つの帯にまとめる
function uSections(groups) {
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

// 和紙の面。背景写真の上でも本文が読めるよう、文字色の組をここで和紙側に戻す。
function uPanel(extra) {
  return Object.assign({
    ...saiVars(true),
    color: 'var(--sai-ink)',
    textShadow: 'none'
  }, extra || {});
}
function UnitBar({
  unit,
  narrow
}) {
  const onPhoto = saiBackdropOn();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: narrow ? '13px 18px' : '19px 44px',
      background: onPhoto ? 'rgba(16, 13, 8, 0.55)' : uPal.paper,
      borderBottom: `1px solid ${saiLine(uPal.ink, '22')}`,
      backdropFilter: onPhoto ? 'blur(6px)' : undefined
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "/",
    style: {
      display: 'flex',
      alignItems: 'center',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: onPhoto ? '/assets/logo-lockup-light.png' : '/assets/logo-lockup.png',
    alt: "Minamiuonuma Regional Lab",
    style: {
      height: narrow ? 36 : 50,
      width: 'auto',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("a", {
    href: "/#business",
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 12 : 13.5,
      letterSpacing: 2,
      color: saiOnPhoto(unit.color),
      textShadow: saiShadow(),
      whiteSpace: 'nowrap',
      textDecoration: 'none',
      border: `1px solid ${saiLine(unit.color, '66')}`,
      padding: narrow ? '9px 13px' : '12px 20px'
    }
  }, "\u2190 \u4E8B\u696D\u6982\u8981\u3078"));
}

// 頭。背景写真の上に、事業名と主旨の一文だけを置く。
function UnitHero({
  unit,
  card,
  narrow
}) {
  const onPhoto = saiBackdropOn();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: onPhoto ? 'transparent' : unit.color,
      color: onPhoto ? undefined : uPal.paper,
      padding: narrow ? '56px 24px 64px' : '140px 56px 150px',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: uFont.jpAlt,
      fontWeight: 400,
      margin: 0,
      fontSize: narrow ? 46 : 96,
      letterSpacing: '0.03em',
      lineHeight: 1.1,
      marginTop: 0,
      color: onPhoto ? saiOnPhoto(unit.color) : undefined,
      textShadow: saiShadow()
    }
  }, unit.tag), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 14 : 18,
      letterSpacing: 5,
      marginTop: 10,
      color: onPhoto ? saiOnPhoto(uPal.ink) : undefined,
      opacity: onPhoto ? 1 : 0.9,
      textShadow: saiShadow()
    }
  }, unit.jp), card.key && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-block',
      marginTop: narrow ? 22 : 30,
      border: `1px solid ${onPhoto ? saiLine(uPal.ink, '99') : uPal.paper + '99'}`,
      padding: narrow ? '8px 14px' : '10px 18px',
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 13 : 15,
      letterSpacing: 3,
      color: onPhoto ? saiOnPhoto(uPal.ink) : undefined,
      textShadow: saiShadow(),
      background: onPhoto ? 'rgba(16, 13, 8, 0.35)' : undefined
    }
  }, "\u300C", card.key, "\u300D"), unit.mission && unit.mission.lead && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: narrow ? '24px 0 0' : '34px 0 0',
      maxWidth: 820,
      fontFamily: uFont.jpAlt,
      fontSize: narrow ? 21 : 34,
      lineHeight: 1.75,
      letterSpacing: '0.04em',
      color: onPhoto ? saiOnPhoto(uPal.ink) : undefined,
      textShadow: saiShadow()
    }
  }, unit.mission.lead)));
}

// 帯の見出し。和紙の面の中で使う。
function UnitHead({
  title,
  lead,
  color,
  narrow
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: narrow ? 22 : 32
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: uFont.jpSerif,
      fontWeight: 400,
      margin: 0,
      fontSize: narrow ? 24 : 34,
      color: uPal.ink,
      letterSpacing: '0.06em'
    }
  }, title), lead && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '12px 0 0',
      maxWidth: 760,
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 13.5 : 14.5,
      lineHeight: 2,
      color: uPal.muted
    }
  }, uFlow(lead, narrow)), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 1,
      background: color,
      marginTop: narrow ? 16 : 22,
      opacity: 0.8
    }
  }));
}

// 日本語は文節の切れ目で折り返すと、ぐっと読みやすくなる。
// 句読点と助詞を手がかりに文節へ分け、それぞれを inline-block にして、
// 一つの文節が行をまたいで割れないようにする。英文はそのまま一塊で返る。
// 幅の狭いスマホでだけ使う（PC は行が長いので素のままで読みやすい）。
const U_PARTICLE = 'をにはがもへとでやの';
const U_STOP = '、。！？';
const U_NOHEAD = '、。！？」』）)】］〕・…ーっゃゅょァィゥェォッャュョ';
function uIsKana(ch) {
  return ch >= '\u3041' && ch <= '\u309f';
}
function uPhrases(text) {
  const s = Array.isArray(text) ? text.join('') : String(text == null ? '' : text);
  const out = [];
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    cur += ch;
    const next = s[i + 1];
    if (!next) continue;
    if (U_STOP.indexOf(ch) >= 0) {
      out.push(cur);
      cur = '';
      continue;
    }
    if (U_PARTICLE.indexOf(ch) >= 0 && i > 0 && !uIsKana(s[i - 1]) && U_PARTICLE.indexOf(next) < 0 && U_NOHEAD.indexOf(next) < 0 && cur.length >= 2) {
      out.push(cur);
      cur = '';
    }
  }
  if (cur) out.push(cur);
  return out;
}
// narrow のときだけ文節ごとの inline-block にする
function uFlow(text, narrow) {
  if (!narrow) return text;
  return uPhrases(text).map((w, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      display: 'inline-block'
    }
  }, w));
}

// 活動の目的と思い。事業の中身を見る前に、何のためにやっているかを置く。
function UnitMission({
  unit,
  narrow
}) {
  const m = unit.mission;
  if (!m || !m.body || !m.body.length) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: uPanel({
      background: uPal.paper,
      padding: narrow ? '40px 24px 44px' : '84px 56px 88px'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 12.5,
      letterSpacing: 4,
      color: uPal.muted
    }
  }, "\u3053\u306E\u4E8B\u696D\u306B\u3064\u3044\u3066"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: narrow ? 18 : 26,
      borderLeft: `3px solid ${unit.color}`,
      paddingLeft: narrow ? 18 : 30,
      maxWidth: 820
    }
  }, m.body.map(line => /*#__PURE__*/React.createElement("p", {
    key: line,
    style: {
      margin: '0 0 ' + (narrow ? 14 : 18) + 'px',
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 15 : 19,
      lineHeight: narrow ? 2.05 : 2.2,
      color: uPal.ink
    }
  }, uFlow(line, narrow))))));
}

// 二つの入口（Re.Event）。どちらの用で来たのかを、最初に選んでもらう。
function UnitChoice({
  block,
  unit,
  narrow
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: uPanel({
      background: uPal.paperDeep,
      padding: narrow ? '40px 24px 44px' : '84px 56px 88px'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(UnitHead, {
    title: block.title,
    lead: block.lead,
    color: unit.color,
    narrow: narrow
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: narrow ? '1fr' : 'repeat(2, minmax(0, 1fr))',
      gap: narrow ? 16 : 26
    }
  }, block.items.map((it, n) => {
    // list を持つものはそれを、なければ同名の中身一覧を出す
    const g = (unit.groups || []).find(x => x.name === it.tag);
    const rows = it.list || (g ? g.items.map(x => ({
      name: x
    })) : null);
    return /*#__PURE__*/React.createElement("div", {
      key: it.tag,
      style: {
        background: uPal.paper,
        padding: narrow ? '22px 20px 24px' : '34px 30px 34px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: '100%',
        height: 1,
        background: unit.color,
        opacity: 0.75
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: uFont.jpSerif,
        fontSize: 11.5,
        letterSpacing: 2,
        color: unit.color
      }
    }, it.to), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: uFont.jpAlt,
        fontSize: narrow ? 30 : 40,
        color: uPal.ink,
        letterSpacing: '0.03em',
        marginTop: 10,
        lineHeight: 1.15
      }
    }, it.tag), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: uFont.jpSerif,
        fontSize: 12.5,
        letterSpacing: 3,
        color: uPal.muted,
        marginTop: 6
      }
    }, it.jp), it.meta && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 14,
        paddingTop: 12,
        borderTop: `1px solid ${uPal.ink}1f`,
        fontFamily: uFont.jpSerif,
        fontSize: 12,
        letterSpacing: 1.5,
        color: uPal.muted
      }
    }, it.meta.join('　／　')), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '16px 0 0',
        fontFamily: uFont.jpSerif,
        fontSize: narrow ? 13.5 : 14,
        lineHeight: 2,
        color: uPal.ink
      }
    }, uFlow(it.body, narrow)), it.listTitle && /*#__PURE__*/React.createElement("div", {
      style: {
        margin: '26px 0 2px',
        fontFamily: uFont.jpSerif,
        fontSize: 12,
        letterSpacing: 3,
        color: unit.color
      }
    }, it.listTitle), rows && /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: 'none',
        margin: '10px 0 0',
        padding: 0
      }
    }, rows.map((x, i) => /*#__PURE__*/React.createElement("li", {
      key: x.name,
      style: {
        padding: '12px 0',
        borderTop: `1px solid ${uPal.ink}${i === 0 ? '1f' : '14'}`,
        display: 'grid',
        gridTemplateColumns: '14px 1fr',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: unit.color,
        fontSize: 13,
        paddingTop: 3,
        lineHeight: 1.4
      }
    }, "\u30FB"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: uFont.jpAlt,
        fontSize: narrow ? 14.5 : 15.5,
        color: uPal.ink,
        letterSpacing: '0.04em'
      }
    }, x.name), x.body && /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '6px 0 0',
        fontFamily: uFont.jpSerif,
        fontSize: 12.5,
        lineHeight: 1.95,
        color: uPal.muted
      }
    }, uFlow(x.body, narrow)))))));
  }))));
}

// 三つのクラス（Re.Lab）。下から積み上がる形で、定員と距離の近さを見せる
function UnitPyramid({
  block,
  unit,
  narrow
}) {
  const items = block.items;
  return /*#__PURE__*/React.createElement("div", {
    style: uPanel({
      background: uPal.paperDeep,
      padding: narrow ? '40px 24px 44px' : '84px 56px 88px'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(UnitHead, {
    title: block.title,
    lead: block.lead,
    color: unit.color,
    narrow: narrow
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: narrow ? 8 : 10
    }
  }, items.map((it, i) => {
    // 地の濃さだけを変える。文字の読みやすさは落とさない
    const shade = ['', 'd9', 'b3'][i] || '';
    // スマホは幅も高さも三段で揃える。左に名前、右に定員と料金を二行ずつ置き、
    // 文字の長さで段の厚みが変わらないようにする。
    if (narrow) {
      return /*#__PURE__*/React.createElement("div", {
        key: it.name,
        style: {
          width: '100%',
          background: unit.color + shade,
          color: uPal.paper,
          padding: '13px 15px',
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          alignItems: 'center',
          columnGap: 12
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          display: 'block',
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          display: 'block',
          fontFamily: uFont.mono,
          fontSize: 9.5,
          letterSpacing: 2.5,
          opacity: 0.8
        }
      }, it.name), /*#__PURE__*/React.createElement("span", {
        style: {
          display: 'block',
          fontFamily: uFont.jpAlt,
          fontSize: 17,
          letterSpacing: '0.08em',
          lineHeight: 1.35,
          marginTop: 2
        }
      }, it.jp)), /*#__PURE__*/React.createElement("span", {
        style: {
          display: 'block',
          textAlign: 'right',
          fontFamily: uFont.jpSerif,
          whiteSpace: 'nowrap'
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          display: 'block',
          fontSize: 10,
          letterSpacing: 1.5,
          opacity: 0.85
        }
      }, it.cap), /*#__PURE__*/React.createElement("span", {
        style: {
          display: 'block',
          fontSize: 14,
          letterSpacing: 0.5,
          lineHeight: 1.35,
          marginTop: 2
        }
      }, it.price, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 9.5,
          marginLeft: 4,
          opacity: 0.8
        }
      }, it.tax))));
    }
    return /*#__PURE__*/React.createElement("div", {
      key: it.name,
      style: {
        width: it.width + '%',
        background: unit.color + shade,
        color: uPal.paper,
        padding: '18px 28px',
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: 20,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'baseline',
        gap: 16,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: uFont.mono,
        fontSize: 12.5,
        letterSpacing: 3
      }
    }, it.name), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: uFont.jpAlt,
        fontSize: 19,
        letterSpacing: '0.08em'
      }
    }, it.jp)), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'baseline',
        gap: 18,
        fontFamily: uFont.jpSerif
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        letterSpacing: 1.5,
        opacity: 0.85
      }
    }, it.cap), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15,
        letterSpacing: 1
      }
    }, it.price, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10.5,
        marginLeft: 5,
        opacity: 0.8
      }
    }, it.tax))));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 10 : 11,
      letterSpacing: narrow ? 1.5 : 3,
      color: uPal.muted,
      marginTop: narrow ? 8 : 4,
      display: 'flex',
      alignItems: 'center',
      gap: narrow ? 8 : 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: narrow ? 18 : 28,
      height: 1,
      background: `${uPal.ink}33`
    }
  }), narrow ? '上にいくほど、定員が絞られます' : '土台はグロース。上にいくほど、定員が絞られます', /*#__PURE__*/React.createElement("span", {
    style: {
      width: narrow ? 18 : 28,
      height: 1,
      background: `${uPal.ink}33`
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: narrow ? '1fr' : 'repeat(3, 1fr)',
      gap: narrow ? 0 : 1,
      background: `${uPal.ink}1f`,
      marginTop: narrow ? 28 : 44
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: it.name,
    style: {
      background: uPal.paper,
      padding: narrow ? '22px 18px' : '26px 24px 28px',
      borderTop: narrow && i > 0 ? `1px solid ${uPal.ink}1f` : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 9,
      height: 9,
      background: unit.color + (['', 'd9', 'b3'][i] || ''),
      display: 'inline-block'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: uFont.jpAlt,
      fontSize: narrow ? 19 : 21,
      color: uPal.ink,
      letterSpacing: '0.08em'
    }
  }, it.jp)), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '12px 0 14px',
      fontFamily: uFont.jpSerif,
      fontSize: 13,
      lineHeight: 1.95,
      color: uPal.ink
    }
  }, uFlow(it.body, narrow)), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0
    }
  }, it.perks.map((x, j) => /*#__PURE__*/React.createElement("li", {
    key: x,
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 12.5,
      lineHeight: 1.8,
      color: uPal.muted,
      padding: '9px 0',
      borderTop: `1px solid ${uPal.ink}${j === 0 ? '1f' : '14'}`,
      display: 'flex',
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: unit.color
    }
  }, "\u2014"), x)))))), block.note && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: narrow ? '24px 0 0' : '32px 0 0',
      paddingTop: 16,
      borderTop: `1px solid ${uPal.ink}1f`,
      fontFamily: uFont.jpSerif,
      fontSize: 12,
      lineHeight: 2,
      color: uPal.muted,
      maxWidth: 820
    }
  }, uFlow(block.note, narrow))));
}
function UnitTiers({
  block,
  unit,
  narrow
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: uPanel({
      background: uPal.paperDeep,
      padding: narrow ? '40px 24px 44px' : '84px 56px 88px'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(UnitHead, {
    title: block.title,
    lead: block.lead,
    color: unit.color,
    narrow: narrow
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: narrow ? '1fr' : 'repeat(3, minmax(0, 1fr))',
      gap: narrow ? 14 : 18,
      alignItems: 'start'
    }
  }, block.items.map((it, i) => {
    // 台本のグループ名は日本語（グロース）と英語（Growth）の両方があるので、どちらでも拾う
    const g = (unit.groups || []).find(x => x.name.toLowerCase() === it.name.toLowerCase() || x.name === it.jp);
    const top = narrow ? 0 : (2 - i) * 26;
    const strong = i === 2;
    return /*#__PURE__*/React.createElement("div", {
      key: it.name,
      style: {
        marginTop: top,
        background: strong ? unit.color : uPal.paper,
        color: strong ? uPal.paper : uPal.ink,
        border: `1px solid ${strong ? unit.color : uPal.ink + '22'}`,
        padding: narrow ? '20px 18px 22px' : '26px 24px 28px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: uFont.mono,
        fontSize: 10,
        letterSpacing: 3,
        opacity: 0.8
      }
    }, it.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: uFont.jpAlt,
        fontSize: narrow ? 22 : 26,
        letterSpacing: '0.04em',
        marginTop: 6
      }
    }, it.jp), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-block',
        marginTop: 10,
        padding: '4px 10px',
        border: `1px solid ${strong ? 'rgba(241,234,216,0.6)' : unit.color + '66'}`,
        color: strong ? uPal.paper : unit.color,
        fontFamily: uFont.jpSerif,
        fontSize: 11,
        letterSpacing: 2
      }
    }, it.cond), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '14px 0 0',
        fontFamily: uFont.jpSerif,
        fontSize: 13,
        lineHeight: 1.95,
        opacity: strong ? 0.95 : 1
      }
    }, uFlow(it.body, narrow)), g && /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: 'none',
        margin: '16px 0 0',
        padding: 0
      }
    }, g.items.map(x => /*#__PURE__*/React.createElement("li", {
      key: x,
      style: {
        fontFamily: uFont.jpSerif,
        fontSize: 12.5,
        lineHeight: 1.75,
        padding: '7px 0',
        borderTop: `1px solid ${strong ? 'rgba(241,234,216,0.28)' : uPal.ink + '14'}`,
        opacity: strong ? 0.95 : 1
      }
    }, x))));
  }))));
}

// 料金（Re.Lab）
function UnitPrice({
  block,
  unit,
  narrow
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: uPanel({
      background: uPal.paper,
      padding: narrow ? '40px 24px 44px' : '84px 56px 88px'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(UnitHead, {
    title: block.title,
    lead: block.lead,
    color: unit.color,
    narrow: narrow
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: narrow ? '1fr' : 'repeat(3, minmax(0, 1fr))',
      gap: narrow ? 12 : 18
    }
  }, block.items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.term,
    style: {
      border: `1px solid ${uPal.ink}22`,
      padding: narrow ? '18px 18px 20px' : '26px 24px 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 13,
      letterSpacing: 3,
      color: uPal.muted
    }
  }, it.term), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: uFont.enSerif,
      fontSize: narrow ? 36 : 46,
      color: unit.color,
      lineHeight: 1
    }
  }, "\xA5", it.monthly), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 12,
      color: uPal.muted
    }
  }, "\uFF0F\u6708")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      fontFamily: uFont.jpSerif,
      fontSize: 12,
      color: uPal.muted
    }
  }, "\u7DCF\u984D \xA5", it.total)))), block.note && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: narrow ? '20px 0 0' : '28px 0 0',
      maxWidth: 820,
      fontFamily: uFont.jpSerif,
      fontSize: 12.5,
      lineHeight: 2,
      color: uPal.muted
    }
  }, block.note)));
}

// これまでのイベント（Re.Event）。本体サイトと同じ events の記録を使う。
function UnitGallery({
  block,
  unit,
  narrow
}) {
  // 本体サイトの「歩み」と同じ記録を使う
  const rows = window.siteData.timeline || [];
  if (!rows.length) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: uPanel({
      background: block.tone === 'deep' ? uPal.paperDeep : uPal.paper,
      padding: narrow ? '40px 24px 44px' : '84px 56px 88px'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(UnitHead, {
    title: block.title,
    lead: block.lead,
    color: unit.color,
    narrow: narrow
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: narrow ? 'repeat(2, minmax(0, 1fr))' : 'repeat(4, minmax(0, 1fr))',
      gap: narrow ? 10 : 16
    }
  }, rows.map(r => /*#__PURE__*/React.createElement("div", {
    key: r[0] + r[1],
    style: {
      background: uPal.paperDeep,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      aspectRatio: '3/4',
      overflow: 'hidden',
      background: uPal.ink + '0d'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: uAsset(r[3]),
    alt: r[1],
    loading: "lazy",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: narrow ? '10px 10px 12px' : '12px 14px 14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.mono,
      fontSize: 10,
      letterSpacing: 2,
      color: unit.color
    }
  }, r[0]), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 12.5 : 13.5,
      lineHeight: 1.6,
      color: uPal.ink,
      marginTop: 5
    }
  }, r[1]), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 11,
      color: uPal.muted,
      marginTop: 4
    }
  }, r[2])))))));
}

// 日本列島の略図。海岸線の正確さではなく、どこに居るかが分かることを目的にしている。
// 点の位置は実際の緯度経度（経度128〜146度、緯度45.5〜30.5度）を当てはめている。
function UnitJapan({
  points,
  labels,
  color,
  size,
  paper
}) {
  const s = size || 460;
  const ink = 'currentColor';
  const jp = window.SAI_JAPAN;
  if (!jp) return null;
  const fr = jp.frame || [60, 60, 940, 940];
  const lb = jp.locatorBox || [90, 90, 230, 230];
  const lr = jp.locatorRect;
  const grid = jp.grid || {
    x: [],
    y: []
  };
  // 海岸線は細い輪郭で見せる。地を濃く塗らないのは、拠点の印を主役にするため。
  const land = {
    fill: ink,
    fillOpacity: 0.06,
    stroke: ink,
    strokeOpacity: 0.5,
    strokeWidth: 1.1,
    strokeLinejoin: 'round'
  };
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 1000 1000",
    width: s,
    height: s,
    role: "img",
    "aria-label": "\u62E0\u70B9\u306E\u4F4D\u7F6E\u56F3\uFF08\u6771\u65E5\u672C\uFF09",
    style: {
      display: 'block',
      maxWidth: '100%'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("clipPath", {
    id: "sai-japan-frame"
  }, /*#__PURE__*/React.createElement("rect", {
    x: fr[0],
    y: fr[1],
    width: fr[2] - fr[0],
    height: fr[3] - fr[1]
  }))), /*#__PURE__*/React.createElement("g", {
    clipPath: "url(#sai-japan-frame)"
  }, /*#__PURE__*/React.createElement("g", {
    stroke: ink,
    fill: "none",
    strokeOpacity: "0.055",
    strokeWidth: "1"
  }, grid.x.map(x => /*#__PURE__*/React.createElement("line", {
    key: 'gx' + x,
    x1: x,
    y1: fr[1],
    x2: x,
    y2: fr[3]
  })), grid.y.map(y => /*#__PURE__*/React.createElement("line", {
    key: 'gy' + y,
    x1: fr[0],
    y1: y,
    x2: fr[2],
    y2: y
  }))), /*#__PURE__*/React.createElement("path", _extends({
    d: jp.east
  }, land))), /*#__PURE__*/React.createElement("g", {
    stroke: ink,
    fill: "none"
  }, /*#__PURE__*/React.createElement("rect", {
    x: fr[0],
    y: fr[1],
    width: fr[2] - fr[0],
    height: fr[3] - fr[1],
    strokeOpacity: "0.16",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("g", {
    strokeOpacity: "0.3",
    strokeWidth: "1.4"
  }, /*#__PURE__*/React.createElement("path", {
    d: `M${fr[0]} ${fr[1] + 36} V${fr[1]} H${fr[0] + 36}`
  }), /*#__PURE__*/React.createElement("path", {
    d: `M${fr[2] - 36} ${fr[1]} H${fr[2]} V${fr[1] + 36}`
  }), /*#__PURE__*/React.createElement("path", {
    d: `M${fr[2]} ${fr[3] - 36} V${fr[3]} H${fr[2] - 36}`
  }), /*#__PURE__*/React.createElement("path", {
    d: `M${fr[0] + 36} ${fr[3]} H${fr[0]} V${fr[3] - 36}`
  }))), jp.locator && /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
    x: lb[0] - 14,
    y: lb[1] - 14,
    width: lb[2] - lb[0] + 28,
    height: lb[3] - lb[1] + 28,
    fill: paper || 'none',
    fillOpacity: paper ? 0.92 : 0,
    stroke: ink,
    strokeOpacity: "0.18",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: jp.locator,
    fill: ink,
    fillOpacity: "0.1",
    stroke: ink,
    strokeOpacity: "0.32",
    strokeWidth: "0.8"
  }), lr && /*#__PURE__*/React.createElement("rect", {
    x: lr[0],
    y: lr[1],
    width: lr[2],
    height: lr[3],
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    opacity: "0.85"
  }), /*#__PURE__*/React.createElement("text", {
    x: lb[0] - 14,
    y: lb[3] + 32,
    fill: ink,
    opacity: "0.4",
    style: {
      fontFamily: '"Zen Old Mincho", serif',
      fontSize: 17,
      letterSpacing: 2
    }
  }, "\u62E1\u5927\u3057\u3066\u3044\u308B\u7BC4\u56F2")), (labels || []).map(l => l.lx == null ? null : /*#__PURE__*/React.createElement("line", {
    key: 'l-' + l.text,
    x1: l.lx * 1000,
    y1: l.ly * 1000,
    x2: l.x * 1000,
    y2: l.y * 1000 - 8,
    stroke: ink,
    strokeOpacity: "0.3",
    strokeWidth: "1"
  })), (labels || []).map(l => /*#__PURE__*/React.createElement("text", {
    key: l.text,
    x: l.x * 1000,
    y: l.y * 1000,
    textAnchor: l.anchor || 'start',
    fill: ink,
    opacity: "0.72",
    style: {
      fontFamily: '"Zen Old Mincho", serif',
      fontSize: 24,
      letterSpacing: 4
    }
  }, l.text)), points.map(p => {
    const cx = p.mx * 1000;
    const cy = p.my * 1000;
    const akiya = p.kind === 'akiya';
    return /*#__PURE__*/React.createElement("g", {
      key: p.name
    }, akiya && /*#__PURE__*/React.createElement("circle", {
      cx: cx,
      cy: cy,
      r: "17",
      fill: "none",
      stroke: color,
      strokeWidth: "1.3",
      opacity: "0.6"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: cx,
      cy: cy,
      r: akiya ? 6.5 : 5,
      fill: akiya ? color : ink,
      opacity: akiya ? 1 : 0.65
    }));
  }));
}

// 拠点と、いま（Re.Nova）
function UnitMap({
  block,
  unit,
  narrow
}) {
  const Row = ({
    p,
    n
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: narrow ? '1fr' : '22px 1fr',
      gap: narrow ? 6 : 14,
      padding: narrow ? '18px 0' : '22px 0',
      borderTop: `1px solid ${uPal.ink}1f`
    }
  }, !narrow && /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      width: 7,
      height: 7,
      borderRadius: 4,
      background: unit.color
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: uFont.jpAlt,
      fontSize: narrow ? 19 : 22,
      color: uPal.ink,
      letterSpacing: '0.04em'
    }
  }, p.name), /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '3px 9px',
      background: unit.color,
      color: uPal.paper,
      fontFamily: uFont.jpSerif,
      fontSize: 10.5,
      letterSpacing: 2
    }
  }, p.state)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 11.5,
      color: uPal.muted,
      margin: '5px 0 9px',
      letterSpacing: 1
    }
  }, p.pref), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 13 : 13.5,
      lineHeight: 1.95,
      color: uPal.ink
    }
  }, uFlow(p.body, narrow))));
  return /*#__PURE__*/React.createElement("div", {
    style: uPanel({
      background: uPal.paperDeep,
      padding: narrow ? '40px 24px 44px' : '84px 56px 88px'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(UnitHead, {
    title: block.title,
    lead: block.lead,
    color: unit.color,
    narrow: narrow
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: narrow ? '1fr' : '420px 1fr',
      gap: narrow ? 20 : 44,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: uPal.ink
    }
  }, /*#__PURE__*/React.createElement(UnitJapan, {
    points: block.points,
    labels: block.labels,
    color: unit.color,
    paper: uPal.paper,
    size: narrow ? 320 : 440
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: 4,
      background: unit.color,
      display: 'inline-block',
      boxShadow: `0 0 0 4px ${unit.color}33`
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 11,
      letterSpacing: 1.5,
      color: uPal.muted
    }
  }, "\u5F15\u304D\u53D7\u3051\u3066\u3044\u308B\u7A7A\u304D\u5BB6"))), /*#__PURE__*/React.createElement("div", null, block.points.map((p, i) => /*#__PURE__*/React.createElement(Row, {
    key: p.name,
    p: p,
    n: i + 1
  })), block.note && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '22px 0 0',
      paddingTop: 16,
      borderTop: `1px solid ${uPal.ink}1f`,
      fontFamily: uFont.jpSerif,
      fontSize: 12,
      lineHeight: 1.95,
      color: uPal.muted
    }
  }, uFlow(block.note, narrow))))));
}

// 織りの動き。越後上布の映像が届くまで、ここで手を動かす代わりをする。
// 経糸を立て、緯糸が左右に往復しながら布が織り上がっていく。
function UnitWeave({
  color,
  narrow
}) {
  const warps = narrow ? 30 : 56; // 経糸の本数
  const wefts = narrow ? 22 : 34; // 緯糸の本数
  const W = 1000;
  const H = 420;
  const gap = W / (warps + 1);
  const row = H / (wefts + 1);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${W} ${H}`,
    preserveAspectRatio: "xMidYMid slice",
    style: {
      width: '100%',
      height: '100%',
      display: 'block'
    },
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("g", {
    stroke: color,
    strokeOpacity: "0.2",
    strokeWidth: "0.9"
  }, Array.from({
    length: warps
  }).map((_, i) => /*#__PURE__*/React.createElement("line", {
    key: 'wa' + i,
    x1: (i + 1) * gap,
    y1: "0",
    x2: (i + 1) * gap,
    y2: H
  }))), /*#__PURE__*/React.createElement("g", {
    stroke: color,
    strokeOpacity: "0.5",
    strokeWidth: "2.2",
    strokeLinecap: "round"
  }, Array.from({
    length: wefts
  }).map((_, i) => /*#__PURE__*/React.createElement("line", {
    key: 'we' + i,
    className: "sai-weft",
    x1: "0",
    y1: H - (i + 1) * row,
    x2: W,
    y2: H - (i + 1) * row,
    style: {
      animationDelay: (i * 0.3).toFixed(2) + 's'
    }
  }))), /*#__PURE__*/React.createElement("g", {
    className: "sai-shuttle"
  }, /*#__PURE__*/React.createElement("ellipse", {
    cx: "0",
    cy: H / 2,
    rx: "26",
    ry: "5",
    fill: color,
    opacity: "0.5"
  }))), /*#__PURE__*/React.createElement("style", null, `
        .sai-weft {
          stroke-dasharray: ${W};
          stroke-dashoffset: ${W};
          animation: saiWeft ${(wefts * 0.3 + 3).toFixed(2)}s linear infinite;
        }
        @keyframes saiWeft {
          0%   { stroke-dashoffset: ${W}; opacity: 0; }
          6%   { opacity: 1; }
          34%  { stroke-dashoffset: 0; opacity: 1; }
          88%  { stroke-dashoffset: 0; opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 0; }
        }
        .sai-shuttle { animation: saiShuttle 3.4s ease-in-out infinite alternate; }
        @keyframes saiShuttle {
          from { transform: translateX(40px); }
          to   { transform: translateX(${W - 40}px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .sai-weft { animation: none; stroke-dashoffset: 0; }
          .sai-shuttle { animation: none; }
        }
      `));
}

// 素材と、その仕事（Regional.）
function UnitCraft({
  block,
  unit,
  narrow
}) {
  const m = block.media || {};
  return /*#__PURE__*/React.createElement("div", {
    style: uPanel({
      background: uPal.paperDeep,
      padding: narrow ? '40px 24px 44px' : '84px 56px 88px'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(UnitHead, {
    title: block.title,
    lead: block.lead,
    color: unit.color,
    narrow: narrow
  }), m.photos && m.photos.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '0 0 ' + (narrow ? '32px' : '52px')
    }
  }, /*#__PURE__*/React.createElement("style", null, `
              .sai-strip { scrollbar-width: thin; scrollbar-color: ${unit.color}66 transparent; }
              .sai-strip::-webkit-scrollbar { height: 6px; }
              .sai-strip::-webkit-scrollbar-track { background: transparent; }
              .sai-strip::-webkit-scrollbar-thumb { background: ${unit.color}66; }
            `), /*#__PURE__*/React.createElement(UnitStrip, {
    photos: m.photos,
    alt: m.caption || block.title,
    color: unit.color,
    narrow: narrow,
    bg: uPal.paperDeep,
    height: narrow ? 232 : 392
  }), m.caption && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: (narrow ? 14 : 18) + 'px 0 0',
      maxWidth: 820,
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 12.5 : 13,
      lineHeight: 1.95,
      color: uPal.muted
    }
  }, m.caption)) : /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: '0 0 ' + (narrow ? '32px' : '48px')
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      aspectRatio: narrow ? '4/3' : '16/6',
      width: '100%',
      background: uPal.ink + '0a',
      border: `1px solid ${unit.color}3d`,
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, !m.video && !m.poster && /*#__PURE__*/React.createElement(UnitWeave, {
    color: unit.color,
    narrow: narrow
  }), m.video ? /*#__PURE__*/React.createElement("video", {
    src: uAsset(m.video),
    poster: m.poster ? uAsset(m.poster) : undefined,
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : m.poster ? /*#__PURE__*/React.createElement("img", {
    loading: "lazy",
    decoding: "async",
    src: uAsset(m.poster),
    alt: m.caption || '',
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      textAlign: 'center',
      padding: narrow ? '20px 18px' : '26px 40px',
      background: `${uPal.paperDeep}e8`,
      border: `1px solid ${unit.color}2e`,
      maxWidth: 640
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 54,
      height: 1,
      background: unit.color,
      margin: '0 auto 18px',
      opacity: 0.6
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpAlt,
      fontSize: narrow ? 15 : 17,
      color: uPal.ink,
      letterSpacing: '0.12em',
      lineHeight: 2
    }
  }, m.caption), m.pending && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 11.5,
      color: uPal.muted,
      marginTop: 12,
      letterSpacing: 2
    }
  }, m.pending), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 54,
      height: 1,
      background: unit.color,
      margin: '18px auto 0',
      opacity: 0.6
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: narrow ? '1fr' : 'repeat(3, 1fr)',
      gap: narrow ? 0 : 1,
      background: `${uPal.ink}1f`
    }
  }, block.items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.name,
    style: {
      background: uPal.paperDeep,
      padding: narrow ? '22px 0' : '26px 24px 28px',
      borderTop: narrow ? `1px solid ${uPal.ink}1f` : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpAlt,
      fontSize: narrow ? 20 : 23,
      color: uPal.ink,
      letterSpacing: '0.1em'
    }
  }, it.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 10.5,
      color: unit.color,
      margin: '8px 0 12px',
      letterSpacing: 1.5,
      lineHeight: 1.8
    }
  }, it.note), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 13 : 13.5,
      lineHeight: 1.95,
      color: uPal.ink
    }
  }, uFlow(it.body, narrow))))), block.note && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: narrow ? '26px 0 0' : '34px 0 0',
      paddingTop: 16,
      borderTop: `1px solid ${uPal.ink}1f`,
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 12.5 : 13,
      lineHeight: 2,
      color: uPal.muted,
      maxWidth: 760
    }
  }, uFlow(block.note, narrow))));
}

// これからの段取り（Regional.）
function UnitRoadmap({
  block,
  unit,
  narrow
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: uPanel({
      background: uPal.paper,
      padding: narrow ? '40px 24px 44px' : '84px 56px 88px'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(UnitHead, {
    title: block.title,
    lead: block.lead,
    color: unit.color,
    narrow: narrow
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, !narrow && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 5,
      width: `calc(${(block.items.length - 1) / block.items.length * 100}% + 10px)`,
      top: 11,
      height: 1,
      background: `${unit.color}3d`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: narrow ? '1fr' : `repeat(${Math.min(block.items.length, 4)}, 1fr)`,
      gap: narrow ? 0 : 48
    }
  }, block.items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.when,
    style: {
      position: 'relative',
      paddingTop: narrow ? 0 : 34,
      paddingBottom: narrow ? 22 : 0,
      paddingLeft: narrow ? 22 : 0,
      borderLeft: narrow ? `1px solid ${unit.color}3d` : 'none'
    }
  }, !narrow && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 0,
      top: 6,
      width: 11,
      height: 11,
      borderRadius: 6,
      background: uPal.paper,
      border: `1.5px solid ${unit.color}`
    }
  }), narrow && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: -5.5,
      top: 4,
      width: 11,
      height: 11,
      borderRadius: 6,
      background: uPal.paper,
      border: `1.5px solid ${unit.color}`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.mono,
      fontSize: 12,
      letterSpacing: 3,
      color: unit.color
    }
  }, it.when), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpAlt,
      fontSize: narrow ? 16 : 17.5,
      color: uPal.ink,
      margin: '8px 0 10px',
      letterSpacing: '0.06em',
      lineHeight: 1.6
    }
  }, it.name), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 13 : 13,
      lineHeight: 1.95,
      color: uPal.muted
    }
  }, uFlow(it.body, narrow))))))));
}

// 和の文様（麻の葉）。ページ全体に、ごく薄く敷く
function UnitPattern({
  color
}) {
  return /*#__PURE__*/React.createElement("svg", {
    "aria-hidden": "true",
    style: {
      position: 'fixed',
      inset: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 2,
      opacity: 0.055
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("pattern", {
    id: "sai-asanoha",
    width: "72",
    height: "124.7",
    patternUnits: "userSpaceOnUse"
  }, /*#__PURE__*/React.createElement("g", {
    fill: "none",
    stroke: color,
    strokeWidth: "0.9"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M36 0 L72 20.8 L72 62.3 L36 83.1 L0 62.3 L0 20.8 Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M36 0 L36 83.1 M0 20.8 L72 62.3 M72 20.8 L0 62.3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M36 41.6 L0 20.8 M36 41.6 L72 20.8 M36 41.6 L0 62.3 M36 41.6 L72 62.3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M36 83.1 L72 103.9 L72 145.4 L36 166.2 L0 145.4 L0 103.9 Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M36 83.1 L36 166.2 M0 103.9 L72 145.4 M72 103.9 L0 145.4"
  })))), /*#__PURE__*/React.createElement("rect", {
    width: "100%",
    height: "100%",
    fill: "url(#sai-asanoha)"
  }));
}
function UnitGroupCard({
  group,
  color,
  n,
  narrow
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: uPal.paper,
      display: 'flex',
      flexDirection: 'column',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '2px 0 12px',
      borderBottom: `1px solid ${color}`,
      display: 'flex',
      alignItems: 'baseline',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: uFont.jpAlt,
      fontSize: narrow ? 16 : 18,
      letterSpacing: 2,
      color: color
    }
  }, group.name)), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: '2px 0 6px'
    }
  }, group.items.map((it, i) => /*#__PURE__*/React.createElement("li", {
    key: it,
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 13 : 13.5,
      lineHeight: 1.85,
      color: uPal.ink,
      padding: '9px 0',
      borderTop: i === 0 ? 'none' : `1px solid ${uPal.ink}1f`
    }
  }, it))));
}
function UnitBody({
  unit,
  narrow
}) {
  // 上の帯で中身まで見せている事業は、ここで繰り返さない
  if (unit.hideBody) return null;
  const covered = [];
  (unit.blocks || []).forEach(b => (b.coverGroups || []).forEach(n => covered.push(n.toLowerCase())));
  const groups = (unit.groups || []).filter(g => covered.indexOf(g.name.toLowerCase()) === -1);
  if (!groups.length) return null;
  const sections = uSections(groups);
  const cols = Math.min(Math.max.apply(null, sections.map(sec => sec.groups.length)), 3);
  let n = 0;
  return /*#__PURE__*/React.createElement("div", {
    style: uPanel({
      background: uPal.paperDeep,
      padding: narrow ? '36px 24px 44px' : '72px 56px 88px'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      gap: narrow ? 26 : 34
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: uFont.jpSerif,
      fontWeight: 400,
      margin: 0,
      fontSize: narrow ? 24 : 34,
      color: uPal.ink,
      letterSpacing: '0.06em'
    }
  }, "\u4E8B\u696D\u306E\u4E2D\u8EAB")), sections.map(sec => /*#__PURE__*/React.createElement("div", {
    key: sec.branch || 'main'
  }, sec.branch && !(sec.groups.length === 1 && sec.groups[0].name === sec.branch) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 12,
      letterSpacing: 3,
      color: unit.color,
      borderBottom: `1px solid ${unit.color}59`,
      paddingBottom: 5
    }
  }, sec.branch)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: narrow ? '1fr' : `repeat(${cols}, minmax(0, 1fr))`,
      gap: 16,
      alignItems: 'start'
    }
  }, sec.groups.map(g => {
    n += 1;
    return /*#__PURE__*/React.createElement(UnitGroupCard, {
      key: g.name,
      group: g,
      color: unit.color,
      n: n,
      narrow: narrow
    });
  }))))));
}
function UnitFoot({
  unit,
  narrow
}) {
  const others = (window.siteData.businessTree.units || []).filter(u => u.slug !== unit.slug);
  return /*#__PURE__*/React.createElement("div", {
    style: uPanel({
      background: uPal.paper,
      padding: narrow ? '40px 24px 56px' : '72px 56px 96px'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "/#contact",
    style: {
      padding: '14px 26px',
      background: unit.color,
      color: uPal.paper,
      textDecoration: 'none',
      fontFamily: uFont.jpSerif,
      fontSize: 14,
      letterSpacing: 3
    }
  }, "\u3053\u306E\u4E8B\u696D\u306B\u3064\u3044\u3066\u76F8\u8AC7\u3059\u308B \u2192"), /*#__PURE__*/React.createElement("a", {
    href: "/",
    style: {
      padding: '14px 26px',
      border: `1px solid ${uPal.ink}44`,
      color: uPal.ink,
      textDecoration: 'none',
      fontFamily: uFont.jpSerif,
      fontSize: 14,
      letterSpacing: 3
    }
  }, "Regional Lab \u3078\u623B\u308B")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: narrow ? 36 : 56,
      borderTop: `1px solid ${uPal.ink}22`,
      paddingTop: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 12.5,
      letterSpacing: 3,
      color: uPal.muted
    }
  }, "\u307B\u304B\u306E\u4E8B\u696D"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: narrow ? 14 : 24,
      marginTop: 14
    }
  }, others.map(u => /*#__PURE__*/React.createElement("a", {
    key: u.slug,
    href: u.site,
    style: {
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'baseline',
      gap: 8,
      fontFamily: uFont.jpAlt,
      fontSize: narrow ? 18 : 22,
      color: u.color,
      letterSpacing: '0.03em'
    }
  }, u.tag, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 11,
      letterSpacing: 2,
      color: uPal.muted
    }
  }, u.jp)))))));
}

// 取引実績（Re.Com）。誰と誰を繋いだのかを、両端に置いた二社で見せる。
function UnitWorksParty({
  party,
  unit,
  narrow
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: uPal.paper,
      padding: narrow ? '20px 18px 22px' : '30px 26px 32px',
      textAlign: 'center',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      width: '100%',
      height: 1,
      background: unit.color,
      opacity: 0.6
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 11.5,
      letterSpacing: 2.5,
      color: unit.color
    }
  }, party.role), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpAlt,
      fontSize: narrow ? 18 : 22,
      color: uPal.ink,
      letterSpacing: '0.04em',
      lineHeight: 1.5,
      marginTop: 10
    }
  }, party.name), party.note && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 12,
      lineHeight: 1.8,
      color: uPal.muted,
      marginTop: 8
    }
  }, party.note));
}
function UnitWorks({
  block,
  unit,
  narrow
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: uPanel({
      background: uPal.paper,
      padding: narrow ? '40px 24px 44px' : '84px 56px 88px'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(UnitHead, {
    title: block.title,
    lead: block.lead,
    color: unit.color,
    narrow: narrow
  }), block.items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.when,
    style: {
      background: uPal.paperDeep,
      padding: narrow ? '24px 20px 28px' : '38px 40px 42px',
      position: 'relative',
      marginBottom: narrow ? 16 : 22
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      width: '100%',
      height: 1,
      background: unit.color,
      opacity: 0.75
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.mono,
      fontSize: 12,
      letterSpacing: 3,
      color: unit.color
    }
  }, it.when), it.title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpAlt,
      fontSize: narrow ? 17 : 21,
      color: uPal.ink,
      letterSpacing: '0.04em',
      lineHeight: 1.6,
      margin: '10px 0 0',
      maxWidth: 760
    }
  }, it.title), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: narrow ? 22 : 30,
      display: 'grid',
      gridTemplateColumns: narrow ? '1fr' : '1fr 196px 1fr',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(UnitWorksParty, {
    party: it.from,
    unit: unit,
    narrow: narrow
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      alignSelf: 'stretch',
      minHeight: narrow ? 92 : 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: narrow ? '50%' : 0,
      right: narrow ? 'auto' : 0,
      top: narrow ? 0 : '50%',
      bottom: narrow ? 0 : 'auto',
      width: narrow ? 1 : 'auto',
      height: narrow ? 'auto' : 1,
      background: unit.color,
      opacity: 0.6
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      background: uPal.paperDeep,
      padding: narrow ? '8px 16px' : '10px 14px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontFamily: uFont.jpSerif,
      fontSize: 11,
      letterSpacing: 3,
      color: unit.color
    }
  }, it.viaRole), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginTop: 6,
      fontFamily: uFont.jpAlt,
      fontSize: narrow ? 15 : 16,
      color: uPal.ink,
      letterSpacing: '0.06em'
    }
  }, it.via))), /*#__PURE__*/React.createElement(UnitWorksParty, {
    party: it.to,
    unit: unit,
    narrow: narrow
  }))))));
}

// 当日の写真を横一列に並べ、指やトラックパッドで流して見せる帯。
// 高さをそろえて幅は写真まかせにしているので、縦長・横長が混ざっても切れない。
function UnitStrip({
  photos,
  alt,
  color,
  narrow,
  bg,
  height
}) {
  const ref = React.useRef(null);
  const [edge, setEdge] = React.useState({
    l: false,
    r: false
  });
  const shots = photos && photos.length ? photos : [null, null, null];
  const h = height || (narrow ? 168 : 232);
  // 帯が置かれている面の色。右端のぼかしと、余白の地色に使う
  const paper = bg || uPal.paper;
  const tile = paper === uPal.paper ? uPal.paperDeep : uPal.paper;
  const sync = React.useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({
      l: el.scrollLeft > 4,
      r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4
    });
  }, []);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    sync();
    el.addEventListener('scroll', sync, {
      passive: true
    });
    window.addEventListener('resize', sync);
    // 写真は遅れて届く。幅が変わったら矢印の出し入れをやり直す
    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(sync);
      ro.observe(el);
    }
    return () => {
      el.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
      if (ro) ro.disconnect();
    };
  }, [sync, photos]);
  const slide = dir => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({
      left: dir * Math.max(el.clientWidth * 0.8, 240),
      behavior: 'smooth'
    });
  };
  const arrow = (dir, on) => /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => slide(dir),
    "aria-label": dir < 0 ? '前の写真へ' : '次の写真へ',
    style: {
      width: 30,
      height: 30,
      padding: 0,
      cursor: on ? 'pointer' : 'default',
      background: 'transparent',
      border: `1px solid ${color}${on ? '80' : '26'}`,
      color: color,
      opacity: on ? 1 : 0.35,
      transition: 'opacity 200ms ease, border-color 200ms ease',
      fontFamily: uFont.jpSerif,
      fontSize: 13,
      lineHeight: 1
    }
  }, dir < 0 ? '←' : '→');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: narrow ? 12 : 16,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: "sai-strip",
    style: {
      display: 'flex',
      gap: narrow ? 8 : 12,
      overflowX: 'auto',
      overflowY: 'hidden',
      scrollSnapType: 'x proximity',
      WebkitOverflowScrolling: 'touch',
      paddingBottom: 10
    }
  }, shots.map((src, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: '0 0 auto',
      height: h,
      scrollSnapAlign: 'start',
      background: tile,
      overflow: 'hidden',
      border: src ? 'none' : `1px dashed ${color}40`,
      width: src ? 'auto' : Math.round(h * 4 / 3),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: uAsset(src),
    alt: alt,
    loading: "lazy",
    onLoad: sync,
    style: {
      height: '100%',
      width: 'auto',
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 11.5,
      letterSpacing: 2,
      color: uPal.muted
    }
  }, "\u5199\u771F\u3092\u6E96\u5099\u4E2D")))), edge.r && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      right: 0,
      top: 0,
      width: narrow ? 28 : 44,
      height: h,
      pointerEvents: 'none',
      background: `linear-gradient(to right, ${paper}00, ${paper})`
    }
  }), (edge.l || edge.r) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      justifyContent: 'flex-end',
      marginTop: 2
    }
  }, arrow(-1, edge.l), arrow(1, edge.r)));
}

// 柱となるイベントの記録。回ごとの写真で、その場の空気を見せる
function UnitSeries({
  block,
  unit,
  narrow
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: uPanel({
      background: uPal.paper,
      padding: narrow ? '40px 24px 44px' : '84px 56px 88px'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("style", null, `
          .sai-strip { scrollbar-width: thin; scrollbar-color: ${unit.color}66 transparent; }
          .sai-strip::-webkit-scrollbar { height: 6px; }
          .sai-strip::-webkit-scrollbar-track { background: transparent; }
          .sai-strip::-webkit-scrollbar-thumb { background: ${unit.color}66; }
        `), /*#__PURE__*/React.createElement(UnitHead, {
    title: block.title,
    lead: block.lead,
    color: unit.color,
    narrow: narrow
  }), block.items.map((s, si) => /*#__PURE__*/React.createElement("div", {
    key: s.name,
    style: {
      marginTop: si === 0 ? 0 : narrow ? 44 : 72
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: `1px solid ${unit.color}`,
      paddingBottom: narrow ? 12 : 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpAlt,
      fontSize: narrow ? 19 : 25,
      color: uPal.ink,
      letterSpacing: '0.05em',
      lineHeight: 1.5
    }
  }, s.name), s.note && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '10px 0 0',
      maxWidth: 760,
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 13 : 13.5,
      lineHeight: 1.95,
      color: uPal.muted
    }
  }, s.note)), s.editions.map(ed => /*#__PURE__*/React.createElement("div", {
    key: ed.no,
    style: {
      marginTop: narrow ? 26 : 36
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: narrow ? 12 : 18,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: uFont.jpAlt,
      fontSize: narrow ? 16 : 18,
      color: unit.color,
      letterSpacing: '0.08em'
    }
  }, ed.no), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: uFont.mono,
      fontSize: 12,
      letterSpacing: 2.5,
      color: uPal.muted
    }
  }, ed.when), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 12.5 : 13.5,
      color: uPal.ink,
      letterSpacing: '0.04em'
    }
  }, ed.place)), /*#__PURE__*/React.createElement(UnitStrip, {
    photos: ed.photos,
    alt: `${s.name} ${ed.no}`,
    color: unit.color,
    narrow: narrow
  }), ed.body && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: (narrow ? 12 : 16) + 'px 0 0',
      maxWidth: 820,
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 13 : 13.5,
      lineHeight: 1.95,
      color: uPal.ink
    }
  }, ed.body)))))));
}

// 拠点ごとの様子。開催の記録と同じ帯を、回ではなく建物ごとに並べる。
function UnitPlaces({
  block,
  unit,
  narrow
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: uPanel({
      background: uPal.paper,
      padding: narrow ? '40px 24px 44px' : '84px 56px 88px'
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1040,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("style", null, `
          .sai-strip { scrollbar-width: thin; scrollbar-color: ${unit.color}66 transparent; }
          .sai-strip::-webkit-scrollbar { height: 6px; }
          .sai-strip::-webkit-scrollbar-track { background: transparent; }
          .sai-strip::-webkit-scrollbar-thumb { background: ${unit.color}66; }
        `), /*#__PURE__*/React.createElement(UnitHead, {
    title: block.title,
    lead: block.lead,
    color: unit.color,
    narrow: narrow
  }), block.items.map((p, pi) => /*#__PURE__*/React.createElement("div", {
    key: p.name,
    style: {
      marginTop: pi === 0 ? 0 : narrow ? 44 : 72
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: `1px solid ${unit.color}`,
      paddingBottom: narrow ? 12 : 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: narrow ? 10 : 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: uFont.jpAlt,
      fontSize: narrow ? 19 : 25,
      color: uPal.ink,
      letterSpacing: '0.05em',
      lineHeight: 1.5
    }
  }, p.name), p.state && /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '3px 9px',
      background: unit.color,
      color: uPal.paper,
      fontFamily: uFont.jpSerif,
      fontSize: 10.5,
      letterSpacing: 2
    }
  }, p.state)), p.where && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: uFont.jpSerif,
      fontSize: 11.5,
      color: uPal.muted,
      margin: '6px 0 0',
      letterSpacing: 1
    }
  }, p.where), p.note && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '10px 0 0',
      maxWidth: 760,
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 13 : 13.5,
      lineHeight: 1.95,
      color: uPal.muted
    }
  }, p.note)), /*#__PURE__*/React.createElement(UnitStrip, {
    photos: p.photos,
    alt: p.name,
    color: unit.color,
    narrow: narrow
  }), p.body && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: (narrow ? 12 : 16) + 'px 0 0',
      maxWidth: 820,
      fontFamily: uFont.jpSerif,
      fontSize: narrow ? 13 : 13.5,
      lineHeight: 1.95,
      color: uPal.ink
    }
  }, uFlow(p.body, narrow))))));
}
function UnitBlock({
  block,
  unit,
  narrow
}) {
  if (block.type === 'choice') return /*#__PURE__*/React.createElement(UnitChoice, {
    block: block,
    unit: unit,
    narrow: narrow
  });
  if (block.type === 'tiers') return /*#__PURE__*/React.createElement(UnitTiers, {
    block: block,
    unit: unit,
    narrow: narrow
  });
  if (block.type === 'pyramid') return /*#__PURE__*/React.createElement(UnitPyramid, {
    block: block,
    unit: unit,
    narrow: narrow
  });
  if (block.type === 'price') return /*#__PURE__*/React.createElement(UnitPrice, {
    block: block,
    unit: unit,
    narrow: narrow
  });
  if (block.type === 'gallery') return /*#__PURE__*/React.createElement(UnitGallery, {
    block: block,
    unit: unit,
    narrow: narrow
  });
  if (block.type === 'map') return /*#__PURE__*/React.createElement(UnitMap, {
    block: block,
    unit: unit,
    narrow: narrow
  });
  if (block.type === 'craft') return /*#__PURE__*/React.createElement(UnitCraft, {
    block: block,
    unit: unit,
    narrow: narrow
  });
  if (block.type === 'roadmap') return /*#__PURE__*/React.createElement(UnitRoadmap, {
    block: block,
    unit: unit,
    narrow: narrow
  });
  if (block.type === 'works') return /*#__PURE__*/React.createElement(UnitWorks, {
    block: block,
    unit: unit,
    narrow: narrow
  });
  if (block.type === 'series') return /*#__PURE__*/React.createElement(UnitSeries, {
    block: block,
    unit: unit,
    narrow: narrow
  });
  if (block.type === 'places') return /*#__PURE__*/React.createElement(UnitPlaces, {
    block: block,
    unit: unit,
    narrow: narrow
  });
  return null;
}
function UnitSite() {
  const unit = uUnit();
  const narrow = uNarrow();
  if (!unit) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 56,
        fontFamily: uFont.jpSerif,
        color: uPal.ink,
        background: uPal.paper,
        minHeight: '100vh'
      }
    }, /*#__PURE__*/React.createElement("p", null, "\u4E8B\u696D\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002"), /*#__PURE__*/React.createElement("a", {
      href: "/",
      style: {
        color: uPal.ink
      }
    }, "Regional Lab \u3078\u623B\u308B"));
  }
  const card = uCard(unit.tag);
  const onPhoto = saiBackdropOn();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: onPhoto ? 'transparent' : uPal.paper,
      minHeight: '100vh',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(Backdrop, null), unit.pattern === 'asanoha' && /*#__PURE__*/React.createElement(UnitPattern, {
    color: unit.color
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      ...saiVars(false),
      color: 'var(--sai-ink)'
    }
  }, /*#__PURE__*/React.createElement(UnitBar, {
    unit: unit,
    narrow: narrow
  }), /*#__PURE__*/React.createElement(UnitHero, {
    unit: unit,
    card: card,
    narrow: narrow
  }), /*#__PURE__*/React.createElement(UnitMission, {
    unit: unit,
    narrow: narrow
  }), (unit.blocks || []).map((b, i) => /*#__PURE__*/React.createElement(UnitBlock, {
    key: b.type + i,
    block: b,
    unit: unit,
    narrow: narrow
  })), /*#__PURE__*/React.createElement(UnitBody, {
    unit: unit,
    narrow: narrow
  }), /*#__PURE__*/React.createElement(UnitFoot, {
    unit: unit,
    narrow: narrow
  })));
}
uApplyPhotos(uUnit());
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(UnitSite));
