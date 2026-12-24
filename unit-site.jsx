// 事業専用サイト — /re-event/ などで開く、一つの事業だけのページ。
// 本体サイトと同じ台本（site-data.jsx）を読むので、事業の中身はここに書かない。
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

// ホームの札に書いてある紹介文と合言葉。事業サイトの頭でもそれを使う。
function uCard(tag) {
  return (window.siteData.business || []).find((b) => b.tag === tag) || {};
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

function UnitBar({ color }) {
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 20,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 24px', background: uPal.paper, borderBottom: `1px solid ${uPal.ink}22`,
    }}>
      <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
        <img src="/assets/logo-regionallab.png" alt="" style={{ width: 38, height: 38, borderRadius: 19, objectFit: 'cover', display: 'block' }} />
        <span style={{ fontFamily: uFont.jpSerif, fontSize: 16, color: uPal.ink, letterSpacing: '0.04em' }}>Regional Lab</span>
      </a>
      <a href="/#business" style={{
        fontFamily: uFont.jpSerif, fontSize: 12.5, letterSpacing: 2, color: color,
        textDecoration: 'none', border: `1px solid ${color}66`, padding: '8px 14px',
      }}>← 事業概要へ</a>
    </div>
  );
}

function UnitHero({ unit, card, narrow }) {
  return (
    <div style={{ background: unit.color, color: uPal.paper, padding: narrow ? '48px 24px 44px' : '96px 56px 84px' }}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>
        <div style={{ fontFamily: uFont.mono, fontSize: 10.5, letterSpacing: 4, opacity: 0.75 }}>
          REGIONAL LAB / BUSINESS
        </div>
        <h1 style={{
          fontFamily: uFont.jpAlt, fontWeight: 400, margin: narrow ? '14px 0 0' : '18px 0 0',
          fontSize: narrow ? 46 : 92, letterSpacing: '0.03em', lineHeight: 1.1,
        }}>{unit.tag}</h1>
        <div style={{ fontFamily: uFont.jpSerif, fontSize: narrow ? 14 : 18, letterSpacing: 5, marginTop: 10, opacity: 0.9 }}>
          {unit.jp}
        </div>
        {card.key && (
          <div style={{
            display: 'inline-block', marginTop: narrow ? 22 : 30,
            border: `1px solid ${uPal.paper}99`, padding: narrow ? '8px 14px' : '10px 18px',
            fontFamily: uFont.jpSerif, fontSize: narrow ? 13 : 15, letterSpacing: 3,
          }}>「{card.key}」</div>
        )}
        {/* 事業の主旨を一行で。詳しい思いはこの下の帯に置く */}
        {unit.mission && unit.mission.lead && (
          <p style={{
            margin: narrow ? '24px 0 0' : '34px 0 0', maxWidth: 760,
            fontFamily: uFont.jpAlt, fontSize: narrow ? 20 : 30, lineHeight: 1.75, letterSpacing: '0.04em',
          }}>
            {unit.mission.lead}
          </p>
        )}
      </div>
    </div>
  );
}

// 活動の目的と思い。事業の中身を見る前に、何のためにやっているかを置く
function UnitMission({ unit, narrow }) {
  const m = unit.mission;
  if (!m || !m.body || !m.body.length) return null;
  return (
    <div style={{ background: uPal.paper, padding: narrow ? '40px 24px 44px' : '84px 56px 88px' }}>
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
  const sections = uSections(unit.groups);
  const cols = Math.min(Math.max.apply(null, sections.map((sec) => sec.groups.length)), 3);
  let n = 0;
  return (
    <div style={{ background: uPal.paperDeep, padding: narrow ? '36px 24px 44px' : '72px 56px 88px' }}>
      <div style={{ maxWidth: 1040, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: narrow ? 26 : 34 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
          <h2 style={{ fontFamily: uFont.jpSerif, fontWeight: 400, margin: 0, fontSize: narrow ? 24 : 34, color: uPal.ink, letterSpacing: '0.06em' }}>
            事業の中身
          </h2>
          <span style={{ fontFamily: uFont.mono, fontSize: 10, letterSpacing: 3, color: uPal.muted }}>
            {unit.groups.length} 領域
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
    <div style={{ background: uPal.paper, padding: narrow ? '40px 24px 56px' : '72px 56px 96px' }}>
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
  return (
    <div style={{ background: uPal.paper, minHeight: '100vh' }}>
      <UnitBar color={unit.color} />
      <UnitHero unit={unit} card={card} narrow={narrow} />
      <UnitMission unit={unit} narrow={narrow} />
      <UnitBody unit={unit} narrow={narrow} />
      <UnitFoot unit={unit} narrow={narrow} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(UnitSite));
