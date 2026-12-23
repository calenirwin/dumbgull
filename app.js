const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => Array.from(r.querySelectorAll(s))
const main = $('#main'),
  modal = $('#modal')
const safe = (v) =>
  String(v ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  )
const ic = (name, w = 20, fill = 'none') =>
  '<svg class="icon" aria-hidden="true" width="' +
  w +
  '" height="' +
  w +
  '" viewBox="0 0 24 24" fill="' +
  fill +
  '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
  (icons[name] || icons.feather) +
  '</svg>'
const ext = (url, title) =>
  '<a class="external" target="_blank" rel="noopener noreferrer" href="' +
  safe(url) +
  '">' +
  safe(title) +
  ' ' +
  ic('external-link', 15) +
  '</a>'
const link = (to, label, cls = 'btn') => '<a href="#' + to + '" class="' + cls + '">' + label + '</a>'
const act = (action, label, cls = 'btn', attr = '') =>
  '<button type="button" data-act="' + action + '" class="' + cls + '" ' + attr + '>' + label + '</button>'
const pill = (text, ico = '') => '<span class="tag">' + (ico ? ic(ico, 16) : '') + safe(text) + '</span>'
const stars =
  '<svg class="glints" aria-hidden="true" viewBox="0 0 50 48"><path d="M20 5Q21 22 36 24Q21 26 19 43Q17 26 3 24Q18 21 20 5Z" fill="#ffcc31" stroke="currentColor" stroke-width="2.7" stroke-linejoin="round"/><path d="M39 2Q40 10 47 11Q40 12 39 20Q38 12 31 11Q38 10 39 2Z" fill="#ffcc31" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>'
const dataKey = 'dumbgull:1'
let db = { saves: [], my: [], projects: {}, follows: [] }
try {
  Object.assign(db, JSON.parse(localStorage.getItem(dataKey) || '{}'))
} catch {}
function persist() {
  try {
    localStorage.setItem(dataKey, JSON.stringify(db))
    return true
  } catch {
    toast('Storage unavailable. Download your work before leaving.')
    return false
  }
}
let toastTimer
function toast(s) {
  const t = $('#toast')
  t.textContent = s
  t.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000)
}
function current() {
  return (location.hash.slice(1) || (location.pathname === '/daily-catch' ? 'catch' : 'home')).split('/')
}
const all = () => [...db.my, ...ideas]
const find = (id) => all().find((i) => i.id === id)
const saved = (k) => db.saves.includes(k)
function bookmark(key, label = false) {
  return act(
    'save/' + key,
    ic(saved(key) ? 'bookmark-check' : 'bookmark', 20, saved(key) ? '#ffd539' : 'none') +
      (label ? (saved(key) ? 'Saved' : 'Save') : ''),
    label ? 'btn white save-text' : 'round bookmark',
    'aria-pressed="' +
      saved(key) +
      '" title="' +
      (saved(key) ? 'Remove from' : 'Save to') +
      ' My nest" aria-label="' +
      (saved(key) ? 'Remove from' : 'Save to') +
      ' My nest"',
  )
}
const brand =
  '<a class="brand" href="#home"><img src="assets/mark.svg" width="55" height="49" alt="">Dumb Gull</a>'
