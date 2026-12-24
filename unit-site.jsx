// 事業専用サイト — /re-event/ などで開く、一つの事業だけのページ。
// 本体サイトと同じ台本（site-data.jsx）と同じ背景写真レイヤー（backdrop.jsx）を使う。
// どの事業かは住所（/re-nova/ の re-nova）で決める。CSP の都合で、
// ページごとの読み分けに埋め込みスクリプトは使えないため。

const uPal = { paper: '#f1ead8', paperDeep: '#e6dcc0', ink: '#1f1a14', muted: '#766a52' };
const uFont = {
  jpSerif: '"Zen Old Mincho", "Noto Serif JP", serif',
  jpAlt: '"Shippori Mincho", "Noto Serif JP", serif',
  enSerif: '"Cormorant Garamond", serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};

function uSlug() {
  return (window.location.pathname.split('/').filter(Boolean)[0] || '').toLowerCase();
}

function uUnit() {
  const units = (window.siteData.businessTree.units || []);
  const slug = uSlug();
  return units.find((u) => u.slug === slug) || null;
}

// ホームの札に書いてある合言葉。事業サイトの頭でも使う。
function uCard(tag) {
  return (window.siteData.business || []).find((b) => b.tag === tag) || {};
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
  [window.siteDataJa, window.siteDataEn].forEach((d) => {
    if (d && d.backdrop) d.backdrop = Object.assign({}, d.backdrop, { photos: unit.photos.map(uAsset) });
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
  groups.forEach((g) => {
    const last = out[out.length - 1];
    if (last && last.branch === (g.branch || '')) last.groups.push(g);
    else out.push({ branch: g.branch || '', groups: [g] });
  });
  return out;
}

// 和紙の面。背景写真の上でも本文が読めるよう、文字色の組をここで和紙側に戻す。
function uPanel(extra) {
  return Object.assign({ ...saiVars(true), color: 'var(--sai-ink)', textShadow: 'none' }, extra || {});
}

function UnitBar({ unit, narrow }) {
  const onPhoto = saiBackdropOn();
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 20,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: narrow ? '10px 16px' : '14px 24px',
      background: onPhoto ? 'rgba(16, 13, 8, 0.55)' : uPal.paper,
      borderBottom: `1px solid ${saiLine(uPal.ink, '22')}`,
      backdropFilter: onPhoto ? 'blur(6px)' : undefined,
    }}>
      <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
        <img src="/assets/logo-regionallab.png" alt="" style={{ width: 34, height: 34, borderRadius: 17, objectFit: 'cover', display: 'block' }} />
        <span style={{ fontFamily: uFont.jpSerif, fontSize: 15, color: saiOnPhoto(uPal.ink), textShadow: saiShadow(), letterSpacing: '0.04em' }}>Regional Lab</span>
      </a>
      <a href="/#business" style={{
        fontFamily: uFont.jpSerif, fontSize: 12.5, letterSpacing: 2,
        color: saiOnPhoto(unit.color), textShadow: saiShadow(),
        textDecoration: 'none', border: `1px solid ${saiLine(unit.color, '66')}`, padding: '8px 14px',
      }}>← 事業概要へ</a>
    </div>
  );
}

