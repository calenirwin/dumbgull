const grades = ['Gold', 'Worth a peck', 'Keep circling', 'Actual garbage']
const gradeIcons = ['gem', 'sparkles', 'rotate-cw', 'ban']
// Cost and hours describe a validation exercise, not a launch budget.
const scoutData = {
  patch: {
    grade: 1,
    h: 5,
    c: 0,
    skill: 'Software',
    channel: 'Software teams',
    timing:
      'Release summaries are already built into common development tools. The unresolved step is linking those summaries to a customer’s original wording.',
    proof:
      'Archived code proves developer interest. It cannot tell us how much time a support team spends matching fixes.',
    reach:
      'Approach ten small software teams with a public changelog. Hand-deliver five reply drafts per team. Convert repeat users into a case study for one help-desk integration.',
  },
  box: {
    grade: 1,
    h: 10,
    c: 150,
    skill: 'Operations',
    channel: 'Local businesses',
    timing:
      'The economics change if a property manager can keep two handoffs in the same lobby. This depends on a local partnership.',
    proof: 'An existing rental market and a price-sensitive renter. Demand for lobby pickup remains open.',
    reach:
      'Approach five property managers. Ask to put the offer beside the elevator booking form. Expand one address at a time until 100 tenants have seen a real price.',
  },
  ring: {
    grade: 0,
    h: 4,
    c: 0,
    skill: 'Sales',
    channel: 'Local businesses',
    timing:
      'Existing phone platforms handle more of the conversation. That makes a call list easy to simulate before you commit to software.',
    proof:
      'A commercial receptionist product exists for the same buyer. A paid Friday trial would be stronger evidence for a standalone service.',
    reach:
      'Call ten independent tradespeople through referrals. Offer to sort yesterday’s calls. Ask suppliers to introduce another ten operators only after a repeat sale.',
  },
  truck: {
    grade: 2,
    h: 8,
    c: 30,
    skill: 'Operations',
    channel: 'Local businesses',
    timing:
      'One verified vendor feed can serve an office screen, a tenant newsletter and a mobile page. Getting a reliable closing time is the constraint.',
    proof: 'A customer asked for location data. Nobody in the source agreed to maintain it.',
    reach:
      'Ask a campus coordinator to recruit three regular vendors. Test the lunch board in one lobby and count the first 100 visits.',
  },
  stack: {
    grade: 1,
    h: 3,
    c: 0,
    skill: 'Software',
    channel: 'Creators',
    timing:
      'Firefox has demonstrated local grouping of related tabs. A small tool could group bookmark titles on the device, avoiding the need to host a copy of a private reading history.',
    proof:
      'Pocket showed enormous demand for saving. Demand for paying to work through existing saves is still uncertain.',
    reach:
      'Recruit five writers from one reading club. Handcraft three selections for each. If three request a second issue, offer a paid cleanup. Reach the next 100 readers through clubs willing to share an example with permission.',
  },
  sprout: {
    grade: 1,
    h: 6,
    c: 20,
    skill: 'Operations',
    channel: 'Neighbours',
    timing:
      'Residents can try a service through a trusted introduction and an ordinary photo message. A booking platform can wait.',
    proof:
      'A traveller needed a handoff and established services sell visits. A backup sitter is still an assumption.',
    reach:
      'Start with two neighbours. Invite each to refer the next owner. Offer a local plant shop a trial checklist to give its next 100 customers.',
  },
  tool: {
    grade: 3,
    h: 10,
    c: 80,
    skill: 'Sales',
    channel: 'Neighbours',
    timing:
      'An incumbent already offers the cabinet. Revisit only if a small building can document why it was turned down.',
    proof: 'One hard-to-find measuring tool is weak evidence for permanent inventory.',
    reach:
      'Interview ten property managers before buying equipment. Request evidence of a service gap. Drop the cabinet if none can name a reason to switch.',
  },
  books: {
    grade: 2,
    h: 6,
    c: 10,
    skill: 'Sales',
    channel: 'Neighbours',
    timing:
      'Course-code search already exists. A scheduled exchange between two class cohorts is a cheaper test than a new campus platform.',
    proof:
      'One seller struggled to find a buyer. A transaction requires a second student with exactly the right course edition.',
    reach:
      'Work with a student association on one required course. Verify the booklist and offer the pickup day to its first 100 students.',
  },
  snap: {
    grade: 1,
    h: 5,
    c: 90,
    skill: 'Design',
    channel: 'Creators',
    timing:
      'QR galleries handle collection. A print partner can test the last ten minutes of the event with a single borrowed printer.',
    proof:
      'A positive account of a competing app supports the use case. There is no evidence here that guests will pay extra for prints.',
    reach:
      'Offer three planners one demo sheet for a small event. Ask to join the planner’s list of extras. Test on 100 guests before investing in a booth.',
  },
}
const chanceIds = ['stack', 'patch', 'ring']
function scorecard(i) {
  return (
    scoutData[i.id] || {
      grade: 2,
      skill: '',
      channel: '',
      h: i.effort === 'Weekend' ? 6 : i.effort === '1 week' ? 8 : 12,
      c: 0,
      timing: 'Write down the change that could make this easier to deliver now.',
      proof: 'Self-submitted concept. Ask three buyers about the last time they used ' + i.alt + '.',
      reach:
        'Reach five prospective customers through a trusted introduction. Ask for a second group only after you see repeat usage.',
    }
  )
}
const isSecond = (i) => chanceIds.includes(i.id) || (i.rival && ['Archived code','Discontinued product','Code handoff'].includes(i.stage)) || !!db.returns?.[i.id]
function rating(i) {
  const g = scorecard(i).grade
  return `<span class="grade grade-${g}">${ic(gradeIcons[g], 16)}${grades[g]}</span>`
}
const baseline = {
  skill: 'Software',
  channel: 'No preference',
  hours: '6',
  budget: '50',
  kind: 'All ideas',
  goal: 'First sale',
}
function fitData(i) {
  const d = scorecard(i),
    p = db.prefs || baseline
  const good = [],
    bad = []
  if (i.mine) return { value: -30, good: ['Your own idea'], bad: [] }
  let value = [4, 2, 0, -14][d.grade]
  if (p.kind !== 'All ideas') {
    if (i.type === p.kind) {
      value += 6
      good.push(p.kind.toLowerCase() + ' project')
    } else value -= 3
  }
  if (p.skill === d.skill) {
    good.push(d.skill.toLowerCase() + ' skills')
    value += 4
  }
  if (p.channel === d.channel) {
    good.push('access to ' + d.channel.toLowerCase())
    value += 5
  }
  if (d.h <= Number(p.hours)) value += 3
  else {
    value -= 9
    bad.push('needs about ' + d.h + ' hours')
  }
  if (d.c <= Number(p.budget)) value += 3
  else {
    value -= 12
    bad.push('allow about $' + d.c)
  }
  const targets = {
    'First sale': ['ring', 'snap', 'sprout', 'box'],
    'Build an app': ['stack', 'patch', 'truck'],
    'Learn by doing': ['books', 'box', 'stack', 'snap'],
  }
  if (targets[p.goal]?.includes(i.id)) {
    good.push(
      p.goal === 'First sale'
        ? 'early paid trial'
        : p.goal === 'Build an app'
          ? 'small app'
          : 'hands-on experiment',
    )
    value += 3
  }
  if (articles.find((a) => a.id === i.related)?.who.some((n) => db.follows.includes(n))) {
    value++
    good.push('founder watchlist')
  }
  return { value, good, bad }
}
function fitSummary(i) {
  const d = scorecard(i),
    { good, bad } = fitData(i)
  if (i.mine) return 'Add real time and cost observations in your venture log.'
  return `${d.h} h · ${d.c ? '$' + d.c : '$0'} trial. ${bad.length ? 'Check your limits — ' + bad.join(' and ') + '.' : good.length ? 'Matches · ' + good.slice(0, 2).join(' · ') : 'Within your time and budget.'}`
}
function topPick(e) {
  if (!db.prefs) return find(e.lead)
  return [...ideas].sort(
    (a, b) =>
      fitData(b).value -
      fitData(a).value +
      (e.finds.includes(b.id) ? 1 : 0) -
      (e.finds.includes(a.id) ? 1 : 0),
  )[0]
}
function preferences() {
  const p = db.prefs || baseline,
    choice = (name, k, values) => `<label class="field">${name}${select(k, values, p[k], name)}</label>`
  pop(
    'Tune your picks',
    `<div class="pref-note">${crew(3)}<p>Tell Chip what you can realistically test. Your settings rerank the market and your private pick. The newsletter stays the same for everyone.</p></div>
 <form class="fields" id="fitform">
 <div class="two">${choice('Strongest skill', 'skill', ['Software', 'Design', 'Sales', 'Operations'])}${choice('Preferred business', 'kind', types)}</div>
 ${choice('People you can reach', 'channel', ['No preference', 'Software teams', 'Local businesses', 'Neighbours', 'Creators'])}
 ${choice('Main goal', 'goal', ['First sale', 'Build an app', 'Learn by doing'])}
 <div class="two">${pubField('Test hours', 'hours', p.hours, '', 'type="number" min="1" max="300" required')}${pubField('Test budget · CAD', 'budget', p.budget, '', 'type="number" min="0" max="100000" required')}</div>
 <p class="small">Test costs and effort are estimates. These settings stay on this device.</p>
 <button class="btn gold">Show my picks</button>${db.prefs ? act('forgetFit', 'Clear preferences', 'plain') : ''}</form>`,
  )
}
let shelf = 'All finds'
function marketControls() {
  return `<div class="market-options">${filters(shelf, 'shelf', ['All finds', 'Second chances', 'Returned', 'For you'])}${act('preferences', ic('sliders-horizontal', 18) + (db.prefs ? 'Edit preferences' : 'Tune your picks'), 'plain')}</div>`
}
function ranked(list) {
  const result = list.filter((i) =>
    shelf === 'Second chances'
      ? isSecond(i)
      : shelf === 'Returned'
        ? db.returns?.[i.id]
        : shelf === 'For you'
          ? !i.mine
          : true,
  )
  return db.prefs ? result.sort((a, b) => fitData(b).value - fitData(a).value) : result
}
function chipTake(i) {
  const text = i.rival ? scorecard(i).proof : i.mine
    ? i.why
    : i.id === 'tool'
      ? 'The whole cabinet idea is already for rent. Find an underserved building before buying a single screwdriver.'
      : verdict[i.art]
  return `<div class="tipbox newtake"><div class="judge">${crew(0)}<div><h3>Chip’s take</h3>${rating(i)}</div></div><p>${safe(text)}</p>${act('grades', 'How verdicts work', 'plain small')}</div>`
}
function trail(i) {
  if (i.id === 'stack')
    return `<div class="trail"><span class="kicker">${ic('history')}Second chances</span><h2>What Pocket left behind</h2>
 <p>Pocket made saving easy. A smaller opportunity might be helping someone finish the reading they already chose.</p>
 <div class="timeline">
 <div><b>2017 · Acquired</b><p>When Mozilla bought Read It Later, the company behind Pocket, it reported 10 million monthly active users. Nate Weiner was CEO.</p>${ext(archiveLinks.bought, 'Acquisition announcement')}</div>
 <div><b>2022 · A habit at scale</b><p>Mozilla reported more than 6.5 billion saves. That counts items saved, leaving completion and willingness to pay unanswered.</p>${ext(archiveLinks.volume, 'Pocket at ten')}</div>
 <div><b>July 2025 · Service closed</b><p>Mozilla cited a renewed focus on Firefox. The decision alone tells us little about the operating economics of a small competitor.</p>${ext(archiveLinks.closed, 'Shutdown notice')}</div>
 <div><b>Today · A smaller experiment</b><p>Start with bookmarks the reader still has. Ask for a small, voluntary export. If readers want a second edition, test grouping titles on the device.</p>${ext(archiveLinks.device, 'Firefox’s local grouping work')}</div>
 </div><div class="box soft"><h3>What would change my mind?</h3><p>Of five readers, three should request another selection and at least one should pay $15. If readers only open the email, stop. Charging a subscription for an ever-growing inbox would reward the wrong behaviour.</p></div></div>`
  if (!chanceIds.includes(i.id) || i.mine) return ''
  return `<div class="box soft"><span class="kicker">${ic('history')}Second chances</span><h3>Where the trail goes cold</h3><p>${i.source[2]}</p><p>The public record shows an archive. It doesn’t establish why work stopped, how many customers used it, or whether anyone paid.</p><p>${ext(i.source[0], i.source[1])}</p></div>`
}
function returnInfo(i) {
  const r = db.returns?.[i.id]
  return r
    ? `<div class="box return-info"><div class="kicker">${ic('rotate-ccw')}Returned to the market · local copy</div><h3>What the last builder learned</h3><p>${safe(r.text)}</p><p><b>Why stop?</b> ${safe(r.why)}</p><p><b>Next test</b> ${safe(r.next)}</p><div class="actions">${act('resume/' + i.id, 'Pick it back up', 'btn dark compact')}${act('handoff/' + i.id, 'Copy handoff', 'plain')}</div></div>`
    : ''
}
function profileReview(i) {
  const d = scorecard(i)
  return `<div class="evidence"><h2>Is this worth a weekend?</h2>
 <div class="fact"><h4>What the evidence says</h4><p>${safe(d.proof)}</p></div>
 <div class="fact"><h4>Why now</h4><p>${safe(d.timing)}</p></div>
 <div class="fact"><h4>Path to the first 100</h4><p>${safe(d.reach)}</p></div>
 <div class="fact"><h4>Founder fit</h4><p>${i.mine ? safe(fitSummary(i)) : db.prefs ? safe(fitSummary(i)) : `A ${d.skill.toLowerCase()} experiment for someone who can reach ${d.channel.toLowerCase()}. Allow about ${d.h} hours and $${d.c} for the first trial.`}</p>${act('preferences', ic('sliders-horizontal', 16) + 'Tune your picks', 'plain')}</div></div>`
}
const phases = ['Discover', 'Investigate', 'Validate', 'Prototype', 'Evaluate', 'Build', 'Launch']
const asks = [
  'Who will you try to reach first?',
  'Which part of the existing solution lets them down?',
  'What did a prospective buyer actually agree to do?',
  'What did you change in the demo?',
  'Did the test clear your bar? What would make you stop?',
  'What is the smallest working product worth delivering?',
  'Who will get the first offer, and how will you reach them?',
]
function progress(id) {
  const v = db.ventures?.[id]
  return v ? phases.filter((_, k) => v.done[k]).length : 0
}
function ventureLink(i, cls = 'btn dark') {
  const archived = db.returns?.[i.id]
  return archived
    ? act('resume/' + i.id, ic('rotate-ccw', 18) + 'Pick it back up', cls)
    : link(
        'venture/' + i.id,
        ic('rocket', 18) + (db.ventures?.[i.id] ? 'Open venture' : 'Start a venture'),
        cls,
      )
}
function nestVentures() {
  const pool = all().filter((i) => db.ventures?.[i.id] && !db.returns?.[i.id])
  const returns = all().filter((i) => db.returns?.[i.id])
  return `<div class="studio-welcome"><div><h2>Venture studio</h2><p>Keep the evidence, the prototype and your next decision in one place.</p><div class="actions">${link('market', 'Pick an idea', 'btn dark compact')}${act('preferences', ic('sliders-horizontal', 17) + 'Tune your picks', 'plain')}</div></div>${crew(1)}</div>
 ${pool.length ? `<div class="active-projects">${pool.map((i) => `<a href="#venture/${i.id}">${art(i)}<div><h3>${safe(i.title)}</h3><small>${progress(i.id)} of 7 stages · ${phases[db.ventures[i.id].step]}</small><progress max="7" value="${progress(i.id)}"></progress></div>${ic('chevron-right')}</a>`).join('')}</div>` : ''}
 ${returns.length ? `<section class="group"><h2>Returned with notes</h2><div class="grid">${returns.map(miniLink).join('')}</div></section>` : ''}`
}
function openVenture(i) {
  if (!db.ventures) db.ventures = {}
  if (!db.ventures[i.id]) {
    db.ventures[i.id] = { step: 0, done: {}, log: {} }
    persist()
  }
  return db.ventures[i.id]
}
function venturePage(i) {
  const v = openVenture(i),
    idx = v.step,
    d = scorecard(i),
    n = progress(i.id),
    p = db.projects[i.id],
    returned = db.returns?.[i.id]
  const items = [
    ['Who has the problem?', i.customer, 'idea/' + i.id, 'Read the idea'],
    ['Check the alternatives', i.gap, 'idea/' + i.id + '/review', 'Business review'],
    ['Run a small test', i.experiment, 'idea/' + i.id + '/test', 'Experiment & costs'],
    ['Make it tangible', i.desc, 'studio/' + i.id, p ? 'Edit prototype' : 'Start prototype'],
    ['What did you learn?', i.invert, 'studio/' + i.id, 'Review test feedback'],
    ['Brief your builder', i.scale, 'studio/' + i.id, 'Open prototype'],
    ['Find your first buyers', d.reach, 'tools', 'Browse tools'],
  ][idx]
  return `<section class="wrap inside venture"><div class="crumb">${link('nest', ic('chevron-left', 18) + 'My nest', 'plain')}${act('log/' + i.id, ic('download', 18) + 'Download log', 'plain')}</div>
 <div class="venture-head" style="--tint:${artColors[i.art]}"><div>${byline('Venture studio', 'rocket')}<h1>${safe(i.title)}</h1><p>${safe(i.desc)}</p></div>${crew([3, 0, 0, 1, 0, 1, 2][idx])}</div>
 ${
   returned
     ? returnInfo(i)
     : `<div class="workbench"><div class="stages"><div class="row"><b>${n} of 7 complete</b>${n === 7 ? ic('circle-check') : ''}</div><progress value="${n}" max="7"></progress>
 <div class="stagebuttons">${phases.map((name, k) => act('stage/' + k, ic(v.done[k] ? 'circle-check' : ['compass', 'scan-search', 'flask-conical', 'hammer', 'scale', 'wrench', 'flag'][k], 19) + name, k === idx ? 'current' : '', 'aria-pressed="' + (idx === k) + '"')).join('')}</div></div>
 <section class="stage-body">${v.handoffs?.length ? `<details class="previous"><summary>Previous handoffs ${ic('chevron-down')}</summary>${v.handoffs.map((t) => `<p>${safe(t)}</p>`).join('')}</details>` : ''}<h2>${items[0]}</h2><p>${safe(items[1])}</p><div class="actions">${link(items[2], items[3], 'btn white compact')}${idx === 5 ? act('ventureBrief/' + i.id, 'Builder brief', 'plain') : idx === 3 ? act('ventureShare/' + i.id, 'Share test copy', 'plain') : link('signal/' + i.related, ic('radar', 18) + 'Founder lesson', 'plain')}</div>
 ${idx === 4 && p?.notes.length ? `<details open><summary>Feedback & notes ${ic('chevron-down')}</summary>${p.notes.map((n) => `<p>${safe(n.text)}</p>`).join('')}</details>` : ''}
 <form class="fields" id="stageForm">${field(asks[idx], 'evidence', v.log[idx] || '', 'Capture an observation, a number or the next decision.', 2500, 5)}
 <div class="actions"><button type="submit" class="btn gold">${idx === 6 ? 'Complete launch review' : 'Save & continue'}</button>${v.done[idx] ? act('undoStage/' + idx, 'Mark incomplete', 'plain') : ''}<span class="small" id="stageSaved">Autosaves here</span></div></form>
 <div class="release"><h3>Moving on?</h3><p>Leave a useful trail for the next person. The original work stays in your nest.</p>${act('return/' + i.id, ic('rotate-ccw', 17) + 'Return to market', 'plain')}</div>
 </section></div>`
 }</section>`
}
function logText(i) {
  const v = db.ventures?.[i.id]
  return [
    i.title,
    i.desc,
    ...phases.map((label, k) => (v?.log?.[k] ? label + '\n' + v.log[k] : '')),
    ...(v?.handoffs || []),
    ...(db.returns?.[i.id] ? [handoffText(i)] : []),
  ]
    .filter(Boolean)
    .join('\n\n')
}
function handoffText(i) {
  const r = db.returns[i.id]
  return [
    i.title,
    i.desc,
    'What I learned\n' + r.text,
    'Why I stopped\n' + r.why,
    'What I would try next\n' + r.next,
    i.source?.[0],
  ]
    .filter(Boolean)
    .join('\n\n')
}
function handBack(i) {
  pop(
    'Return to market',
    `<p>Give the next builder a head start. This creates a local listing you can share by copying the handoff. Your private log stays separate.</p>
 <form class="fields" id="returnForm">${field('What did you try or learn?', 'text', '', 'An observation worth keeping', 700, 3)}${field('Why did you stop?', 'why', '', 'Time, timing, costs or evidence', 330, 2)}${field('What should someone try next?', 'next', '', 'A specific next test', 380, 2)}<button class="btn gold">Return with notes</button></form>`,
  )
}

