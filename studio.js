// All brief and prototype actions run on this device.
function detail(i, tab) {
  const a = articles.find((a) => a.id === i.related)
  const review = tab === 'review',
    test = tab === 'test',
    has = Boolean(db.projects[i.id])
  const path = 'idea/' + i.id
  const go = link(
    'studio/' + i.id,
    ic(has ? 'pencil-line' : 'hammer') + (has ? 'Continue prototype' : 'Start prototype'),
    'btn dark',
  )
  const nav =
    '<div class="detailnav">' +
    [
      ['', 'The idea'],
      ['review', 'Business review'],
      ['test', 'First test'],
    ]
      .map(([k, t]) => link(path + (k ? '/' + k : ''), t, (tab || '') === k ? 'active' : ''))
      .join('') +
    '</div>'
  const head =
    '<div class="crumb">' +
    link('market', ic('chevron-left', 18) + 'Idea market', 'plain') +
    '<div class="row">' +
    act('shareIdea/' + i.id, ic('share-2', 18) + 'Share', 'plain') +
    bookmark(i.id, true) +
    '</div></div><div class="idea-head" style="--tint:' +
    artColors[i.art] +
    '"><div><div class="metarow">' +
    source(i) +
    pill(i.type, typeIcon[i.type]) +
    pill(i.stage) +
    pill(
      { Weekend: 'Weekend test', '1 week': '1-week test', '2 weeks': '2-week test' }[i.effort],
      'clock-3',
    ) +
    '</div><h1>' +
    safe(i.title) +
    '</h1><p>' +
    safe(i.desc) +
    '</p><div class="actions">' +
    go +
    ventureLink(i, 'plain') +
    (review
      ? link(path + '/test', 'Plan a test', 'plain')
      : link(path + '/review', 'Read the review', 'plain')) +
    '</div></div><div class="art-back">' +
    art(i) +
    '</div></div>'
  const summary =
    returnInfo(i) +
    trail(i) +
    '<h2>Who needs it?</h2><p>' +
    safe(i.customer) +
    '</p>' +
    (i.id !== 'stack' && chanceIds.includes(i.id) && !i.mine
      ? ''
      : i.mine
        ? '<div class="box soft"><h3>Your alternative today</h3><p>' + safe(i.alt) + '</p></div>'
        : '<div class="box soft"><h3>Where it came from</h3><p>' +
          safe(i.source[2]) +
          '</p><p>' +
          ext(i.source[0], i.source[1]) +
          '</p></div>') +
    '<h2>The opening</h2><p>' +
    safe(i.gap) +
    '</p><h3>What to charge</h3><p>' +
    safe(i.price) +
    '</p><div class="footline">' +
    link(path + '/review', ic('scale', 19) + 'Compare alternatives', 'btn white') +
    '</div>'
  const check = (icon, t, p) =>
    '<div class="fact"><h4 class="row">' + ic(icon, 20) + t + '</h4><p>' + safe(p) + '</p></div>'
  const rival = i.rival || rivals[i.art]
  const comparison = i.mine
    ? '<p>You identified <b>' +
      safe(i.alt) +
      '</b> as the current option. Verify the closest paid alternative before testing demand.</p>'
    : '<div class="fact">' +
      ext(rival[1], rival[0]) +
      '<p>' +
      safe(rival[2]) +
      '</p></div><div class="fact">' +
      ext(i.comp[1], i.comp[0]) +
      '<p>' +
      safe(i.comp[0]) +
      ' ' +
      safe(i.comp[2]) +
      '.</p></div><div class="fact"><h4>Doing it by hand</h4><p>' +
      safe(i.comp[3]) +
      '</p></div>'
  const analysis =
    '<h2>Competitive landscape</h2>' +
    comparison +
    '<div class="box soft"><h3>' +
    (i.mine ? 'What could stand out' : safe(rival[3])) +
    '</h3><p>' +
    safe(i.mine ? i.gap : rival[4]) +
    '</p></div>' +
    profileReview(i) +
    '<h2>Munger’s mental models</h2><p class="small">Three questions inspired by Charlie Munger’s multidisciplinary approach.</p>' +
    check('coins', 'Incentives', i.incentive) +
    check('rotate-ccw', 'Inversion · how this fails', i.invert) +
    check('chart-no-axes-combined', 'Economics of growth', i.scale) +
    '<h2>Seven Powers</h2><p>A possible advantage needs evidence. Open each of Hamilton Helmer’s tests to see what to look for.</p><div class="power-list">' +
    powers
      .map(
        (p, k) =>
          '<details ' +
          (k === i.power ? 'open' : '') +
          '><summary>' +
          p +
          (k === i.power ? pill('Best lead') : '') +
          ic('chevron-down', 17) +
          '</summary><p>' +
          powerQuestions[k] +
          '</p>' +
          (k === i.power
            ? '<p><b>For ' + safe(i.title) + '</b> · ' + safe(i.why) + '</p>'
            : i.mine
              ? ''
              : '<p><b>Current obstacle</b> · ' + safe((i.weakPowers || weakPowers[i.art])[k]) + '</p>') +
          '</details>',
      )
      .join('') +
    '</div>' +
    ext('https://www.acquired.fm/episodes/7-powers-with-hamilton-helmer', 'Acquired with Hamilton Helmer') +
    '<div class="footline">' +
    link(path + '/test', 'Design the first test', 'btn gold') +
    '</div>'
  const rate = i.mine ? 20 : (i.testPrice ?? [29, 55, 75, 99, 15, 25, 100, 4, 120][i.art])
  const calc =
    '<div class="box"><h3>Can it pay for itself?</h3><p>Try your own numbers for one month. These are example amounts in CAD.</p><div class="calc">' +
    [
      ['Price per sale', rate],
      ['Cost per sale', Math.max(1, Math.floor(rate * 0.35))],
      ['Fixed costs', 200],
    ]
      .map(
        ([s, n]) =>
          '<label class="field">' +
          s +
          '<input type="number" min="0" max="10000000" step="any" value="' +
          n +
          '" inputmode="decimal"></label>',
      )
      .join('') +
    '</div><div class="calc-result" aria-live="polite">' +
    ic('scale', 24) +
    '<div id="breakeven">' +
    breakEven([rate, Math.max(1, Math.floor(rate * 0.35)), 200]) +
    '</div></div></div>'
  const plan =
    '<h2>' +
    ({ Weekend: 'A weekend', '1 week': 'A one-week', '2 weeks': 'A two-week' }[i.effort] || 'A first') +
    ' experiment</h2><p>' +
    safe(i.experiment) +
    '</p><h3>Ask a tester</h3><p>“' +
    safe(i.question) +
    '”</p>' +
    calc +
    '<h3>Show someone the offer</h3><p>Edit a working sample, try its main action and download a copy for a friend.</p><div class="footline">' +
    go +
    '</div>'
  return (
    '<section class="wrap inside idea-page">' +
    head +
    '<div class="detailgrid"><article class="analysis">' +
    nav +
    (review ? analysis : test ? plan : summary) +
    '</article><aside class="stack">' +
    chipTake(i) +
    (i.mine
      ? ''
      : link(
          'publisher/new/' + i.id,
          ic('newspaper', 17) + 'Lead a newsletter with this',
          'btn white compact',
        )) +
    '<a class="panel" href="#signal/' +
    a.id +
    '"><div class="kicker">' +
    ic('radar') +
    'Founder radar</div><h3>' +
    a.title +
    '</h3><p class="small">' +
    a.facts.length +
    ' sources · Read brief</p></a><div class="box"><h3>Tools to try</h3><div class="tool-list">' +
    i.tools
      .map((k) => {
        let t = toolbox.find((t) => t[0] === k)
        return act(
          'tool/' + k,
          '<span class="t-icon" style="background:' +
            t[4] +
            '">' +
            ic(t[3], 19) +
            '</span>' +
            t[1] +
            ic('chevron-right', 17),
          '',
        )
      })
      .join('') +
    '</div></div><p class="small">' +
    (i.mine
      ? 'Local checklist based on your answers and business type. No live market search.'
      : 'Editorial concept. Prices and opportunities are hypotheses. Review the original licence before reusing any code.') +
    '</p></aside></div></section>'
  )
}
const verdict = [
  'Test the reply first. A useful customer email is harder to get right than a list of changes.',
  'Only buy bins after two tenants agree to use the same batch. Empty return trips are the expensive part.',
  'Ask one busy contractor to hand over yesterday’s call list. One recovered job could pay for the trial.',
  'An accurate board for one campus beats a city map full of stale pins.',
  'An empty reading queue is a terrible subscription business. Test a one-time cleanup.',
  'Get one trusted introduction before building a booking system.',
  'A door full of tools nobody asks for is just an expensive cupboard. Take reservations first.',
  'One professor changing the syllabus could wipe out a term’s inventory. Match first.',
  'Try to sell the physical print. Someone else has already built the camera.',
]
function breakEven(values) {
  let [a, b, c] = values
  if (values.some((n) => !Number.isFinite(n) || n < 0 || n > 1e7))
    return 'Use an amount between $0 and $10 million.'
  if (a <= b) return 'Each sale needs to earn more than it costs.'
  const m = Math.round((a - b) * 100) / 100
  if (!m) return 'Enter the amounts to the nearest cent.'
  let n = Math.ceil(Math.round(c * 100) / Math.round(m * 100))
  return (
    '<strong>' +
    n.toLocaleString() +
    (n === 1 ? ' sale' : ' sales') +
    ' to break even</strong><span>Each sale contributes $' +
    m.toFixed(2) +
    ' toward monthly costs.</span>'
  )
}
function pop(title, content, cls = '') {
  modal.className = cls
  modal.innerHTML =
    '<div class="pophead"><h2 id="modalTitle">' +
    title +
    '</h2>' +
    act('close', ic('x', 21), 'round close', 'aria-label="Close dialog"') +
    '</div>' +
    content
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
}
function tour(n) {
  const steps = [
    [
      'Find the leftovers.',
      'An archived project, a complaint, a side business that ran out of weekends. Each find has an original source and a fresh idea to take further.',
      'market',
      'Explore ideas',
      0,
    ],
    [
      'Follow the gold.',
      'Compare the alternatives. Look at incentives, what could go wrong and what might keep a competitor out. Founder radar connects company moves to a test you can try.',
      'radar',
      'Read founder briefs',
      1,
    ],
    [
      'Give it a test run.',
      'Turn a find into a clickable prototype. Edit the pitch, download a copy for a friend and bring their notes back for version two.',
      'idea/patch',
      'Try Patch Notes',
      4,
    ],
  ]
  const [title, desc, path, label, index] = steps[n]
  pop(
    title,
    '<div class="tourpic" style="--tint:' +
      artColors[index] +
      '">' +
      art({ art: index }) +
      '<img src="assets/' +
      (n === 1 ? 'scout' : 'gull') +
      '.webp" alt=""></div><p>' +
      desc +
      '</p><div class="tourfoot"><div class="steps">' +
      steps
        .map((s, k) => act('tour/' + k, '', k === n ? 'here' : '', 'aria-label="Step ' + (k + 1) + '"'))
        .join('') +
      '</div>' +
      link(path, label, 'plain') +
      (n < 2
        ? act('tour/' + (n + 1), 'Next', 'btn gold compact')
        : act('close', 'Got it', 'btn gold compact')) +
      '</div>',
    'tour',
  )
}
function field(label, name, value = '', placeholder = '', max = 75, rows = 0) {
  const tag = rows ? 'textarea' : 'input'
  return (
    '<label class="field">' +
    label +
    '<' +
    tag +
    ' name="' +
    name +
    '" required maxlength="' +
    max +
    '" placeholder="' +
    safe(placeholder) +
    '" ' +
    (rows ? 'rows="' + rows + '">' + safe(value) + '</textarea>' : 'value="' + safe(value) + '">') +
    '</label>'
  )
}
function dropIdea() {
  pop(
    'Submit an idea',
    '<p>Add your own unfinished idea to this browser’s market. You’ll get a first test and a prototype you can edit.</p><form class="fields" id="drop">' +
      field('Working title', 'title', '', 'e.g. Saturday Studio', 54) +
      field('What would it do?', 'desc', '', 'Describe the problem and one useful outcome.', 230, 3) +
      field('Who has the problem?', 'customer', '', 'e.g. Independent florists', 110) +
      field('What do they use today?', 'alt', '', 'e.g. A shared spreadsheet', 110) +
      '<div class="two"><label class="field">Business type' +
      select('kind', types.slice(1), 'Software', 'Business type') +
      '</label><label class="field">Time to test' +
      select('timing', ['Weekend', '1 week', '2 weeks'], 'Weekend', 'Time to test') +
      '</label></div><button class="btn gold" type="submit">Create my brief</button></form>',
  )
}
function submitIdea(form) {
  const read = (n) => form.elements[n].value.trim(),
    type = $('#kind').value
  const k = types.indexOf(type) - 1,
    alt = read('alt'),
    customer = read('customer'),
    id = 'own-' + Date.now()
  const i = {
    id,
    mine: true,
    type,
    title: read('title'),
    desc: read('desc'),
    customer,
    alt,
    art: [4, 1, 6, 3][k],
    stage: 'Draft',
    origin: 'My idea',
    effort: $('#timing').value,
    price: [
      'Offer one paid month to a frequent user. Track the cost of support.',
      'Ask for a refundable reservation before ordering a full batch.',
      'Quote a fixed fee for the first session and record the hours it takes.',
      'Offer one complete transaction and measure delivery costs.',
    ][k],
    gap:
      'Find one step where “' +
      alt +
      '” loses time or money. Measure that step twice, then compare your prototype on the same task.',
    incentive:
      'Ask who pays and who does the work. For ' + customer + ', the answer may be two different people.',
    invert:
      'Imagine every tester returns to ' +
      alt +
      '. Check the switching effort and ask which familiar feature they missed.',
    scale: [
      'Reuse one onboarding path before adding more features.',
      'Track inventory, returns and shipping per sale.',
      'Measure whether a second operator can repeat the service at the same cost.',
      'Prove one small area works before expanding coverage.',
    ][k],
    power: [3, 0, 6, 1][k],
    why: [
      'A workflow history might take time to rebuild elsewhere. Test whether a simple export erases the advantage.',
      'Larger orders may lower costs. Verify that storage and returns do not absorb the savings.',
      'A repeatable method can become valuable if another team struggles to reproduce its results.',
      'Verify that one more participant makes the experience better for everyone else.',
    ][k],
    experiment:
      'Find three people in your audience (' +
      customer +
      '). Watch them use ' +
      alt +
      '. Show your alternative and ask for one paid trial. Revisit the offer if everyone declines.',
    headline: read('title'),
    cta: 'Try the pilot',
    question: 'What would make you choose this over ' + alt + '?',
    related: ['listening', 'catalog', 'manual', 'routine'][k],
    tools: ['tally', 'cal', 'attio'],
  }
  db.my.unshift(i)
  persist()
  modal.close()
  location.hash = 'idea/' + id
}
function ideaText(i) {
  return (
    i.title +
    '\n' +
    i.desc +
    '\n\nWho it helps\n' +
    i.customer +
    '\n\nWhy try it\n' +
    i.gap +
    '\n\nFirst test\n' +
    i.experiment +
    '\n\n' +
    i.question +
    (i.source ? '\n\nInspiration\n' + i.source[1] + ' · ' + i.source[0] : '')
  )
}
async function copyText(s, b) {
  try {
    await navigator.clipboard.writeText(s)
    b.textContent = 'Copied'
    setTimeout(() => {
      if (b.isConnected) b.innerHTML = ic('copy', 17) + 'Copy again'
    }, 2200)
  } catch {
    let area = $('#copyarea')
    if (area) {
      area.focus()
      area.select()
      b.textContent = 'Select and copy'
    } else toast('Use the text field to copy manually.')
  }
}
function copyPanel(title, s, desc, extra = '') {
  pop(
    title,
    '<p>' +
      desc +
      '</p><textarea id="copyarea" readonly rows="8" aria-label="Text to copy">' +
      safe(s) +
      '</textarea><div class="actions">' +
      act('copy', ic('copy', 18) + 'Copy text', 'btn gold') +
      extra +
      '</div>',
    'copybox',
  )
}
function handleAction(action, key, b) {
  if (extraAction(action, key, b)) return
  switch (action) {
    case 'chip':
      pop(
        'Chip, chief scavenger',
        '<div class="chipbio"><img src="assets/gull.webp" alt="Chip"></div><p>“I found nine business ideas and a perfectly good fry. You can have one of the ideas.”</p>' +
          act('random', ic('dices') + 'Pick one for me', 'btn gold'),
        'chip',
      )
      break
    case 'tour':
      tour(Number(key))
      break
    case 'drop':
      dropIdea()
      break
    case 'copy':
      copyText($('#copyarea').value, b)
      break
    case 'shareIdea':
      copyPanel(
        'Share the idea',
        ideaText(find(key)),
        'Copy this short brief into a message. Your notes and saved items stay private.',
      )
      break
    case 'tool': {
      const t = toolbox.find((t) => t[0] === key)
      pop(
        t[1],
        '<h4>' +
          t[5] +
          '</h4><p>' +
          t[6] +
          '</p><p>' +
          t[7] +
          '</p><div class="actions">' +
          ext(t[8], 'Visit ' + t[1]) +
          bookmark('t-' + key, true) +
          '</div>',
      )
      break
    }
    default:
      studioAction(action, key, b)
  }
}
document.addEventListener('input', (e) => {
  if (e.target.closest('.calc'))
    $('#breakeven').innerHTML = breakEven($$('.calc input').map((x) => x.valueAsNumber))
  if (e.target.matches('form input,form textarea')) e.target.setCustomValidity('')
})
document.addEventListener('submit', (e) => {
  const form = e.target
  e.preventDefault()
  for (let el of form.querySelectorAll('[required]'))
    if (!el.value.trim()) {
      el.setCustomValidity('Please enter a few words.')
      el.reportValidity()
      return
    }
  if (extendedSubmit(form)) return
  if (form.id === 'drop') submitIdea(form)
  else studioSubmit(form)
})
// Each demo shows one of the product's decisions, with example records only.
const demoChoices = {
  patch: [
    'Pick a change',
    ['CSV export on mobile', 'Faster search', 'Recurring reminders'],
    [
      'Hi Mia, you asked to take your orders into a spreadsheet from your phone. Open Orders and tap Export CSV. Would you try it on your next delivery?',
      'Hi Jo, we’ve updated search so you can find archived orders by customer name. Can you find the order you mentioned?',
      'Hi Sam, your weekly check-in can now repeat. Choose Weekly under Reminders to give it a try.',
    ],
    'Draft for review',
  ],
  box: [
    'Choose your move',
    ['Studio · 15 boxes', 'Two bedrooms · 30 boxes', 'Three bedrooms · 45 boxes'],
    [
      '$55 for 14 days · 15 boxes. Pick up a stack beside the elevator on your move date.',
      '$110 for 14 days · 30 boxes. Two return trips with a trolley.',
      '$165 for 14 days · 45 boxes. Three stacks will be held in the lobby.',
    ],
    'Sample rental quote',
  ],
  ring: [
    'Which voicemail?',
    ['Leaky tap · Sam', 'New shelving · Ed', 'Garden estimate · Lee'],
    [
      'Sam · Oak Street · Today after 3. Confirm the fixture type and offer the next open visit.',
      'Ed · East End · Friday morning. Ask about wall dimensions before scheduling.',
      'Lee · North Road · Monday lunch. Call to confirm the garden size and access.',
    ],
    'Callback card',
  ],
  truck: [
    'Where are you?',
    ['South lobby', 'North entrance', 'Courtyard'],
    [
      'Blue Corn · Tacos · $12. At the red picnic tables until 1 pm.',
      'Rolling Lunch · Bento · $14. By the bike racks until 1:30 pm.',
      'Soup Cycle · Soup and bread · $9. Under the trees until 2 pm.',
    ],
    'Sample lunch board',
  ],
  stack: [
    'How long do you have?',
    ['5 minutes', '15 minutes', '30 minutes'],
    [
      'One saved essay about wayfinding. What did you notice on your last commute?',
      'A photo essay on city signs and a short history of the subway. Which cues matter most to visitors?',
      'Three saved essays on transit, streets and cities. Where would you try a new route?',
    ],
    'A sample edition',
  ],
  sprout: [
    'Who needs a visit?',
    ['One windowsill', 'A roomful', 'A balcony'],
    [
      'One visit · $25. Review your plant list, add a photo and nominate a backup contact.',
      'Two visits · $50. Add a photo for each group of plants and choose a check-in time.',
      'Three visits · $75. Note access details in person and agree on a weather backup.',
    ],
    'Sample visit plan',
  ],
  tool: [
    'What are you doing?',
    ['Measuring a room', 'Hanging a picture', 'Moving furniture'],
    [
      'Laser measure · Cabinet 2. Borrow for 24 hours and return in the case.',
      'Level and tape · Cabinet 4. Available for a weekend.',
      'Furniture sliders · Cabinet 1. Available after 10 am.',
    ],
    'Sample availability',
  ],
  books: [
    'Choose a course',
    ['CS 101', 'PHIL 212', 'BIO 110'],
    [
      'Intro to Algorithms · 3rd edition · $32. Compare with the course list before pickup.',
      'Philosophy of Mind · 2nd edition · $17. Pickup at the student centre.',
      'Life Sciences · 6th edition · $25. Pickup after the Tuesday lecture.',
    ],
    'Sample match',
  ],
  snap: [
    'Choose a layout',
    ['Four frames', 'Six frames', 'Nine frames'],
    [
      'Two rows of two · Wide white borders and room for a note.',
      'Two rows of three · Classic portrait contact sheet.',
      'Three rows of three · Square crops and a date stamp.',
    ],
    'Print layout',
  ],
  custom: [
    'How would you try this?',
    ['On my own', 'With my team', 'With a guided demo'],
    [
      'Try one real task first. Compare how long it takes with your usual approach.',
      'Invite a colleague to try the same task. Compare what each of you expected.',
      'Start with a short walkthrough. Ask to see the hardest part of your workflow.',
    ],
    'Your pilot plan',
  ],
}
function projectFor(i) {
  if (!db.projects[i.id]) {
    db.projects[i.id] = {
      name: i.title,
      headline: i.headline,
      desc: i.desc,
      cta: i.cta,
      question: i.question,
      art: i.art,
      v: 1,
      notes: [],
      past: [],
    }
    persist()
  }
  return db.projects[i.id]
}
function demoHTML(i, p, img, shared = false) {
  const [prompt, choices, answers, label] = demoChoices[i.mine ? 'custom' : i.id]
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${safe(p.name)} · Test</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>
 *{box-sizing:border-box}body{margin:0;font:16px/1.45 system-ui,sans-serif;letter-spacing:-.02em;background:${artColors[p.art]};color:#16171f}main{max-width:660px;margin:auto;padding:24px 6% 34px;overflow-wrap:anywhere}header{display:flex;gap:12px;justify-content:space-between;align-items:center;font-weight:800;letter-spacing:-.04em;font-size:18px}small{font-size:13px;font-weight:600;letter-spacing:0;flex:none}h1{font-size:clamp(32px,7.7vw,54px);line-height:1.01;letter-spacing:-.059em;margin:10px auto 14px;max-width:18ch}p{margin:8px 0 20px}img{height:clamp(100px,22vw,160px);filter:drop-shadow(0px 8px 7px #372e6320);object-fit:contain}section{text-align:center;padding:22px 0 0}section p{max-width:43ch;margin:0 auto 24px}label{display:block;font-weight:680;margin:0 0 8px}button,select,textarea{padding:13px 16px;border:none;border-radius:13px;cursor:pointer;background:#fff;font:inherit;color:inherit;width:100%}select{appearance:none;padding-right:40px;background:white url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='12' viewBox='0 0 16 12'%3E%3Cpath d='M2 3l6 6 6-6' fill='none' stroke='%23000' stroke-width='2'/%3E%3C/svg%3E") no-repeat right 15px center}button{font-weight:690;background:#171821;color:white;margin-top:12px;overflow-wrap:anywhere}button:hover{background:#31354a}textarea{resize:vertical;cursor:text}article{margin-top:16px;padding:18px 20px;background:#fff;border-radius:17px}article p{margin:6px 0}.feedback{border-top:1px solid #0002;padding:20px 0;margin-top:24px}.pill{background:#ffffff9e;padding:5px 11px;border-radius:20px}.frames{display:grid;gap:6px;background:#fff;margin:12px 0}.frames div{aspect-ratio:1;background:linear-gradient(140deg,#ffa2ba,#ffc97b 50%,#965ba3 50%);border-radius:3px}.frames div:nth-child(even){filter:hue-rotate(155deg)}
 </style></head><body><main><header><span>${safe(p.name)}</span><small class="pill">Demo · v${p.v}</small></header>
 <section><img src="${safe(img)}" alt=""><h1>${safe(p.headline)}</h1><p>${safe(p.desc)}</p></section>
 <label for="choice">${prompt}</label><select id="choice">${choices.map((x) => '<option>' + safe(x) + '</option>').join('')}</select>
 <button id="try">${safe(p.cta)}</button>
 <article id="output" hidden aria-live="polite"><strong>${label}</strong><div id="prints"></div><p id="answer"></p><small>Sample only. Nothing was sent or booked.</small></article>
 ${shared ? '<div class="feedback"><label for="msg">' + safe(p.question) + '</label><textarea id="msg" rows="3" placeholder="Your thoughts"></textarea><p><small>Copy your reply and send it back to the person who shared this prototype. Nothing is sent automatically.</small></p><button id="copy">Copy feedback</button><textarea hidden id="manual" readonly rows="4" aria-label="Feedback to copy"></textarea></div>' : ''}
 </main><script>
 const q=id=>document.getElementById(id)
 q('choice').onchange=()=>{q('output').hidden=true}
 q('try').onclick=()=>{const n=q('choice').selectedIndex;q('output').hidden=false;q('answer').textContent=${JSON.stringify(answers)}[n];if(${i.id === 'snap'}){q('prints').className='frames';q('prints').style.gridTemplateColumns='repeat('+(n===0?2:3)+',1fr)';q('prints').innerHTML='<div></div>'.repeat([4,6,9][n])}q('output').scrollIntoView({block:'nearest',behavior:'smooth'})}
 if(q('copy'))q('copy').onclick=async()=>{if(!q('msg').value.trim()){q('msg').focus();return}const t=document.title+' · v${p.v} · '+q('choice').value+' — '+q('msg').value;try{await navigator.clipboard.writeText(t);q('copy').textContent='Copied. Paste it into a message.'}catch{q('manual').hidden=false;q('manual').value=t;q('manual').select();q('copy').textContent=document.execCommand('copy')?'Copied':'Select and copy the text below'}}
 </script></body></html>`
}
const imageCache = new Map()
async function embedArt(n) {
  if (imageCache.has(n)) return imageCache.get(n)
  const blob = await fetch('assets/find-' + n + '.webp').then((r) => {
    if (!r.ok) throw Error()
    return r.blob()
  })
  const src = await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
  imageCache.set(n, src)
  return src
}
let frameId = 0
function previewFrame(i, p, shared = false) {
  const id = 'preview-' + ++frameId
  const load = (src) => {
    const el = document.getElementById(id)
    if (el) el.srcdoc = demoHTML(i, p, src, shared)
  }
  embedArt(p.art)
    .then(load)
    .catch(() => load('assets/find-' + p.art + '.webp'))
  return (
    '<iframe id="' +
    id +
    '" class="proto" sandbox="allow-scripts" title="' +
    safe(p.name) +
    ' demo"></iframe>'
  )
}
function studio(i) {
  const p = projectFor(i),
    k = i.id
  return (
    '<section class="wrap inside idea-page"><div class="crumb">' +
    link('idea/' + i.id, ic('chevron-left', 18) + 'Idea brief', 'plain') +
    link('venture/' + k, ic('rocket', 16) + 'Venture studio', 'plain') +
    '</div>' +
    intro(
      'Prototype studio',
      'Try the live sample. Edit the offer, save a version and ask someone to test it.',
      '<div class="actions">' +
        act('prompt/' + k, ic('file-code-2', 18) + 'Builder brief', 'btn white') +
        act('export/' + k, ic('share-2', 18) + 'Share prototype', 'btn gold') +
        '</div>',
    ) +
    '<div class="studio-grid"><div class="stack"><form class="box fields" id="editor"><div class="row"><h3>Edit your pitch</h3><span id="autosave" class="small">v' +
    p.v +
    ' · Local draft</span></div>' +
    field('Name', 'name', p.name, 'Name', 54) +
    field('Headline', 'headline', p.headline, 'One clear promise', 106, 2) +
    field('Pitch', 'desc', p.desc, 'What can it do?', 255, 3) +
    field('Button', 'cta', p.cta, 'Try a sample', 38) +
    field('Question for testers', 'question', p.question, 'What needs work?', 255, 2) +
    '<div><b class="small">Illustration</b><div class="picker">' +
    ideas
      .map((x) =>
        act(
          'illustration/' + x.art,
          art(x),
          p.art === x.art ? 'picked' : '',
          'style="background:' +
            artColors[x.art] +
            '" aria-label="Use ' +
            ['computer', 'box', 'phone', 'food truck', 'disk', 'plant', 'toolbox', 'books', 'camera'][x.art] +
            '"',
        ),
      )
      .join('') +
    '</div></div><button type="submit" class="btn dark">' +
    ic('save', 18) +
    'Save version ' +
    p.v +
    '</button></form>' +
    (p.past.length
      ? '<div class="box versions"><h3>Version history</h3>' +
        p.past
          .map((old, n) =>
            act(
              'restore/' + n,
              '<b>v' + old.v + '</b> ' + safe(old.name) + ic('rotate-ccw', 16),
              'plain',
              'title="Load this version as a new draft"',
            ),
          )
          .join('') +
        '</div>'
      : '') +
    '<div class="box"><h3>Feedback & notes</h3><p class="small" id="tester-question">' +
    safe(p.question) +
    '</p><form id="note" class="fields">' +
    field('Add a note', 'note', '', 'Paste a reply or record your own observation.', 1600, 3) +
    '<button class="btn white" type="submit">Save note</button></form>' +
    p.notes
      .map(
        (n) =>
          '<div class="fact"><b>' + safe(n.label) + ' · v' + n.v + '</b><p>' + safe(n.text) + '</p></div>',
      )
      .join('') +
    '</div></div><div class="preview"><div class="eyeline"><b>' +
    ic('monitor', 19) +
    ' Live preview</b>' +
    act('full/' + k, ic('eye', 18) + 'Tester view', 'plain') +
    '</div><div id="iframeWrap">' +
    previewFrame(i, p) +
    '</div><p class="small">This sample uses fixed examples. It can’t place orders or contact anyone.</p></div></div></section>'
  )
}
function updateDraft() {
  const i = find(current()[1]),
    p = db.projects[i.id],
    f = $('#editor')
  for (let k of ['name', 'headline', 'desc', 'cta', 'question']) p[k] = f.elements[k].value
  $('#autosave').textContent = 'v' + p.v + (persist() ? ' · Saved here' : ' · Unsaved')
  $('#tester-question').textContent = p.question
  $('#iframeWrap').innerHTML = previewFrame(i, p)
}
document.addEventListener('input', (e) => {
  if (e.target.closest('#editor')) updateDraft()
})
function snapshot(p) {
  const { notes, past, ...data } = p
  p.past.unshift(data)
  p.v++
}
function studioSubmit(f) {
  const p = db.projects[current()[1]]
  if (f.id === 'editor') {
    snapshot(p)
    if (persist()) toast('Version ' + (p.v - 1) + ' saved. You’re editing v' + p.v + '.')
  }
  if (f.id === 'note') {
    p.notes.unshift({ text: f.note.value.trim(), v: p.v, label: 'Note' })
    if (persist()) toast('Note saved')
  }
  render(true)
}
async function downloadDemo(i, b) {
  const p = db.projects[i.id]
  b.textContent = 'Preparing file…'
  b.disabled = true
  try {
    const src = await embedArt(p.art)
    const url = URL.createObjectURL(
      new Blob([demoHTML(i, p, src, true)], { type: 'text/html;charset=utf-8' }),
    )
    const a = document.createElement('a')
    a.href = url
    a.download =
      (p.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-') || 'prototype') +
      '-v' +
      p.v +
      '.html'
    document.body.append(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 60000)
    b.textContent = 'Download again'
  } catch {
    b.textContent = 'Retry download'
    $('#exportinfo').textContent =
      'Could not load the illustration. Check your connection or copy the pitch below.'
  }
  b.disabled = false
}
function studioAction(action, key, b) {
  const i = find(current()[1]),
    p = i && db.projects[i.id]
  if (action === 'borrow') {
    const article = articles.find((a) => a.id === key)
    const ids = [...new Set([...Object.keys(db.projects), article.example, ...all().map((i) => i.id)])]
    pop(
      'Add a founder lesson',
      '<p>' +
        article.move +
        '</p><div class="fields" id="borrow"><label class="field">Prototype<select id="borrowTo">' +
        ids
          .map(
            (id) =>
              '<option value="' +
              id +
              '">' +
              safe(db.projects[id]?.name || find(id).title) +
              (db.projects[id] ? '' : ' · New prototype') +
              '</option>',
          )
          .join('') +
        '</select></label>' +
        act('apply/' + key, 'Add to notes', 'btn gold') +
        '</div>',
    )
  } else if (action === 'apply') {
    const id = $('#borrowTo').value,
      project = projectFor(find(id)),
      a = articles.find((a) => a.id === key)
    project.notes.unshift({ text: a.move, label: 'Founder radar · ' + a.short, v: project.v })
    if (persist()) toast('Lesson added to Feedback & notes')
    modal.close()
    location.hash = 'studio/' + id
  } else if (!p) return
  else if (action === 'illustration') {
    p.art = Number(key)
    $$('.picker button').forEach((x) => x.classList.toggle('picked', x === b))
    updateDraft()
  } else if (action === 'restore') {
    const v = p.past[Number(key)]
    snapshot(p)
    Object.assign(p, { ...v, v: p.v })
    if (persist()) toast('Loaded v' + v.v + ' as a new draft. Previous draft saved.')
    render()
  } else if (action === 'full') pop('Tester view', previewFrame(i, p, true), 'fullview')
  else if (action === 'export') {
    const s = p.name + ' · v' + p.v + '\n' + p.headline + '\n' + p.desc + '\n\n' + p.question
    pop(
      'Share a test copy',
      '<p id="exportinfo">Download the interactive HTML file and send it to a friend. They can open it in a browser, try the sample and copy their feedback into a reply.</p><div class="actions">' +
        act('download', ic('download', 18) + 'Download HTML', 'btn gold') +
        act('full/' + i.id, 'Tester view', 'plain') +
        '</div><h4>Or share just the pitch</h4><textarea id="copyarea" rows="5" readonly aria-label="Pitch to share">' +
        safe(s) +
        '</textarea>' +
        act('copy', ic('copy', 17) + 'Copy pitch', 'btn white') +
        '<p class="small">Your private notes and version history stay out of the file. Paste replies into Feedback & notes.</p>',
      'copybox',
    )
  } else if (action === 'download') downloadDemo(i, b)
  else if (action === 'prompt') {
    const notes = p.notes.map((n) => '• ' + n.label + ' (v' + n.v + ') — ' + n.text).join('\n')
    const demo = demoChoices[i.mine ? 'custom' : i.id]
    const s = [
      'Build a responsive working first version of ' + p.name + '.',
      p.headline,
      p.desc,
      'Target customer — ' + i.customer,
      'Why this may work — ' + i.gap,
      'Primary action — ' + p.cta,
      'Example interaction — ' + demo[0] + ' / ' + demo[1][0] + ' / ' + demo[2][0],
      'First test — ' + i.experiment,
      'Key risk — ' + i.invert,
      'Question for testers — ' + p.question,
      notes ? 'Feedback to consider\n' + notes : '',
      db.ventures?.[i.id] ? 'Venture log\n' + logText(i) : '',
      'Build only the smallest flow that can test this promise. Label sample data, handle empty and error states, support keyboard and mobile use, and document what must be connected before a real pilot.',
      i.source ? 'Inspiration only — ' + i.source[0] : '',
    ]
      .filter(Boolean)
      .join('\n\n')
    copyPanel(
      'Builder brief',
      s,
      'Copy into your preferred app builder. Review the included feedback and venture notes before sharing them.',
    )
  }
}