// 頭。背景写真の上に、事業名と主旨の一文だけを置く。
function UnitHero({ unit, card, narrow }) {
  const onPhoto = saiBackdropOn();
  return (
    <div style={{
      background: onPhoto ? 'transparent' : unit.color,
      color: onPhoto ? undefined : uPal.paper,
      padding: narrow ? '56px 24px 64px' : '140px 56px 150px',
      position: 'relative',
    }}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>
        <div style={{
          fontFamily: uFont.mono, fontSize: 10.5, letterSpacing: 4,
          color: onPhoto ? saiOnPhoto(uPal.muted) : undefined, opacity: onPhoto ? 0.95 : 0.75, textShadow: saiShadow(),
        }}>REGIONAL LAB / BUSINESS</div>
        <h1 style={{
          fontFamily: uFont.jpAlt, fontWeight: 400, margin: narrow ? '14px 0 0' : '18px 0 0',
          fontSize: narrow ? 46 : 96, letterSpacing: '0.03em', lineHeight: 1.1,
          color: onPhoto ? saiOnPhoto(unit.color) : undefined, textShadow: saiShadow(),
        }}>{unit.tag}</h1>
        <div style={{
          fontFamily: uFont.jpSerif, fontSize: narrow ? 14 : 18, letterSpacing: 5, marginTop: 10,
          color: onPhoto ? saiOnPhoto(uPal.ink) : undefined, opacity: onPhoto ? 1 : 0.9, textShadow: saiShadow(),
        }}>{unit.jp}</div>
        {card.key && (
          <div style={{
            display: 'inline-block', marginTop: narrow ? 22 : 30,
            border: `1px solid ${onPhoto ? saiLine(uPal.ink, '99') : uPal.paper + '99'}`,
            padding: narrow ? '8px 14px' : '10px 18px',
            fontFamily: uFont.jpSerif, fontSize: narrow ? 13 : 15, letterSpacing: 3,
            color: onPhoto ? saiOnPhoto(uPal.ink) : undefined, textShadow: saiShadow(),
            background: onPhoto ? 'rgba(16, 13, 8, 0.35)' : undefined,
          }}>「{card.key}」</div>
        )}
        {unit.mission && unit.mission.lead && (
          <p style={{
            margin: narrow ? '24px 0 0' : '34px 0 0', maxWidth: 820,
            fontFamily: uFont.jpAlt, fontSize: narrow ? 21 : 34, lineHeight: 1.75, letterSpacing: '0.04em',
            color: onPhoto ? saiOnPhoto(uPal.ink) : undefined, textShadow: saiShadow(),
          }}>{unit.mission.lead}</p>
        )}
      </div>
    </div>
  );
}

// 帯の見出し。和紙の面の中で使う。
function UnitHead({ en, title, lead, color, narrow }) {
  return (
    <div style={{ marginBottom: narrow ? 22 : 32 }}>
      {en && <div style={{ fontFamily: uFont.mono, fontSize: 10, letterSpacing: 4, color: uPal.muted }}>{en}</div>}
      <h2 style={{
        fontFamily: uFont.jpSerif, fontWeight: 400, margin: '10px 0 0',
        fontSize: narrow ? 24 : 34, color: uPal.ink, letterSpacing: '0.06em',
      }}>{title}</h2>
      {lead && (
        <p style={{
          margin: '12px 0 0', maxWidth: 760,
          fontFamily: uFont.jpSerif, fontSize: narrow ? 13.5 : 14.5, lineHeight: 2, color: uPal.muted,
        }}>{lead}</p>
      )}
      <div style={{ width: 46, height: 2, background: color, marginTop: narrow ? 16 : 22 }} />
    </div>
  );
}