let activeNode = 'person0'
function connections() {
  const peoplePoints = people.map(([n, c], i) => ({
    name: n,
    label: c,
    id: 'person' + i,
    y: (i + .5) * 100 / people.length,
    color: artColors[i % artColors.length],
    person: true,
  }))
  const themes = articles.map((a, k) => ({
    name: a.short,
    label: a.tag,
    id: a.id,
    y: (k + .5) * 100 / articles.length,
    color: artColors[a.art],
    item: a,
  }))
  const nodes = peoplePoints.concat(themes),
    selected = nodes.find((n) => n.id === activeNode)
  const relevant = new Set([selected.id])
  let paths = []
  for (const p of peoplePoints)
    for (const t of themes)
      if (t.item.who.includes(p.name)) {
        const active = selected.id === p.id || selected.id === t.id
        if (active) {
          relevant.add(t.id)
          relevant.add(p.id)
        }
        paths.push({
          active,
          path: `<path class="${active ? 'on' : ''}" d="M0 ${p.y}C42 ${p.y} 58 ${t.y} 100 ${t.y}" vector-effect="non-scaling-stroke"/>`,
        })
      }
  const selectedArticles = themes.filter((t) => relevant.has(t.id)).map((t) => t.item)
  return `<section class="wrap inside map-page">
 <div class="crumb">${link('radar', ic('chevron-left', 18) + 'Founder radar', 'plain')}${pill('December 2026', 'calendar-days')}</div>
 <div class="intro"><div><h1>Follow the connections.</h1><p>Choose a founder or a theme to see who’s trying similar things. Lines connect companies with reporting in this edition.</p></div></div>
 <div id="network"><div class="graph" style="min-height:${Math.max(420, Math.max(people.length,articles.length)*64)}px"><div class="paths"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${paths
   .sort((a, b) => a.active - b.active)
   .map((p) => p.path)
   .join('')}</svg></div>
 ${nodes
   .map((n) =>
     act(
       'node/' + n.id,
       `<i style="background:${n.color}">${
         n.person
           ? n.name
               .split(' ')
               .map((part) => part[0])
               .join('')
           : ic('radio', 18)
       }</i><span>${n.name}<small>${n.label}</small></span>`,
       'node ' +
         (n.person ? 'left' : 'right') +
         (selected.id === n.id ? ' picked' : '') +
         (relevant.has(n.id) ? ' lit' : ''),
       'style="top:' + n.y + '%" aria-pressed="' + (selected.id === n.id) + '"',
     ),
   )
   .join('')}</div>
 <aside class="selected-panel">${byline(selected.label, 'network')}<h2>${selected.name}</h2>${selected.person ? act('follow/' + selected.name, db.follows.includes(selected.name) ? ic('check', 16) + 'Following' : ic('plus', 16) + 'Follow founder', 'btn white compact') : `<p>${selected.item.who.join(' · ')}</p>`}
 ${selectedArticles.map((a) => `<a href="#signal/${a.id}"><small>${a.short} · ${a.facts.length} sources</small><h3>${a.title}</h3><p>${a.read}</p><b>Read the brief</b></a>`).join('')}</aside></div></section>`
}
