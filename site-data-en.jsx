// ==========================================================
// SITE DATA (EN) — 英語版コンテンツ。日本語版の構造をミラーします。
// 画像・URL・カラーは日本語版から継承します。
// ==========================================================
window.siteDataEn = (function () {

// 記事カテゴリは日本語で持っているので、英語版では英字に戻す
const NEWS_CATS_EN = { 'イベント': 'EVENT', 'プロダクト': 'PRODUCT', 'メディア': 'MEDIA' };
  const ja = window.siteDataJa;

  const business = [
    { jp: 'Events', body: ['With local government, businesses and residents,', 'we run ideathons and business contests on real regional issues,', 'offering students a genuine turning point in life.'], key: 'A turning point' },
    { jp: 'Community', body: ['A selective, invitation-based community offering', 'business knowledge, company research, 1-on-1s with founders and coaching.', 'By graduation, every member has become someone.', 'That is the future we commit to.'], key: 'Become someone' },
    { jp: 'Apparel', body: ['Rebuilding regional crafts for modern demand.', 'As a brand Japan can be proud of,', 'we keep tradition and future in tangible form.'], key: 'Keep it in form' },
    { jp: 'DX & AX', body: ['We recognise the value of what remains analogue in the regions,', 'and solve the problems that analogue creates', 'without losing that value.'], key: 'Capture the value' },
    { jp: 'Renovation', body: ['Returning houses that fell out of use back to the town.', 'Starting from the reuse and renovation of vacant houses,', 'we bring the colors of the region back.'], key: 'Bring the colors back' },
  ];

  const timeline = [
    ['2024.12', 'Regional Ideathon', 'Online'],
    ['2025.03', 'Regional Business Contest', 'Tokyo Square Garden'],
    ['2025.09', '1st Business Contest in Akiu', 'Rantei, Miyagi'],
    ['2025.09', 'Regional × International Exchange', 'Online'],
    ['2025.12', 'Regional Products Year-End Gathering', 'Tokyo Square Garden'],
    ['2026.03', '2nd Business Contest in Zao', 'Mercure Miyagi Zao'],
    ['2026.08', 'Event Lab Online Meetup', 'Online'],
    ['2026.09', 'Family DIY in Urasa', 'URASA HOTEIYA'],
    ['2026.09', '2nd “Next Step” Meetup', 'Online'],
    ['2026.10', 'Yuzawa Fieldwork', 'Niigata, Yuzawa'],
    ['2026.11', 'Muikamachi Shoka Sonjuku Pre-release', 'Online & on-site'],
    ['2026.12', '2nd Regional Products Year-End Gathering', 'Tokyo Square Garden'],
  ];

  const members = [
    { role: 'Representative', jp: 'Kidera Soma', en: '木寺 蒼真', bio: ['Met Minamiuonuma and devoted himself to regional revitalization.', 'Moving from tourist to problem-solver, he founded Regional Lab', 'to preserve the appeal of regional Japan.'] },
    { role: 'Vice Representative', jp: 'Nakahara Koki', en: '中原 光輝', bio: ['Representative of My Vision Lab.', 'Leads the community business across ToC and ToB,', 'walking beside members as they design their lives.'] },
    { role: 'Head of Business / Re.Event', jp: 'Mine Kanato', en: '峯 奏音', bio: ['Representative of HopeCreater and CRENECTION.', 'Leads Events / Event Lab / Consulting,', 'directing the design and operation of the event business.'] },
    { role: 'Head of Business / Regional.', jp: 'Watanabe Akira', en: '渡邉 輝', bio: ['Representative of Global Canvas Japan.', 'Leads the apparel business, delivering regional crafts', 'to the Japanese and overseas markets (retail and e-commerce).'] },
  ];

  const services = [
    { jp: 'Events', body: 'Planning and running regional business contests, ideathons and product exchange events. With the Event Lab audience platform and our consulting, we create the entry point into each region.' },
    { jp: 'Community', body: 'A membership community built on business education: free Growth, screened Standard, invitation-only Prime, the fee-free Muikamachi Shoka Sonjuku, plus programmes for companies, developing people who can execute.' },
    { jp: 'Apparel', body: 'Rebuilding regional crafts for modern demand. E-commerce and retail in Japan, e-commerce first then Singapore abroad, keeping value in tangible form.' },
    { jp: 'DX & AX', body: 'For communities: AI talent development and AI literacy training. For companies: AI consulting and AI seminars.' },
    { jp: 'Renovation', body: 'Machizukuri that starts from the reuse and renovation of vacant houses. Working with local hands, we restore houses that fell out of use and bring color back to the streets and to daily life.' },
  ];

  const treeUnits = [
    {
      jp: 'Events',
      mission: {
        lead: 'An event, as a turning point in life.',
        body: [
          'Through our events we deliver impact, realisation, learning, encounters and emotion.',
          'They also soften the barrier between you and regional Japan.',
          'We offer you a bridge between the regions and the cities, through our events.',
        ],
      },
      groups: [
        { name: 'Event Lab', items: ['Event audience platform', 'Event production support', 'High-quality student community', 'E-learning material support'] },
        { name: 'Events', items: ['Regional business contests', 'Regional ideathons', 'Regional product exchanges', 'Minamiuonuma events'] },
        { name: 'Consulting', items: ['Event planning & development sparring', 'Monetisation design support', 'Operational support', 'Organisational consulting', 'HR consulting', 'Regional consulting', 'Corporate consulting'] },
      ],
    },
    {
      jp: 'Community',
      mission: {
        lead: 'Walking alongside your career design, supporting your self-analysis.',
        body: [
          'We guarantee knowledge, information and experience a rank above, and beyond.',
          'To know society, learn business; to learn business, know society.',
          'We provide both.',
        ],
      },
      groups: [
        { branch: 'To C', name: 'Growth', items: ['Free community', 'Building experience', 'Building knowledge', 'Self-reflection support', 'E-learning material support'] },
        { branch: 'To C', name: 'Standard', items: ['Screened, paid community', 'Foundational knowledge', 'Current-affairs sessions', 'Company research sessions', '1-on-1 with founders', '1-on-1 coaching', 'Access to Event Lab'] },
        { branch: 'To C', name: 'Prime', items: ['Invitation-only, paid community', 'Startup support', 'Community founding support', 'Career support', 'Internship introductions', 'Post-graduation guidance'] },
        { branch: 'To C', name: 'Muikamachi Shoka Sonjuku', items: ['Business knowledge & skills', 'AI knowledge & skills', 'App development knowledge & skills', 'Regional revitalization knowledge & skills', 'Life design knowledge & skills'] },
        { branch: 'To B', name: 'Premium', items: ['Corporate programmes', 'Corporate community'] },
      ],
    },
    {
      jp: 'Apparel',
      mission: {
        lead: 'Bringing little-known traditional crafts to the world.',
        body: [
          'We put the spotlight on artisans and make visible the process, the thought, the mastery and the story behind each craft, so that it is not left to festivals and one-off occasions.',
          'An understated Japanese elegance that belongs in everyday life.',
        ],
      },
      groups: [
        { name: 'Japan market', items: ['Products made from regional crafts', 'Wholesale of regional crafts', 'New brand development & sales', 'Retail / e-commerce'] },
        { name: 'Overseas market', items: ['Products made from Japanese crafts', 'Wholesale of Japanese crafts', 'Fusion products with local traditions', 'E-commerce → pop-up → wholesale', 'Expansion into Singapore'] },
      ],
    },
    {
      jp: 'DX & AX',
      mission: {
        lead: 'Correcting the digital divide between the cities and the regions.',
        body: [
          'We match professional AX & DX companies in the cities with businesses in the regions, correct the information gap between city and region, and build the ground for Japan as a whole to catch up with the world.',
        ],
      },
      groups: [
        { name: 'Community', items: ['AI talent development', 'AI literacy training', 'E-learning material support'] },
        { name: 'Corporate training', items: ['AI consulting', 'AI seminars'] },
      ],
    },
    {
      jp: 'Renovation',
      mission: {
        lead: 'We take on regional machizukuri through the renovation of empty houses.',
        body: [
          'Color returns to the town as the houses come back to life, uniting people, buildings and the town, and bringing the region\'s color back.',
        ],
      },
      groups: [
        { name: 'Reuse', items: ['Surveying vacant houses and proposing uses', 'Matching owners with people to run them', 'Designing the reuse plan'] },
        { name: 'Renovation', items: ['Refurbishment and renovation', 'Building together with local hands', 'Operational support after renovation'] },
        { name: 'Machizukuri', items: ['Restoring the streetscape', 'Building consensus with residents', 'Creating places where people gather'] },
      ],
    },
  ];

  const articles = [
    {
      title: 'The 2nd Regional Products Year-End Gathering was held at Tokyo Square Garden',
      lead: 'Twenty-five specialities from every corner of Japan, and some hundred people gathered at the close of the year.',
      body: [
        'On Sunday 20 December 2026, we held the second Regional Products Year-End Gathering on the 7th floor of Tokyo Square Garden.',
        'After the warm reception the first gathering received last year, we were glad to hold it again this year.',
        'Producers from every corner of the country contributed twenty-five specialities between them. Flavours you can meet only where they are made stood side by side, and the conversation began where the table did.',
        'Around a hundred people joined us on the day: students who want to work with regional Japan, and professionals already working there, meeting across the lines that usually separate them.',
        'From four, the main gathering brought everyone around the food; from six, the enkai gave each pair a quiet hour. Time enough for the things that cannot be asked in a crowd.',
        'Our thanks go to every producer who contributed, to Komon Meikan, Inc. for providing the venue, and to everyone who joined us.',
        'We will make this place again next year: the flavours and the people of regional Japan, gathered at the end of the year.',
      ],
    },
    {
      title: 'Muikamachi Shoka Sonjuku opens in April 2027, by Muikamachi Station in Minamiuonuma',
      lead: '“For what purpose were you born into this world?” Raising, from this place, the people who will form the foundation of Japan.',
      body: [
        'We are founding a Shoka Sonjuku in Muikamachi, the centre of Minamiuonuma, Niigata.',
        'In the closing years of the Edo period, the original Shoka Sonjuku, a small school in a small village in Yamaguchi, sent out one figure after another who changed the future of Japan.',
        'With Yoshida Shoin as its teacher, it asked every student the same question, “For what purpose were you born into this world?”, and gave each of them both a sense of their own possibility and the means to pursue it.',
        'Today, with technology advancing at dizzying speed and information everywhere, Japan faces a rapidly ageing and shrinking population and a tangle of problems that is already visible. In a time when everything is entwined and the road ahead looks dark, that is exactly the question worth asking again.',
        'In an age where anyone can take up AI as the weapon of the next era and stand on their own, will you stay inside your shell, or break out of it?',
        'Ahead of the on-site opening in April 2027, we are pre-releasing the four-month programme this November as a pre-event, for around ten participants.',
        'More than half of those places are already confirmed and only a few remain. If you are interested, please reach us by DM or in the comments.',
        'The original Shoka Sonjuku asked nothing of those who came to it, and ours follows that principle: no participation fee for anyone who joins the programme, a school kept open to those who want to learn, to become someone, and to change society.',
        'We will do our part so that this place sends out the people who will build the foundation of Japan.',
      ],
    },
    {
      title: 'Re.Event official LINE account is now open',
      lead: 'Finding events, meeting people, asking for advice: one door for all three.',
      body: 'Beyond Event Lab, the whole of Re.Event is now available from LINE. Under Events, a monthly calendar brings together both our own events and those run by other organisations, and you can move straight from the one that catches your eye to signing up. Event Lab is where you meet people and widen what you do; Consulting is where you talk a plan or an activity through. Co-hosting and sponsorship applications, and our past events, are all one tap away from the menu at the bottom of the screen.',
      urlLabel: 'Open the Re.Event LINE account',
    },
    {
      title: 'Re.Lab version 2.0 released',
      lead: 'We rebuilt the core of the community for coaching that stays closer to each individual, with a new invitation system and selection process.',
      body: 'Individually optimised guidance, online company-research sessions and an archive of coaching logs now support each member’s path after graduation far more strongly.',
    },
    {
      title: 'Re.Event launches “Event Lab”',
      lead: 'A next-generation platform that solves organisers’ audience problems while keeping quality high.',
      body: 'Event Lab is an audience platform for event organisers: high-quality event listings, access to motivated students, marketing material provided by Yuzen, Inc., and a service that guarantees attendance: a place built specifically for events.',
    },
    {
      title: '3rd Regional Business Contest to be held in September',
      lead: 'The venue and dates for the third edition of our community-rooted business contest are set.',
      body: 'As before, we will root the programme deeply in the host region and run it as an immersive three-day, two-night experience. Details will follow.',
    },
    {
      title: '2nd Regional Products Year-End Gathering confirmed',
      lead: 'Specialities from across Japan, and a place to meet across boundaries, again in Tokyo this year.',
      body: 'Following last year’s reception, the second gathering will be held at the end of 2026. Students, professionals and founders will meet over the flavours of regional Japan for one special evening.',
    },
  ];

  const partners = [
    {
      name: 'H.O.I.Consulting, Inc.', en: 'H.O.I.Consulting 株式会社',
      relation: 'Event support / Re.Lab collaboration',
      body: 'For both the March 2025 regional business contest and the December 2025 regional products gathering, they provided their office on the 7th floor of Tokyo Square Garden and supported both events as a sponsor. We continue to work with them on the recurring year-end gathering and beyond.',
      tags: ['Event support', 'Coaching', 'Re.Lab'],
    },
    {
      name: 'Yuzen, Inc.', en: '株式会社 遊然',
      relation: 'Marketing material / co-hosted events',
      body: 'They co-hosted the 1st business contest in Akiu (September 2025) and the 2nd in Zao (March 2026), and provide marketing material for Re.Event’s Event Lab. We continue to collaborate on the recurring contests and beyond.',
      tags: ['Marketing', 'Co-hosted events', 'Event Lab'],
    },
    {
      name: 'LITERAS AI, Inc.', en: '株式会社 LITERAS AI',
      relation: 'Partnership in regional DX & AX',
      body: 'Partnership in regional DX & AX.',
      tags: ['DX', 'AX', 'Partnership'],
    },
    {
      name: 'Shimadagumi, Inc.', en: '株式会社 島田組',
      relation: 'DX & AX / events / community',
      body: 'Partnership across DX & AX, events and community in Minamiuonuma, Niigata.',
      tags: ['DX & AX', 'Events', 'Community'],
    },
  ];

  return {
    ...ja,
    hero: {
      kicker: 'A company that keeps supporting Minamiuonuma, Niigata',
      title1: 'Coloring the future',
      title2: 'of regional Japan',
    },
    mission: {
      heading: [
        ['The ', 'foundation', 'akane', ' of Japan,'],
        ['coloring the regions’ ', 'future', 'ai', '.'],
      ],
      body: 'Headquartered in Minamiuonuma, Niigata, we are a regional revitalization trading company operating across Uonuma (Minamiuonuma and Yuzawa), Miyagi and Tokyo. Events, community, apparel, DX & AX and renovation: five businesses that describe regional revitalization in three dimensions.',
    },
    consulting: {
      eyebrow: 'CONSULTING',
      scope: 'ORGANISATION / HR / REGION / CORPORATE',
      heading: ['Coloring the ', 'future', ' through consulting.'],
      body: 'Five businesses, centred on consulting across HR, regional, organisational and corporate domains.',
    },
    business: ja.business.map((b, i) => ({ ...b, jp: business[i].jp, body: business[i].body, key: business[i].key })),
    timeline: ja.timeline.map((t, i) => [timeline[i][0], timeline[i][1], timeline[i][2], t[3], t[4]]),
    about: {
      lead: 'Why Regional Lab exists, and what it is aiming at: our intent, and the four people behind it.',
      purpose: {
        heading: 'We raise the capability of the individuals involved in a region, not the region itself.',
        body: 'When individuals grow and return to their region, the region moves as a result. Keeping that order is our consistent stance. We are not an organisation that talks about regional revitalization; we are one that makes it work as a business.',
      },
      background: {
        heading: 'From one tourist’s doubt to a company.',
        paragraphs: [
          'For someone raised in Tokyo, regional Japan is out of the ordinary, and precisely for that reason it holds a value that moves you deeply.',
          'Minamiuonuma in Niigata gave us that moment. Travelling there and seeing its decline from many angles, we asked ourselves whether such an appealing place would really remain forever.',
          'To keep Japan a country worth admiring, and to keep it something the world can respect, we founded the company to solve problems from the micro perspective of the regions.',
        ],
      },
      pillars: [
        ['Philosophy', 'Through the growth of the individual, we remain the foundation of Japan.'],
        ['Mission', 'Walking beside each region’s history, we uncover new hope.'],
        ['Vision', 'A company that supports Minamiuonuma, an organization that colors the future of regional Japan.'],
      ],
      members: ja.about.members.map((m, i) => ({ ...m, role: members[i].role, jp: members[i].jp, en: members[i].en, bio: members[i].bio })),
    },
    company: {
      lead: 'Business information and our five businesses: the blueprint of a regional revitalization trading company headquartered in Minamiuonuma, Niigata.',
      info: {
        founded: 'October 9, 2024',
        officers: '4',
        offices: [
          ['Head office', '2476 Urasa, Minamiuonuma, Niigata 949-7302, Japan'],
          ['Areas of activity', 'Uonuma (Minamiuonuma / Yuzawa) / Miyagi / Tokyo'],
        ],
      },
      services: ja.company.services.map((s, i) => ({ ...s, jp: services[i].jp, body: services[i].body })),
    },
    businessTree: {
      lead: 'A business structure that spreads like the roots of a tree. Five businesses stand alone, yet circulate people and capital between them. Each business has its own site; the details live there.',
      footer: 'Areas of activity: Uonuma (Minamiuonuma / Yuzawa) / Miyagi / Tokyo. Expanding to other regions as relationships grow',
      tagline: 'Connecting regions, people and the future, finding value in each',
      units: ja.businessTree.units.map((u, i) => ({ ...u, jp: treeUnits[i].jp, groups: treeUnits[i].groups, mission: treeUnits[i].mission })),
    },
    news: {
      lead: 'Products, events and media: the latest from Regional Lab.',
      articles: ja.news.articles.map((a, i) => ({ ...a, cat: NEWS_CATS_EN[a.cat] || a.cat, title: articles[i].title, lead: articles[i].lead, body: articles[i].body, urlLabel: articles[i].urlLabel || a.urlLabel })),
    },
    partners: {
      lead: 'The partners who color the future of regional Japan together with us.',
      list: ja.partners.list.map((p, i) => ({ ...p, name: partners[i].name, en: partners[i].en, relation: partners[i].relation, body: partners[i].body, tags: partners[i].tags })),
    },
  };
})();