const navItems = [
  ['catch', 'Daily Catch'],
  ['market', 'Idea market'],
  ['radar', 'Founder radar'],
  ['tools', 'Toolbox'],
]
function renderHeader(page) {
  $('#header').classList.remove('opened')
  const nav = navItems
    .map(([to, n]) =>
      link(
        to,
        n,
        page === to ||
          (page === 'idea' && to === 'market') ||
          (['signal', 'connections'].includes(page) && to === 'radar') ||
          (page === 'publisher' && to === 'catch')
          ? 'active'
          : '',
      ),
    )
    .join('')
  $('#header').innerHTML =
    '<div class="wrap navrow">' +
    brand +
    '<nav id="navlinks" aria-label="Main">' +
    nav +
    '</nav><div class="account">' +
    link(
      'nest',
      ic('bookmark', 19) + '<span class="nest-label">My nest</span><b id="savedCount"></b>',
      'nestlink' + (page === 'nest' ? ' active' : ''),
    ) +
    act(
      'drop',
      ic('plus', 19) + '<span>Submit idea</span>',
      'btn dark compact navsubmit',
      'aria-label="Submit idea"',
    ) +
    act('menu', ic('menu', 26), 'menu', 'aria-controls="navlinks" aria-expanded="false" aria-label="Menu"') +
    '</div></div>'
  savedCount()
  $('#footer').innerHTML =
    '<div class="wrap foot">' +
    brand +
    '<div class="footlinks">' +
    nav +
    link('nest', 'My nest', '') +
    link('publisher/' + digest().no + '/sponsor', 'Sponsor an issue', '') +
    '</div>' +
    act('tour/0', ic('circle-help', 18) + 'How it works', 'plain') +
    '</div><div class="wrap small footnote">Your ideas, notes and drafts stay in this browser. Newsletter signups are saved separately. No code or rights change hands.</div>'
}
function savedCount() {
  const n = $('#savedCount')
  if (n) {
    n.textContent = db.saves.length || ''
    n.parentElement.setAttribute('aria-label', 'My nest')
  }
}
function art(i, cls = 'art') {
  if(i.rival){const symbol = {'specdelta':'file-check','agent-replay':'terminal','repair-relay':'wrench','access-sheet':'map-pin','tour-box':'camera','print-relay':'printer','energy-ledger':'receipt','town-calendar':'calendar-days','message-handoff':'message-circle','note-check':'file-text'}[i.id] || 'feather'
    return '<span class="'+cls+' research-art" aria-hidden="true">'+ic(symbol,68)+'</span>'}
  return '<img class="' + cls + '" src="assets/find-' + i.art + '.webp" alt="" draggable="false">'
}
const gitLogo =
  '<svg class="icon" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8A11.4 11.4 0 0 0 8.4 23c.6.1.8-.3.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.7.1-.7.1-.7 1.2 0 1.8 1.2 1.8 1.2 1.1 1.9 2.7 1.4 3.4 1.1a2.5 2.5 0 0 1 .8-1.6c-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.2-3.1 0 0 1-.4 3.2 1.2a11 11 0 0 1 5.9 0c2.2-1.6 3.2-1.2 3.2-1.2.7 1.6.3 2.8.2 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.5.4.8 1.1.8 2.1v2.9c0 .3.2.6.8.5A11.4 11.4 0 0 0 12 .8Z"/></svg>'
const redditLogo =
  '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#ff5000"/><g fill="white"><path d="M11.4 10l1.4-6 4.2 1 .1 1.2-3.5-.8-1 4.6"/><circle cx="17.1" cy="5.7" r="1.65"/><circle cx="5" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/><ellipse cx="12" cy="14" rx="7.6" ry="5.3"/></g><g fill="#ff5000"><circle cx="9" cy="13.4" r="1.3"/><circle cx="15" cy="13.4" r="1.3"/><path d="M9 16q3 2 6 0" fill="none" stroke="#ff5000" stroke-linecap="round"/></g></svg>'
function source(i) {
  return (
    '<span class="source">' +
    (i.origin === 'GitHub' ? gitLogo : i.origin === 'Reddit' ? redditLogo : ic('feather', 16)) +
    safe(i.origin) +
    '</span>'
  )
}
function card(i) {
  return (
    '<article class="idea-card"><a href="#idea/' +
    i.id +
    '"><div class="cover" style="--tint:' +
    artColors[i.art] +
    '">' +
    source(i) +
    art(i) +
    '</div><div class="cardbody"><h3>' +
    safe(i.title) +
    '</h3><p>' +
    safe(i.desc) +
    '</p>' +
    (db.returns?.[i.id] ? '<div class="returned">Returned with notes</div>' : '') +
    (db.prefs && shelf === 'For you' ? '<p class="small">' + safe(fitSummary(i)) + '</p>' : '') +
    '<div class="metarow">' +
    rating(i) +
    pill(i.type, typeIcon[i.type]) +
    pill(i.effort, 'clock-3') +
    '</div></div></a>' +
    bookmark(i.id) +
    '</article>'
  )
}
function filters(active, a, choices = types) {
  return (
    '<div class="filters">' +
    choices
      .map((c) =>
        act(
          a + '/' + c,
          safe(c === 'Service' ? 'Services' : c),
          active === c ? 'selected' : '',
          'aria-pressed="' + (active === c) + '"',
        ),
      )
      .join('') +
    '</div>'
  )
}
const flying =
  '<svg class="flying" viewBox="0 0 130 100" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><path d="M8 44Q29 40 40 57Q45 34 69 29" stroke-width="4.8"/><path d="M79 13Q92 10 99 20Q104 9 119 8" stroke-width="3.7"/><path d="M84 76Q96 72 102 81Q107 70 119 69" stroke-width="3.4"/></svg>'