// 活動の目的と思い。事業の中身を見る前に、何のためにやっているかを置く。
function UnitMission({ unit, narrow }) {
  const m = unit.mission;
  if (!m || !m.body || !m.body.length) return null;
  return (
    <div style={uPanel({ background: uPal.paper, padding: narrow ? '40px 24px 44px' : '84px 56px 88px' })}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>
        <div style={{ fontFamily: uFont.mono, fontSize: 10, letterSpacing: 4, color: uPal.muted }}>MISSION</div>
        <div style={{
          marginTop: narrow ? 18 : 26, borderLeft: `3px solid ${unit.color}`,
          paddingLeft: narrow ? 18 : 30, maxWidth: 820,
        }}>
          {m.body.map((line) => (
            <p key={line} style={{
              margin: '0 0 ' + (narrow ? 14 : 18) + 'px',
              fontFamily: uFont.jpSerif, fontSize: narrow ? 15 : 19,
              lineHeight: narrow ? 2.05 : 2.2, color: uPal.ink,
            }}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

// 二つの入口（Re.Event）。どちらの用で来たのかを、最初に選んでもらう。
function UnitChoice({ block, unit, narrow }) {
  return (
    <div style={uPanel({ background: uPal.paperDeep, padding: narrow ? '40px 24px 44px' : '84px 56px 88px' })}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>
        <UnitHead en="TWO WAYS IN" title={block.title} lead={block.lead} color={unit.color} narrow={narrow} />
        <div style={{ display: 'grid', gridTemplateColumns: narrow ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: narrow ? 14 : 22 }}>
          {block.items.map((it) => {
            const g = (unit.groups || []).find((x) => x.name === it.tag);
            return (
              <div key={it.tag} style={{ background: uPal.paper, borderTop: `3px solid ${unit.color}`, padding: narrow ? '20px 18px 22px' : '30px 28px 32px' }}>
                <div style={{ fontFamily: uFont.jpSerif, fontSize: 11, letterSpacing: 2, color: unit.color }}>{it.to}</div>
                <div style={{ fontFamily: uFont.jpAlt, fontSize: narrow ? 28 : 36, color: uPal.ink, letterSpacing: '0.03em', marginTop: 8 }}>{it.tag}</div>
                <div style={{ fontFamily: uFont.jpSerif, fontSize: 12.5, letterSpacing: 3, color: uPal.muted, marginTop: 4 }}>{it.jp}</div>
                <p style={{ margin: '16px 0 0', fontFamily: uFont.jpSerif, fontSize: narrow ? 13.5 : 14, lineHeight: 2, color: uPal.ink }}>{it.body}</p>
                {g && (
                  <ul style={{ listStyle: 'none', margin: '18px 0 0', padding: 0 }}>
                    {g.items.map((x, i) => (
                      <li key={x} style={{
                        fontFamily: uFont.jpSerif, fontSize: 13, lineHeight: 1.8, color: uPal.ink,
                        padding: '8px 0', borderTop: i === 0 ? `1px solid ${uPal.ink}1f` : `1px solid ${uPal.ink}14`,
                        display: 'flex', gap: 10,
                      }}>
                        <span style={{ color: unit.color }}>—</span>{x}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// 三つのクラス（Re.Lab）。右へ行くほど上がる階段で見せる。
function UnitTiers({ block, unit, narrow }) {
  return (
    <div style={uPanel({ background: uPal.paperDeep, padding: narrow ? '40px 24px 44px' : '84px 56px 88px' })}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>
        <UnitHead en="CLASSES" title={block.title} lead={block.lead} color={unit.color} narrow={narrow} />
        <div style={{ display: 'grid', gridTemplateColumns: narrow ? '1fr' : 'repeat(3, minmax(0, 1fr))', gap: narrow ? 14 : 18, alignItems: 'start' }}>
          {block.items.map((it, i) => {
            // 台本のグループ名は日本語（グロース）と英語（Growth）の両方があるので、どちらでも拾う
            const g = (unit.groups || []).find((x) => x.name.toLowerCase() === it.name.toLowerCase() || x.name === it.jp);
            const top = narrow ? 0 : (2 - i) * 26;
            const strong = i === 2;
            return (
              <div key={it.name} style={{
                marginTop: top, background: strong ? unit.color : uPal.paper,
                color: strong ? uPal.paper : uPal.ink,
                border: `1px solid ${strong ? unit.color : uPal.ink + '22'}`,
                padding: narrow ? '20px 18px 22px' : '26px 24px 28px',
              }}>
                <div style={{ fontFamily: uFont.mono, fontSize: 10, letterSpacing: 3, opacity: 0.8 }}>{it.name}</div>
                <div style={{ fontFamily: uFont.jpAlt, fontSize: narrow ? 22 : 26, letterSpacing: '0.04em', marginTop: 6 }}>{it.jp}</div>
                <div style={{
                  display: 'inline-block', marginTop: 10, padding: '4px 10px',
                  border: `1px solid ${strong ? 'rgba(241,234,216,0.6)' : unit.color + '66'}`,
                  color: strong ? uPal.paper : unit.color,
                  fontFamily: uFont.jpSerif, fontSize: 11, letterSpacing: 2,
                }}>{it.cond}</div>
                <p style={{ margin: '14px 0 0', fontFamily: uFont.jpSerif, fontSize: 13, lineHeight: 1.95, opacity: strong ? 0.95 : 1 }}>{it.body}</p>
                {g && (
                  <ul style={{ listStyle: 'none', margin: '16px 0 0', padding: 0 }}>
                    {g.items.map((x) => (
                      <li key={x} style={{
                        fontFamily: uFont.jpSerif, fontSize: 12.5, lineHeight: 1.75, padding: '7px 0',
                        borderTop: `1px solid ${strong ? 'rgba(241,234,216,0.28)' : uPal.ink + '14'}`,
                        opacity: strong ? 0.95 : 1,
                      }}>{x}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// 料金（Re.Lab）
function UnitPrice({ block, unit, narrow }) {
  return (
    <div style={uPanel({ background: uPal.paper, padding: narrow ? '40px 24px 44px' : '84px 56px 88px' })}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>
        <UnitHead en="PRICE" title={block.title} lead={block.lead} color={unit.color} narrow={narrow} />
        <div style={{ display: 'grid', gridTemplateColumns: narrow ? '1fr' : 'repeat(3, minmax(0, 1fr))', gap: narrow ? 12 : 18 }}>
          {block.items.map((it) => (
            <div key={it.term} style={{ border: `1px solid ${uPal.ink}22`, padding: narrow ? '18px 18px 20px' : '26px 24px 28px' }}>
              <div style={{ fontFamily: uFont.jpSerif, fontSize: 13, letterSpacing: 3, color: uPal.muted }}>{it.term}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 10 }}>
                <span style={{ fontFamily: uFont.enSerif, fontSize: narrow ? 36 : 46, color: unit.color, lineHeight: 1 }}>¥{it.monthly}</span>
                <span style={{ fontFamily: uFont.jpSerif, fontSize: 12, color: uPal.muted }}>／月</span>
              </div>
              <div style={{ marginTop: 10, fontFamily: uFont.jpSerif, fontSize: 12, color: uPal.muted }}>
                総額 ¥{it.total}
              </div>
            </div>
          ))}
        </div>
        {block.note && (
          <p style={{ margin: narrow ? '20px 0 0' : '28px 0 0', maxWidth: 820, fontFamily: uFont.jpSerif, fontSize: 12.5, lineHeight: 2, color: uPal.muted }}>
            {block.note}
          </p>
        )}
      </div>
    </div>
  );
}

// これまでのイベント（Re.Event）。本体サイトと同じ events の記録を使う。
function UnitGallery({ block, unit, narrow }) {
  // 本体サイトの「歩み」と同じ記録を使う
  const rows = window.siteData.timeline || [];
  if (!rows.length) return null;
  return (
    <div style={uPanel({ background: uPal.paper, padding: narrow ? '40px 24px 44px' : '84px 56px 88px' })}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>
        <UnitHead en="TRACK RECORD" title={block.title} lead={block.lead} color={unit.color} narrow={narrow} />
        <div style={{
          display: 'grid',
          gridTemplateColumns: narrow ? 'repeat(2, minmax(0, 1fr))' : 'repeat(4, minmax(0, 1fr))',
          gap: narrow ? 10 : 16,
        }}>
          {rows.map((r) => (
            <div key={r[0] + r[1]} style={{ background: uPal.paperDeep, minWidth: 0 }}>
              {/* 告知の絵は縦長のものが多い。切らずに全体を見せる */}
              <div style={{ width: '100%', aspectRatio: '3/4', overflow: 'hidden', background: uPal.ink + '0d' }}>
                <img src={uAsset(r[3])} alt={r[1]} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
              </div>
              <div style={{ padding: narrow ? '10px 10px 12px' : '12px 14px 14px' }}>
                <div style={{ fontFamily: uFont.mono, fontSize: 10, letterSpacing: 2, color: unit.color }}>{r[0]}</div>
                <div style={{ fontFamily: uFont.jpSerif, fontSize: narrow ? 12.5 : 13.5, lineHeight: 1.6, color: uPal.ink, marginTop: 5 }}>{r[1]}</div>
                <div style={{ fontFamily: uFont.jpSerif, fontSize: 11, color: uPal.muted, marginTop: 4 }}>{r[2]}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 日本列島の略図。海岸線の正確さではなく、どこに居るかが分かることを目的にしている。
// 点の位置は実際の緯度経度（経度128〜146度、緯度45.5〜30.5度）を当てはめている。
function UnitJapan({ points, labels, color, size, paper }) {
  const s = size || 460;
  const ink = 'currentColor';
  const jp = window.SAI_JAPAN;
  if (!jp) return null;
  const fr = jp.frame || [60, 60, 940, 940];
  const lb = jp.locatorBox || [90, 90, 230, 230];
  const lr = jp.locatorRect;
  const grid = jp.grid || { x: [], y: [] };
  // 海岸線は細い輪郭で見せる。地を濃く塗らないのは、拠点の印を主役にするため。
  const land = { fill: ink, fillOpacity: 0.06, stroke: ink, strokeOpacity: 0.5, strokeWidth: 1.1, strokeLinejoin: 'round' };
  return (
    <svg viewBox="0 0 1000 1000" width={s} height={s} role="img" aria-label="拠点の位置図（東日本）" style={{ display: 'block', maxWidth: '100%' }}>
      <defs>
        <clipPath id="sai-japan-frame">
          <rect x={fr[0]} y={fr[1]} width={fr[2] - fr[0]} height={fr[3] - fr[1]} />
        </clipPath>
      </defs>

      {/* 経緯線と海岸線は、枠の内側だけに出す */}
      <g clipPath="url(#sai-japan-frame)">
        <g stroke={ink} fill="none" strokeOpacity="0.055" strokeWidth="1">
          {grid.x.map((x) => <line key={'gx' + x} x1={x} y1={fr[1]} x2={x} y2={fr[3]} />)}
          {grid.y.map((y) => <line key={'gy' + y} x1={fr[0]} y1={y} x2={fr[2]} y2={y} />)}
        </g>
        <path d={jp.east} {...land} />
      </g>

      {/* 枠と、四隅の爪 */}
      <g stroke={ink} fill="none">
        <rect x={fr[0]} y={fr[1]} width={fr[2] - fr[0]} height={fr[3] - fr[1]} strokeOpacity="0.16" strokeWidth="1" />
        <g strokeOpacity="0.3" strokeWidth="1.4">
          <path d={`M${fr[0]} ${fr[1] + 36} V${fr[1]} H${fr[0] + 36}`} />
          <path d={`M${fr[2] - 36} ${fr[1]} H${fr[2]} V${fr[1] + 36}`} />
          <path d={`M${fr[2]} ${fr[3] - 36} V${fr[3]} H${fr[2] - 36}`} />
          <path d={`M${fr[0] + 36} ${fr[3]} H${fr[0]} V${fr[3] - 36}`} />
        </g>
      </g>

      {/* 左上の小さな全国図。いま見ているのが日本のどこかを示す */}
      {jp.locator && (
        <g>
          <rect x={lb[0] - 14} y={lb[1] - 14} width={lb[2] - lb[0] + 28} height={lb[3] - lb[1] + 28}
            fill={paper || 'none'} fillOpacity={paper ? 0.92 : 0} stroke={ink} strokeOpacity="0.18" strokeWidth="1" />
          <path d={jp.locator} fill={ink} fillOpacity="0.1" stroke={ink} strokeOpacity="0.32" strokeWidth="0.8" />
          {lr && <rect x={lr[0]} y={lr[1]} width={lr[2]} height={lr[3]} fill="none" stroke={color} strokeWidth="2" opacity="0.85" />}
          <text x={lb[0] - 14} y={lb[3] + 32} fill={ink} opacity="0.4"
            style={{ fontFamily: '"Zen Old Mincho", serif', fontSize: 17, letterSpacing: 2 }}>拡大している範囲</text>
        </g>
      )}

      {/* 地名への引き出し線 */}
      {(labels || []).map((l) => (
        l.lx == null ? null : (
          <line key={'l-' + l.text} x1={l.lx * 1000} y1={l.ly * 1000} x2={l.x * 1000} y2={l.y * 1000 - 8}
            stroke={ink} strokeOpacity="0.3" strokeWidth="1" />
        )
      ))}
      {(labels || []).map((l) => (
        <text key={l.text} x={l.x * 1000} y={l.y * 1000}
          textAnchor={l.anchor || 'start'} fill={ink} opacity="0.72"
          style={{ fontFamily: '"Zen Old Mincho", serif', fontSize: 24, letterSpacing: 4 }}>{l.text}</text>
      ))}

      {points.map((p) => {
        const cx = p.mx * 1000;
        const cy = p.my * 1000;
        const akiya = p.kind === 'akiya';
        return (
          <g key={p.name}>
            {akiya && <circle cx={cx} cy={cy} r="17" fill="none" stroke={color} strokeWidth="1.3" opacity="0.6" />}
            <circle cx={cx} cy={cy} r={akiya ? 6.5 : 5} fill={akiya ? color : ink} opacity={akiya ? 1 : 0.65} />
          </g>
        );
      })}
    </svg>
  );
}

// 拠点と、いま（Re.Nova）
function UnitMap({ block, unit, narrow }) {
  const akiya = block.points.filter((p) => p.kind === 'akiya');
  const area = block.points.filter((p) => p.kind !== 'akiya');
  const Row = ({ p }) => (
    <div style={{
      display: 'grid', gridTemplateColumns: narrow ? '1fr' : '150px 1fr', gap: narrow ? 6 : 20,
      padding: narrow ? '14px 0' : '18px 0', borderTop: `1px solid ${uPal.ink}1f`,
    }}>
      <div>
        <div style={{ fontFamily: uFont.jpAlt, fontSize: narrow ? 18 : 20, color: uPal.ink, letterSpacing: '0.04em' }}>{p.name}</div>
        <div style={{ fontFamily: uFont.jpSerif, fontSize: 11, color: uPal.muted, marginTop: 3 }}>{p.pref}</div>
      </div>
      <div>
        <span style={{
          display: 'inline-block', padding: '3px 9px', marginBottom: 8,
          background: p.kind === 'akiya' ? unit.color : 'transparent',
          color: p.kind === 'akiya' ? uPal.paper : unit.color,
          border: `1px solid ${unit.color}${p.kind === 'akiya' ? '' : '66'}`,
          fontFamily: uFont.jpSerif, fontSize: 10.5, letterSpacing: 2,
        }}>{p.state}</span>
        <p style={{ margin: 0, fontFamily: uFont.jpSerif, fontSize: narrow ? 13 : 13.5, lineHeight: 1.95, color: uPal.ink }}>{p.body}</p>
      </div>
    </div>
  );
  return (
    <div style={uPanel({ background: uPal.paperDeep, padding: narrow ? '40px 24px 44px' : '84px 56px 88px' })}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>
        <UnitHead en="WHERE WE ARE" title={block.title} lead={block.lead} color={unit.color} narrow={narrow} />
        <div style={{ display: 'grid', gridTemplateColumns: narrow ? '1fr' : '420px 1fr', gap: narrow ? 20 : 44, alignItems: 'start' }}>
          <div style={{ color: uPal.ink }}>
            <UnitJapan points={block.points} labels={block.labels} color={unit.color} paper={uPal.paper} size={narrow ? 320 : 440} />
            <div style={{ display: 'flex', gap: 18, marginTop: 10, flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: uFont.jpSerif, fontSize: 11, letterSpacing: 1.5, color: uPal.muted }}>
                <span style={{ width: 7, height: 7, borderRadius: 4, background: unit.color, display: 'inline-block', boxShadow: `0 0 0 4px ${unit.color}33` }} />空き家の案件
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: uFont.jpSerif, fontSize: 11, letterSpacing: 1.5, color: uPal.muted }}>
                <span style={{ width: 5, height: 5, borderRadius: 3, background: uPal.ink, opacity: 0.6, display: 'inline-block' }} />活動している地域
              </span>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: uFont.jpSerif, fontSize: 12, letterSpacing: 3, color: unit.color, marginBottom: 6 }}>空き家の案件</div>
            {akiya.map((p) => <Row key={p.name} p={p} />)}
            <div style={{ fontFamily: uFont.jpSerif, fontSize: 12, letterSpacing: 3, color: uPal.muted, margin: '26px 0 6px' }}>活動している地域</div>
            {area.map((p) => <Row key={p.name} p={p} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

function UnitGroupCard({ group, color, n, narrow }) {
  return (
    <div style={{ background: uPal.paper, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
      <div style={{
        background: color, color: uPal.paper, padding: '10px 14px',
        display: 'flex', alignItems: 'baseline', gap: 10,
      }}>
        <span style={{ fontFamily: uFont.mono, fontSize: 10, letterSpacing: 2, opacity: 0.8 }}>
          {(n < 10 ? '0' : '') + n}
        </span>
        <span style={{ fontFamily: uFont.jpSerif, fontSize: narrow ? 14 : 15, letterSpacing: 2 }}>{group.name}</span>
      </div>
      <ul style={{ listStyle: 'none', margin: 0, padding: '2px 14px 6px', background: color + '0f' }}>
        {group.items.map((it, i) => (
          <li key={it} style={{
            fontFamily: uFont.jpSerif, fontSize: narrow ? 13 : 13.5, lineHeight: 1.85, color: uPal.ink,
            padding: '9px 0', borderTop: i === 0 ? 'none' : `1px solid ${uPal.ink}1f`,
          }}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

function UnitBody({ unit, narrow }) {
  // 上の帯で見せたグループは、ここでは繰り返さない
  const covered = [];
  (unit.blocks || []).forEach((b) => (b.coverGroups || []).forEach((n) => covered.push(n.toLowerCase())));
  const groups = (unit.groups || []).filter((g) => covered.indexOf(g.name.toLowerCase()) === -1);
  if (!groups.length) return null;

  const sections = uSections(groups);
  const cols = Math.min(Math.max.apply(null, sections.map((sec) => sec.groups.length)), 3);
  let n = 0;
  return (
    <div style={uPanel({ background: uPal.paperDeep, padding: narrow ? '36px 24px 44px' : '72px 56px 88px' })}>
      <div style={{ maxWidth: 1040, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: narrow ? 26 : 34 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
          <h2 style={{ fontFamily: uFont.jpSerif, fontWeight: 400, margin: 0, fontSize: narrow ? 24 : 34, color: uPal.ink, letterSpacing: '0.06em' }}>
            事業の中身
          </h2>
          <span style={{ fontFamily: uFont.mono, fontSize: 10, letterSpacing: 3, color: uPal.muted }}>
            {groups.length} 領域
          </span>
        </div>
        {sections.map((sec) => (
          <div key={sec.branch || 'main'}>
            {sec.branch && !(sec.groups.length === 1 && sec.groups[0].name === sec.branch) && (
              <div style={{ marginBottom: 12 }}>
                <span style={{
                  fontFamily: uFont.mono, fontSize: 10, letterSpacing: 3,
                  color: uPal.paper, background: unit.color, padding: '4px 12px',
                }}>{sec.branch}</span>
              </div>
            )}
            <div style={{
              display: 'grid',
              gridTemplateColumns: narrow ? '1fr' : `repeat(${cols}, minmax(0, 1fr))`,
              gap: 16, alignItems: 'start',
            }}>
              {sec.groups.map((g) => {
                n += 1;
                return <UnitGroupCard key={g.name} group={g} color={unit.color} n={n} narrow={narrow} />;
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function UnitFoot({ unit, narrow }) {
  const others = (window.siteData.businessTree.units || []).filter((u) => u.slug !== unit.slug);
  return (
    <div style={uPanel({ background: uPal.paper, padding: narrow ? '40px 24px 56px' : '72px 56px 96px' })}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <a href="/#contact" style={{
            padding: '14px 26px', background: unit.color, color: uPal.paper, textDecoration: 'none',
            fontFamily: uFont.jpSerif, fontSize: 14, letterSpacing: 3,
          }}>この事業について相談する →</a>
          <a href="/" style={{
            padding: '14px 26px', border: `1px solid ${uPal.ink}44`, color: uPal.ink, textDecoration: 'none',
            fontFamily: uFont.jpSerif, fontSize: 14, letterSpacing: 3,
          }}>Regional Lab へ戻る</a>
        </div>

        <div style={{ marginTop: narrow ? 36 : 56, borderTop: `1px solid ${uPal.ink}22`, paddingTop: 22 }}>
          <div style={{ fontFamily: uFont.mono, fontSize: 10, letterSpacing: 3, color: uPal.muted }}>OTHER BUSINESSES</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: narrow ? 14 : 24, marginTop: 14 }}>
            {others.map((u) => (
              <a key={u.slug} href={u.site} style={{
                textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: 8,
                fontFamily: uFont.jpAlt, fontSize: narrow ? 18 : 22, color: u.color, letterSpacing: '0.03em',
              }}>
                {u.tag}
                <span style={{ fontFamily: uFont.jpSerif, fontSize: 11, letterSpacing: 2, color: uPal.muted }}>{u.jp}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function UnitBlock({ block, unit, narrow }) {
  if (block.type === 'choice') return <UnitChoice block={block} unit={unit} narrow={narrow} />;
  if (block.type === 'tiers') return <UnitTiers block={block} unit={unit} narrow={narrow} />;
  if (block.type === 'price') return <UnitPrice block={block} unit={unit} narrow={narrow} />;
  if (block.type === 'gallery') return <UnitGallery block={block} unit={unit} narrow={narrow} />;
  if (block.type === 'map') return <UnitMap block={block} unit={unit} narrow={narrow} />;
  return null;
}

function UnitSite() {
  const unit = uUnit();
  const narrow = uNarrow();
  if (!unit) {
    return (
      <div style={{ padding: 56, fontFamily: uFont.jpSerif, color: uPal.ink, background: uPal.paper, minHeight: '100vh' }}>
        <p>事業が見つかりませんでした。</p>
        <a href="/" style={{ color: uPal.ink }}>Regional Lab へ戻る</a>
      </div>
    );
  }
  const card = uCard(unit.tag);
  const onPhoto = saiBackdropOn();
  return (
    <div style={{ background: onPhoto ? 'transparent' : uPal.paper, minHeight: '100vh', position: 'relative' }}>
      <Backdrop />
      <div style={{ position: 'relative', zIndex: 1, ...saiVars(false), color: 'var(--sai-ink)' }}>
        <UnitBar unit={unit} narrow={narrow} />
        <UnitHero unit={unit} card={card} narrow={narrow} />
        <UnitMission unit={unit} narrow={narrow} />
        {(unit.blocks || []).map((b, i) => <UnitBlock key={b.type + i} block={b} unit={unit} narrow={narrow} />)}
        <UnitBody unit={unit} narrow={narrow} />
        <UnitFoot unit={unit} narrow={narrow} />
      </div>
    </div>
  );
}

uApplyPhotos(uUnit());
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(UnitSite));