const underline =
  '<svg class="swoop" aria-hidden="true" viewBox="0 0 330 30" preserveAspectRatio="none"><path d="M4 21C72 0 241 -5 321 14Q331 17 327 22C227 13 121 14 10 29Q-2 31 4 21Z" fill="#ffce28"/></svg>'
const pointer =
  '<svg viewBox="0 0 88 74" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"><path d="M79 5C75 33 44 64 8 50M24 37L5 50Q10 56 19 68"/></svg>'
let fresh = 'All ideas'
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('#header').classList.contains('opened')) $('.menu').click()
})
document.addEventListener('pointerdown', (e) => {
  if ($('#header').classList.contains('opened') && !e.target.closest('#header')) $('.menu').click()
})
function homeCards() {
  const list = all().filter((i) => fresh === types[0] || fresh === i.type)
  return (
    '<div class="sectionhead"><h2>Fresh finds ' +
    stars +
    '</h2>' +
    filters(fresh, 'fresh') +
    '</div><div class="grid cards">' +
    list.slice(0, 3).map(card).join('') +
    '</div><div class="center">' +
    link('market', 'View all ideas ' + ic('layout-grid', 18), 'btn white') +
    '</div>'
  )
}
function hero() {
  return `<section class="hero"><div class="wrap hero-in">
<div class="pitch"><h1>Good ideas.<br>Up for <span>grabs.${underline}</span></h1>
<p>A secondhand marketplace for unfinished ideas. Discover abandoned projects, check the competition, and learn from top founders.</p>
<div class="actions">${link('market', ic('binoculars', 23) + 'Browse ideas', 'btn gold big')}${link('catch', ic('newspaper', 22) + 'Daily Catch', 'plain play')}</div></div>
${flying}
<button class="mascot" type="button" data-act="chip" aria-label="Meet Chip, the chief scavenger. Get a surprise idea.">
<div class="bird"><img src="assets/gull.webp" alt="A smug seagull perched on a garbage can, clutching a crinkle-cut fry." fetchpriority="high" draggable="false">
<svg class="watch" viewBox="0 0 1230 1278" aria-hidden="true">
<defs><radialGradient id="eye" cx=".4" cy=".4" r=".6"><stop offset=".3" stop-color="#0d0c0d"/><stop offset=".9" stop-color="#231d18"/><stop offset="1" stop-color="#44392c"/></radialGradient></defs>
<g transform="translate(525 142) rotate(36)"><ellipse rx="16.7" ry="21" fill="url(#eye)"/><g class="pupil"><circle r="12" fill="#08070b"/><circle cx="-5" cy="-6" r="5.4" fill="white"/><circle cx="3" cy="-10" r="1.9" fill="white"/></g></g>
<g transform="translate(694 220) rotate(30)"><ellipse rx="21.5" ry="22" fill="url(#eye)"/><g class="pupil"><circle r="15" fill="#08070b"/><circle cx="-6" cy="-8" r="5.6" fill="white"/><circle cx="3" cy="-11" r="2" fill="white"/></g></g></svg>
</div><span class="scribble">Chief scavenger${pointer}</span></button>
</div></section>`
}
function home() {
  return (
    hero() +
    '<section class="wrap fresh" id="fresh">' +
    homeCards() +
    '</section>' +
    '<section class="wrap issue-tease">' +
    issueHeader(digest(), true) +
    '</section>' +
    radarTeaser()
  )
}
function empty(title, desc, b = '') {
  return (
    '<div class="empty">' +
    ic('inbox', 34) +
    '<h3>' +
    safe(title) +
    '</h3><p>' +
    safe(desc) +
    '</p>' +
    b +
    '</div>'
  )
}
let market = { type: types[0], q: '', source: 'All sources', time: 'Time to test' }
function marketGrid() {
  const list = ranked(all()).filter(
    (i) =>
      (market.type === types[0] || i.type === market.type) &&
      (market.source === 'All sources' || i.origin === market.source) &&
      (market.time === 'Time to test' || market.time === i.effort) &&
      [i.title, i.desc, i.type, i.stage, i.origin, i.customer, i.comp?.[0], i.mine ? i.alt : (i.rival || rivals[i.art])[0]]
        .join(' ')
        .toLowerCase()
        .includes(market.q.trim().toLowerCase()),
  )
  return (
    '<div class="eyeline"><b>' +
    list.length +
    (list.length === 1 ? ' idea' : ' ideas') +
    '</b>' +
    (market.q || list.length !== all().length
      ? act('reset', 'Clear filters', 'plain')
      : '<span>Time estimates are for a first test</span>') +
    '</div>' +
    (list.length
      ? '<div class="grid cards">' + list.map(card).join('') + '</div>'
      : empty(
          'Slim pickings.',
          'Try a different source or search term.',
          act('reset', 'Show all ideas', 'btn gold'),
        ))
  )
}
function select(name, options, v, label) {
  return (
    '<label class="select"><select aria-label="' +
    label +
    '" id="' +
    name +
    '">' +
    options.map((t) => '<option ' + (t === v ? 'selected' : '') + '>' + safe(t) + '</option>').join('') +
    '</select>' +
    ic('chevron-down', 17) +
    '</label>'
  )
}
function intro(title, sub, btn = '') {
  return '<div class="intro"><div><h1>' + title + '</h1><p>' + sub + '</p></div>' + btn + '</div>'
}
function marketPage() {
  return (
    '<section class="wrap inside">' +
    intro(
      'Idea market',
      'Pick up a free concept and see what it would take to test it.',
      act('random', ic('dices') + 'Surprise me', 'btn gold'),
    ) +
    '<div class="searchrow"><label class="search">' +
    ic('search') +
    '<input id="query" aria-label="Search ideas" type="search" placeholder="Search ideas or competitors" value="' +
    safe(market.q) +
    '"></label>' +
    select(
      'marketSource',
      ['All sources', ...new Set(all().map(i => i.origin))],
      market.source,
      'Source',
    ) +
    select('marketEffort', ['Time to test', 'Weekend', '1 week', '2 weeks'], market.time, 'Time to test') +
    '</div>' +
    filters(market.type, 'type') +
    marketControls() +
    '<div id="results">' +
    marketGrid() +
    '</div></section>'
  )
}
function look() {
  let bird = $('.bird')
  if (!bird || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let eyes = $$('.pupil')
  document.onpointermove = (e) => {
    if (!bird.isConnected || scrollY > innerHeight) return
    const p = bird.getBoundingClientRect(),
      dx = e.clientX - p.x - p.width * 0.5,
      dy = e.clientY - p.y - p.height * 0.15,
      r = Math.max(Math.hypot(dx, dy), 150)
    const x = dx / r,
      y = dy / r
    bird.style.setProperty('--lean', x * 14 + 'px')
    bird.style.setProperty('--lift', y * 4 + 'px')
    $('.flying').style.setProperty('--glide', -x * 9 + 'px')
    for (let eye of eyes)
      eye.setAttribute(
        'transform',
        'translate(' + (x * 0.84 + y * 0.54) * 5 + ' ' + (y * 0.84 - x * 0.54) * 5 + ')',
      )
  }
}
function banner(a) {
  return (
    '<div class="feature" style="--tint:' +
    artColors[a.art] +
    '"><a href="#signal/' +
    a.id +
    '"><div class="feature-copy"><span class="kicker">' +
    ic('radio') +
    a.short +
    ' · ' +
    a.tag +
    '</span><h2>' +
    a.title +
    '</h2><p>' +
    a.intro +
    '</p><div class="row"><span class="btn dark compact">Read the brief</span><b class="small">' +
    a.facts.length +
    ' sources</b></div></div><div class="art-back">' +
    art(a) +
    '</div></a>' +
    bookmark('s-' + a.id) +
    '</div>'
  )
}
const miniLink = (i) =>
  '<a class="mini" href="#idea/' +
  i.id +
  '"><div style="background:' +
  artColors[i.art] +
  '">' +
  art(i) +
  '</div><span><b>' +
  safe(i.title) +
  '</b><small>' +
  safe(i.type) +
  ' · ' +
  safe(i.effort) +
  '</small></span>' +
  ic('chevron-right', 18) +
  '</a>'
function scout(homepage) {
  return (
    '<div class="scout ' +
    (homepage ? 'tease' : '') +
    '"><div class="scout-text"><div class="kicker">' +
    ic('radar', 22) +
    (homepage ? 'Founder radar' : 'December 2026 edition') +
    '</div>' +
    (homepage ? '<h2>Follow the gold.</h2>' : '<h1>Founder radar</h1>') +
    '<p>' +
    (homepage
      ? 'Find a move worth borrowing. See what leading founders are trying, where they agree, and how to test it on your own idea.'
      : 'A closer look at what founders and their companies are trying. Compare the evidence and pick one move to test.') +
    '</p>' +
    (homepage
      ? '<div class="actions">' +
        link('radar', 'Explore founder radar', 'btn dark') +
        link('signal/' + articles[0].id, ic('book-open', 18) + 'Latest brief', 'plain') +
        '</div>'
      : '') +
    '</div><div class="spyglass"><div class="ripples"></div><img class="scout-img" src="assets/scout.webp" alt="Chip tracking founder moves through binoculars."></div></div>'
  )
}
function radarTeaser() {
  return '<section class="wrap teaser">' + scout(true) + '</section>'
}
let reading = 'All briefs',
  watch = ''
function radarEdition() {
  return '<section class="box radar-edition"><div class="kicker">'+ic('radio',18)+' Founder Radar · '+safe(radarIssue.date)+'</div><h2>'+safe(radarIssue.title)+'</h2><p>'+safe(radarIssue.intro)+'</p><div class="radar-edition-grid">'+radarIssue.items.map(id=>{const a=articles.find(v=>v.id===id);return '<a href="#signal/'+a.id+'"><small>'+safe(a.who.join(' · '))+'</small><b>'+safe(a.title)+'</b></a>'}).join('')+'</div><h3>Pattern spotted</h3><p>'+safe(radarIssue.pattern)+'</p>'+act('followLaunch',ic('plus',18)+' Follow the core watchlist','btn dark')+'<p class="small">Following is saved in this browser. Editorial updates are curated snapshots.</p></section>'
}
function radarPage() {
  const list = articles.filter(
    (a) =>
      (reading === 'All briefs' ||
        (reading === 'Following' && a.who.some((n) => db.follows.includes(n))) ||
        a.tag === reading) &&
      (!watch || a.who.includes(watch)),
  )
  return (
    '<section class="wrap inside radar-page">' +
    scout(false) +
    radarEdition() + '<div class="radargrid"><div><div class="sectionhead">' +
    link('connections', ic('network') + 'Explore connections', 'btn white compact') +
    filters(reading, 'read', ['All briefs', 'Following', '2026', 'Archive']) +
    (watch ? act('unwatch', safe(watch) + ic('x', 16), 'tag') : '') +
    '</div><div class="signal-list">' +
    (list.map(banner).join('') ||
      empty(
        'Nothing on this frequency.',
        reading === 'Following'
          ? 'Follow a founder to collect their briefs here.'
          : 'Try a different edition or founder.',
        act('allbriefs', 'See all briefs', 'btn white'),
      )) +
    '</div></div>' +
    '<aside class="stack"><div class="box"><h3>People to watch</h3><p class="small">Select a name to filter the briefs. Follow to build your own reading list.</p>' +
    people
      .map(
        ([p, c], idx) =>
          '<div class="person"><button type="button" data-act="watch/' +
          p +
          '" aria-pressed="' +
          (watch === p) +
          '"><span class="avatar" style="background:' +
          artColors[idx % artColors.length] +
          '">' +
          p
            .split(' ')
            .map((t) => t[0])
            .join('') +
          '</span><span><b>' +
          p +
          '</b><small>' +
          c +
          '</small></span></button>' +
          act(
            'follow/' + p,
            ic(db.follows.includes(p) ? 'check' : 'plus', 19),
            'round ' + (db.follows.includes(p) ? 'following' : ''),
            'title="' +
              (db.follows.includes(p) ? 'Unfollow ' : 'Follow ') +
              p +
              '" aria-label="' +
              (db.follows.includes(p) ? 'Unfollow ' : 'Follow ') +
              p +
              '" aria-pressed="' +
              db.follows.includes(p) +
              '"',
          ) +
          '</div>',
      )
      .join('') +
    '</div><div class="box soft"><h3>In your headphones</h3><p>' +
    ext('https://www.acquired.fm/episodes/7-powers-with-hamilton-helmer', 'Acquired · 7 Powers') +
    '</p><p class="small">Hamilton Helmer on what makes an advantage last.</p><p>' +
    ext('https://mastersofscale.com/brian-chesky/', 'Masters of Scale · Brian Chesky') +
    '</p><p class="small">How Airbnb learned from early hosts.</p></div><p class="small">Curated company and founder sources. Following filters this edition in your browser.</p></aside></div></section>'
  )
}
function signal(a) {
  const related = ideas.filter((i) => i.related === a.id)
  return (
    '<section class="wrap inside"><div class="crumb">' +
    link('radar', ic('chevron-left', 19) + 'Founder radar', 'plain') +
    bookmark('s-' + a.id, true) +
    '</div><div class="reading"><div><div class="kicker">' +
    ic('radio') +
    a.short +
    ' · ' +
    a.tag +
    '</div><h1>' +
    a.title +
    '</h1><p class="lead">' +
    a.intro +
    '</p><div class="metarow">' +
    a.who.map((p) => pill(p)).join('') +
    '</div><h2>What happened</h2>' +
    a.facts.map((f) => '<div class="fact">' + ext(f[2], f[0]) + '<p>' + f[1] + '</p></div>').join('') +
    '<h2>What connects them</h2><p>' +
    a.read +
    '</p><h3>Reasons for doubt</h3><p>' +
    a.doubt +
    '</p><div class="callout"><h3>Try this</h3><p>' +
    a.move +
    '</p>' +
    act('borrow/' + a.id, ic('plus', 18) + 'Add to a prototype', 'btn dark compact') +
    '</div></div><aside class="stack"><div class="art-back roundart" style="--tint:' +
    artColors[a.art] +
    '">' +
    art(a) +
    '</div><div class="box"><h3>Put it to work</h3>' +
    related.map(miniLink).join('') +
    '</div></aside></div></section>'
  )
}
let toolGroup = 'All tools'
const toolTile = (t) =>
  '<article class="box tool"><div class="row"><div class="t-icon" style="background:' +
  t[4] +
  '">' +
  ic(t[3], 26) +
  '</div><div><small>' +
  t[2] +
  '</small><h3>' +
  t[1] +
  '</h3></div>' +
  bookmark('t-' + t[0]) +
  '</div><h4>' +
  t[5] +
  '</h4><p>' +
  t[6] +
  '</p><p class="small">' +
  t[7] +
  '</p>' +
  ext(t[8], 'Visit ' + t[1]) +
  '</article>'
function toolsPage() {
  const ts = toolbox.filter((t) => toolGroup === 'All tools' || toolGroup === t[2])
  return (
    '<section class="wrap inside">' +
    intro(
      'Toolbox',
      'A short list for your first customers, your first hires, and the product in between.',
      link('nest', ic('bookmark', 18) + 'My saved tools', 'btn white'),
    ) +
    filters(toolGroup, 'tools', ['All tools', 'Validation', 'CRM', 'HR', 'Product']) +
    '<div class="toolgrid">' +
    ts.map(toolTile).join('') +
    '</div></section>'
  )
}
function nest() {
  let built = Object.keys(db.projects).map(find).filter(Boolean),
    book = all().filter((i) => saved(i.id) && !i.mine),
    reading = articles.filter((a) => saved('s-' + a.id)),
    ts = toolbox.filter((t) => saved('t-' + t[0]))
  const section = (title, html, cls = 'grid') =>
    html
      ? '<section class="group"><h2>' + title + '</h2><div class="' + cls + '">' + html + '</div></section>'
      : ''
  return (
    '<section class="wrap inside">' +
    intro(
      'My nest',
      'Saved ideas, prototypes and reading. Everything here stays in this browser.',
      act('drop', ic('plus') + 'Submit idea', 'btn gold'),
    ) +
    nestVentures() +
    section(
      'Prototypes',
      built
        .map(
          (i) =>
            '<a class="box project" href="#studio/' +
            i.id +
            '"><div class="row">' +
            art(i) +
            '<div><h3>' +
            safe(db.projects[i.id].name) +
            '</h3><small>Version ' +
            db.projects[i.id].v +
            ' · ' +
            db.projects[i.id].notes.length +
            ' notes</small></div></div><span class="plain">' +
            ic('pencil-line') +
            'Continue editing</span></a>',
        )
        .join(''),
    ) +
    section('My submissions', db.my.map(card).join('')) +
    section('Saved ideas', book.map(card).join('')) +
    section('Founder briefs', reading.map(banner).join(''), 'signal-list') +
    section('Saved tools', ts.map(toolTile).join(''), 'toolgrid') +
    (!Object.keys(db.ventures || {}).length &&
    !built.length &&
    !db.my.length &&
    !book.length &&
    !ts.length &&
    !reading.length
      ? empty(
          'Room for a good idea.',
          'Use the bookmark on an idea, founder brief or tool to keep it here.',
          link('market', 'Browse ideas', 'btn gold'),
        )
      : '') +
    '</section>'
  )
}
function render(keep = false) {
  const [p, id, tab] = current(),
    idea = find(id),
    a = articles.find((x) => x.id === id)
  if (modal.open) modal.close()
  document.onpointermove = null
  const title = {
    catch: 'The Daily Catch',
    publisher: 'Publisher’s desk',
    connections: 'Founder connections',
    venture: idea ? 'Venture studio' : '',
    market: 'Idea market',
    radar: 'Founder radar',
    tools: 'Toolbox',
    nest: 'My nest',
    signal: a?.title,
    idea: idea?.title,
    studio: idea ? 'Prototype studio' : '',
  }[p]
  document.body.className = title ? 'inner' : 'home'
  document.title = title ? title + ' · Dumb Gull' : 'Dumb Gull — Good ideas. Up for grabs.'
  renderHeader(p)
  if (p === 'catch') main.innerHTML = issueView(digest(id))
  else if (p === 'publisher' && id === 'new') {
    const draft = freshIssue(tab)
    main.innerHTML = composePage(draft)
    previewEmail(draft)
  } else if (p === 'publisher') {
    main.innerHTML = publisher(digest(id), tab)
    previewEmail(digest(id), tab === 'sponsor')
    loadAudience()
  } else if (p === 'venture' && idea) main.innerHTML = venturePage(idea)
  else if (p === 'connections') main.innerHTML = connections()
  else if (p === 'market') main.innerHTML = marketPage()
  else if (p === 'radar') main.innerHTML = radarPage()
  else if (p === 'tools') main.innerHTML = toolsPage()
  else if (p === 'nest') main.innerHTML = nest()
  else if (p === 'idea' && idea) main.innerHTML = detail(idea, tab)
  else if (p === 'signal' && a) main.innerHTML = signal(a)
  else if (p === 'studio' && idea) main.innerHTML = studio(idea)
  else {
    main.innerHTML = home()
    look()
  }
  if (!keep) {
    const jump = p === 'idea' && idea && ['review', 'test'].includes(tab)
    const target = jump ? $('.detailnav') : main
    target.tabIndex = -1
    target.focus({ preventScroll: true })
    window.scrollTo(0, jump ? target.getBoundingClientRect().top + scrollY - 20 : 0)
  }
  const scoutImg = $('.scout-img')
  if (scoutImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const shift = () => {
      const box = scoutImg.parentElement.getBoundingClientRect()
      const travel = Math.max(0, Math.min(1, (box.y - innerHeight * 0.66) / (innerHeight * 0.34)))
      scoutImg.style.setProperty('--peek', Math.floor(95 * travel) + '%')
    }
    document.onscroll = shift
    shift()
  } else document.onscroll = null
}
window.addEventListener('hashchange', () => render())
document.addEventListener('input', (e) => {
  if (e.target.id === 'query') {
    market.q = e.target.value
    $('#results').innerHTML = marketGrid()
  }
})
document.addEventListener('change', (e) => {
  if (e.target.id === 'marketSource') {
    market.source = e.target.value
    $('#results').innerHTML = marketGrid()
  }
  if (e.target.id === 'marketEffort') {
    market.time = e.target.value
    $('#results').innerHTML = marketGrid()
  }
})
function randomIdea() {
  let pool = ideas.filter((i) => i.id !== current()[1])
  location.hash = 'idea/' + pool[Math.floor(Math.random() * pool.length)].id
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'),
    a = e.target.closest('a')
  if (a?.getAttribute('href') === '#market' && !['idea', 'studio'].includes(current()[0])) {
    market = { type: types[0], q: '', source: 'All sources', time: 'Time to test' }
    shelf = 'All finds'
  }
  if (a?.getAttribute('href') === '#radar' && current()[0] !== 'signal') {
    watch = ''
    reading = 'All briefs'
  }
  if (a?.getAttribute('href') === '#main') {
    e.preventDefault()
    main.focus()
    return
  }
  if (a?.getAttribute('href') === location.hash) {
    e.preventDefault()
    render()
    return
  }
  if (!b) return
  const [action, key] = b.dataset.act.split('/')
  if (action === 'menu') {
    const open = $('#header').classList.toggle('opened')
    b.setAttribute('aria-expanded', open)
    b.innerHTML = ic(open ? 'x' : 'menu', 26)
    return
  }
  if (action === 'save') {
    const was = saved(key)
    db.saves = was ? db.saves.filter((k) => k !== key) : db.saves.concat(key)
    if (persist()) toast(was ? 'Removed from My nest' : 'Saved to My nest')
    if (current()[0] === 'nest') render(true)
    else {
      $$('[data-act="save/' + key + '"]').forEach((el) => {
        el.outerHTML = bookmark(key, el.classList.contains('save-text'))
      })
      savedCount()
    }
  } else if (action === 'fresh') {
    fresh = key
    $('#fresh').innerHTML = homeCards()
    $('.filters .selected')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  } else if (action === 'type') {
    market.type = key
    render(true)
    $('.filters .selected')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  } else if (action === 'reset') {
    shelf = 'All finds'
    market = { type: types[0], q: '', source: 'All sources', time: 'Time to test' }
    render(true)
  } else if (action === 'random') randomIdea()
  else if (action === 'read') {
    reading = key
    render(true)
    $('.filters .selected')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  } else if (action === 'unwatch') {
    watch = ''
    render(true)
  } else if (action === 'watch') {
    watch = watch === key ? '' : key
    reading = 'All briefs'
    render()
  } else if (action === 'allbriefs') {
    watch = ''
    reading = 'All briefs'
    render(true)
  } else if (action === 'followLaunch') {
    db.follows = [...new Set([...db.follows,...launchWatch])]
    persist(); reading = 'Following'; watch = ''; render(true); toast('Core watchlist followed.')
  } else if (action === 'follow') {
    const has = db.follows.includes(key)
    db.follows = has ? db.follows.filter((n) => n !== key) : [...db.follows, key]
    if (persist()) toast((has ? 'Unfollowed ' : 'Following ') + key)
    render(true)
  } else if (action === 'tools') {
    toolGroup = key
    render(true)
    $('.filters .selected')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  } else if (action === 'close') modal.close()
  else handleAction(action, key, b)
})
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    let r = modal.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close()
  }
})
render()
