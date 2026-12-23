// Newsletter and portable issues share the public editorial data.
// No reader profile, private experiments or local notes are included in exports.
const publishing = () => ({
  address: '',
  image: '',
  rate: 100,
  slots: 4,
  sold: 1,
  ...db.press,
  subscribe: webLink(db.press?.subscribe) || publicCatchURL(),
})
const issueName = (e) => 'The-Daily-Catch-' + e.no
const subject = (e) => 'The Daily Catch · ' + e.title
function offerURL(e) {
  const address = publishing().address
  return address
    ? 'mailto:' +
        encodeURIComponent(address).replace('%40', '@') +
        '?subject=' +
        encodeURIComponent('Sponsor The Daily Catch · ' + e.no)
    : ''
}
function publicMail(e, img = '', mode = 'web') {
  const art = img
    ? `<img src="${safe(img)}" alt="Chip with the morning edition" width="190" style="width:100%;max-width:205px;display:block;margin:0 auto">`
    : ''
  const kit = mode === 'kit'
  const story = articles.find((a) => a.id === e.fish),
    tool = toolbox.find((t) => t[0] === e.tool),
    ad = adFor(e)
  const p = (s) =>
    `<p style="font:16px/1.57 Arial,sans-serif;letter-spacing:-.16px;margin:0 0 16px;color:#222734">${s}</p>`
  const h = (s) =>
    `<h2 style="font:bold 26px/1.09 Arial,sans-serif;letter-spacing:-1px;color:#121823;margin:0 0 14px">${s}</h2>`
  const a = (href, text) =>
    `<a style="font:bold 14px/1.5 Arial,sans-serif;color:#175879;text-decoration:underline" href="${safe(href)}">${safe(text)}</a>`
  const k = (s) =>
    `<div style="font:bold 12px/1.4 Arial,sans-serif;letter-spacing:1.45px;text-transform:uppercase;color:#474e5c;margin-bottom:11px">${safe(s)}</div>`
  const row = (html, style = '') => `<tr><td class="pad" style="padding:25px 35px;${style}">${html}</td></tr>`
  const sources = (pairs) =>
    `<div style="margin:4px 0 0">${pairs.map(([name, url]) => a(url, name)).join(' &nbsp; · &nbsp; ')}</div>`
  const sponsor = ad.paid
    ? k('Sponsored by ' + ad.brand) + h(safe(ad.title)) + p(safe(ad.body)) + a(ad.url, ad.cta)
    : k('House ad · Dumb Gull') +
      h('Your tool could go here.') +
      p(
        'One partner per issue. Tell a builder how your product helps with a real task. We keep the verdicts independent.',
      ) +
      (offerURL(e) ? a(offerURL(e), 'Request a sponsor spot') : '')
  const signup = tracked(publishing().subscribe, e.no, 'forward')
  const foot = kit
    ? '{{ address }}<br><a href="{{ unsubscribe_url }}" style="color:#23577b">Unsubscribe</a>'
    : mode === 'eml'
      ? 'Sample email · No subscription was created.'
      : 'Independent pilot edition · Dumb Gull'
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${safe(subject(e))}</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}a{overflow-wrap:anywhere}@media(max-width:550px){.pad{padding:20px!important}.mainhead{font-size:36px!important}.kicker{font-size:12px!important}.shell{padding:0!important}.paper{border:0!important;border-radius:0!important}}@media print{tr{break-inside:avoid}.shell{padding:0!important}body{background:white}}</style></head>
 <body style="margin:0;background:#edf3f7;color:#121823;font-family:Arial,sans-serif">
 <div style="display:none;max-height:0;overflow:hidden;opacity:0">${safe(e.pre)}</div>
 <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" class="shell" style="padding:22px 10px"><table role="presentation" class="paper" width="100%" cellpadding="0" cellspacing="0" style="width:100%;max-width:640px;overflow:hidden;border-radius:22px;border:1px solid #dce4ea;background:#fff;text-align:left"><tbody>
 <tr><td style="background:#a8deff;padding:25px 14px 0;text-align:center"><div style="font:bold 12px Arial;letter-spacing:2.2px">DUMB GULL &nbsp; / &nbsp; No. ${e.no}</div>
 <h1 style="font:bold 48px/1 Georgia,serif;letter-spacing:-2.2px;margin:12px 0 8px" class="mainhead">The Daily <em>Catch</em></h1>
 <div class="kicker" style="font:bold 14px Arial;color:#17354b;padding-bottom:17px">${e.weekday}, ${e.date} &nbsp; · &nbsp; 3 min read</div>${art}</td></tr>
 ${row(k(e.topic) + `<h2 style="font:bold 34px/1.06 Arial;letter-spacing:-1.7px;margin:0 0 15px">${safe(e.title)}</h2>` + e.paragraphs.map((s) => p(safe(s))).join('') + p('<b>Chip’s gut check.</b> ' + safe(e.counter)) + sources(e.evidence))}
 ${row(sponsor, 'background:#fff2bd;border-block:1px solid #f2d46c;')}
 ${row(
   h('Fresh finds') +
     e.finds
       .map((id) => {
         let i = find(id)
         return p(
           '<b>' +
             i.title +
             '</b> &nbsp;·&nbsp; ' +
             grades[scoutData[id].grade] +
             '<br>' +
             topics[id] +
             ' ' +
             a(i.source[0], 'Source'),
         )
       })
       .join(''),
 )}
 ${row(k('Big fish') + h(safe(e.fishTitle)) + p(safe(e.fishCopy)) + p('<b>Pattern spotted.</b> ' + safe(e.pattern)) + sources(story.facts.map((x) => [x[0], x[2]])), 'background:#e5f3ff;')}
 ${row(k('Tool to try') + h(tool[1]) + p(safe(e.use)) + a(tool[8], 'Explore ' + tool[1]))}
 ${row(k('One small bet') + h('Before you build') + p(safe(e.challenge)), 'background:#d6efdd;')}
 ${row(p('<b>Until next time,</b><br><em style="font:italic bold 28px Georgia">Chip</em>') + p('P.S. ' + safe(e.ps)) + (signup ? a(signup, 'Forwarded this issue? Get your own copy') : '') + (kit ? '<div class="message-content">{{ message_content }}</div>' : ''))}
 ${row('<b>Dumb Gull · Never let a good idea go to waste.</b><br>' + foot, 'background:#f4f6f7;font:13px/1.65 Arial,sans-serif;color:#44505c;')}
 </tbody></table></td></tr></table></body></html>`
}
function plainMail(e) {
  const a = articles.find((x) => x.id === e.fish),
    t = toolbox.find((x) => x[0] === e.tool),
    ad = adFor(e)
  return [
    'DUMB GULL / THE DAILY CATCH · No. ' + e.no,
    e.date,
    e.title,
    ...e.paragraphs,
    'Chip’s gut check — ' + e.counter,
    ...e.evidence.map((f) => f.join(' · ')),
    ad.paid
      ? ['SPONSORED BY ' + ad.brand, ad.title, ad.body, ad.cta + ' · ' + ad.url].join('\n')
      : 'HOUSE AD · Sponsor an issue of The Daily Catch. One slot per edition.' +
        (publishing().address ? ' Contact ' + publishing().address : ''),
    'FRESH FINDS',
    ...e.finds.map(
      (k) =>
        find(k).title + ' · ' + grades[scoutData[k].grade] + ' — ' + topics[k] + '\n' + find(k).source[0],
    ),
    'BIG FISH · ' + e.fishTitle,
    e.fishCopy,
    'PATTERN SPOTTED · ' + e.pattern,
    ...a.facts.map((f) => [f[0], f[2]].join(' · ')),
    'TOOL TO TRY · ' + t[1],
    e.use,
    t[8],
    'ONE SMALL BET',
    e.challenge,
    'Until next time,\nChip',
    'P.S. ' + e.ps,
    tracked(publishing().subscribe, e.no, 'forward'),
  ]
    .filter(Boolean)
    .join('\n\n')
}
function encode64(t) {
  return btoa(Array.from(new TextEncoder().encode(t), (b) => String.fromCharCode(b)).join(''))
}
function wrap64(t) {
  return t.match(/.{1,76}/g).join('\r\n')
}
function mimeSubject(s) {
  let line = '',
    words = []
  for (const c of s) {
    if (new TextEncoder().encode(line + c).length > 42) {
      words.push(line)
      line = ''
    }
    line += c
  }
  return [...words, line].map((t) => '=?UTF-8?B?' + encode64(t) + '?=').join('\r\n ')
}
function makeEml(e, src) {
  const related = 'gull-linked-' + e.no,
    alt = 'gull-text-' + e.no
  const part = (mime, body) =>
    [
      '--' + alt,
      'Content-Type: ' + mime + '; charset=utf-8',
      'Content-Transfer-Encoding: base64',
      '',
      wrap64(encode64(body)),
    ].join('\r\n')
  return [
    'X-Unsent: 1',
    'Subject: ' + mimeSubject(subject(e)),
    'MIME-Version: 1',
    'Content-Type: multipart/related; boundary="' + related + '"',
    '',
    '--' + related,
    'Content-Type: multipart/alternative; boundary="' + alt + '"',
    '',
    part('text/plain', plainMail(e)),
    part('text/html', publicMail(e, 'cid:chip@dumbgull', 'eml')),
    '--' + alt + '--',
    '',
    '--' + related,
    'Content-Type: image/png; name="chip.png"',
    'Content-ID: <chip@dumbgull>',
    'Content-Transfer-Encoding: base64',
    'Content-Disposition: inline; filename="chip.png"',
    '',
    wrap64(src.split(',')[1]),
    '--' + related + '--',
    '',
  ].join('\r\n')
}
async function pressPic(which = 'press.png') {
  const r = await fetch('assets/' + which)
  if (!r.ok) throw Error()
  const data = await r.blob()
  return await new Promise((resolve, reject) => {
    const f = new FileReader()
    f.onload = () => resolve(f.result)
    f.onerror = reject
    f.readAsDataURL(data)
  })
}
function downloadText(name, body, type = 'text/plain;charset=utf-8') {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([body], { type }))
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 60000)
}
async function mailFile(e, action, b) {
  b.disabled = true
  try {
    const name = issueName(e)
    if (action === 'newsKit')
      downloadText(
        name + '-Kit.html',
        publicMail(e, webLink(publishing().image), 'kit'),
        'text/html;charset=utf-8',
      )
    else if (action === 'newsWeb')
      downloadText(name + '.html', publicMail(e, await pressPic()), 'text/html;charset=utf-8')
    else if (action === 'newsEml') downloadText(name + '.eml', makeEml(e, await pressPic()), 'message/rfc822')
    else if (action === 'mediaKit')
      downloadText(
        'Dumb-Gull-Sponsor-Kit.html',
        mediaKit(e, await pressPic('chip-2.webp')),
        'text/html;charset=utf-8',
      )
    else downloadText(name + '.txt', plainMail(e))
  } catch {
    b.textContent = 'Retry download'
    toast('Could not load the illustration. Please retry.')
  } finally {
    b.disabled = false
  }
}
function mediaKit(e, pic) {
  const p = publishing()
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>The Daily Catch · Founding sponsor</title><style>*{box-sizing:border-box}body{margin:auto;max-width:810px;font:17px/1.45 Arial,sans-serif;padding:4%;color:#111523}header{border-radius:25px;overflow:hidden;background:#ffdb59;padding:34px 30px 18px;position:relative}header div{position:relative;z-index:1;width:70%}h1,h2{line-height:1.04;letter-spacing:-.05em}h1{font-size:clamp(34px,6vw,62px);margin:16px 0}img{position:absolute;max-height:90%;max-width:33%;right:1%;bottom:3%}h2{font-size:30px;margin-top:32px}small{font-weight:bold;letter-spacing:.1em}p{max-width:61ch}aside{background:#dff1ff;padding:24px;border-radius:18px;margin:26px 0}a{color:#111523;overflow-wrap:anywhere}footer{font-size:14px;color:#484c55} @media print{body{padding:0;font-size:15px}header,aside{print-color-adjust:exact}}</style><body><header><div><small>DUMB GULL</small><h1>The Daily <i>Catch</i></h1><p>A founding sponsor invitation for tools that help builders get their first customer.</p></div><img src="${pic}" alt=""></header>
 <h2>One issue. One partner.</h2><p>We write for independent founders, developers and operators deciding what to build. Each edition pairs an overlooked opportunity with a test readers can run this week.</p>
 <aside><strong>Proposed pilot · CAD $${p.rate} per issue</strong><p>A clearly labelled placement after the lead story in the web and email editions. Your headline, up to 40 words and one tagged link. No other paid placements in the issue.</p><b>Example topic</b> · ${safe(e.title)}</aside>
 <h2>What we’ll report</h2><p>Seven days after distribution, we’ll share delivery totals and unique sponsor clicks if available from the email provider. Your team can measure signups using the campaign link.</p>
 <p>We’re launching. No reach or performance is guaranteed. Sponsors have no influence on our reviews, rankings or choice of ideas.</p>
 <h2>Propose a pilot</h2><p>${p.address ? `Email <a href="${safe(offerURL(e))}">${safe(p.address)}</a>` : 'Reply to the person who sent you this kit'} with a useful task your product can do for a first-time founder, a landing page and your preferred issue date.</p>
 <footer>Dumb Gull · Never let a good idea go to waste.</footer></body></html>`
}
function pubField(title, key, val = '', hint = '', params = '') {
  return `<label class="field">${title}<input name="${key}" value="${safe(val)}" placeholder="${safe(hint)}" ${params}></label>`
}
function pubNav(e, tab) {
  return `<div class="pub-toolbar"><div class="detailnav">${[
    ['email', 'Email edition'],
    ['sponsor', 'Sponsor slot'],
    ['sales', 'Revenue'],
  ]
    .map(([id, name]) => link('publisher/' + e.no + '/' + id, name, tab === id ? 'active' : ''))
    .join(
      '',
    )}</div><div class="actions">${act('archive/' + e.no, ic('archive', 17) + 'Issue ' + e.no, 'btn white compact')}${act('newIssue', ic('plus', 16) + 'New issue', 'btn dark compact')}</div></div>`
}
function emailPanel(e) {
  const p = publishing()
  return `<div class="stack"><section class="box"><h3>Distribution</h3>${e.custom ? link('publisher/' + e.no + '/edit', ic('pencil-line', 16) + 'Edit this issue', 'plain') : ''}<p>The web issue opens on its own. The email draft includes a plain-text version. New issues stay in this browser until you export or publish them.</p>
 <div class="fields">${act('newsEml/' + e.no, ic('mail', 18) + 'Download email draft', 'btn gold')}${act('newsWeb/' + e.no, ic('globe', 18) + 'Standalone web issue', 'btn white')}${act('shareNews/' + e.no, ic('share-2', 17) + 'Share copy & files', 'plain')}</div></section>
 <section class="box"><h3>Daily Catch signups</h3><p class="small">The public signup form saves email requests. Sending is off.</p>
 <div id="audience" aria-live="polite"></div></section>
 <section class="box"><h3>Export settings</h3><p class="small">These links go into your downloads. Changing them here only affects this browser.</p>
 <form class="fields" id="pressSetup">
 ${pubField('Signup link for exported issues', 'subscribe', p.subscribe, 'https://…', 'type="url"')}
 ${pubField('Public sponsor contact', 'address', p.address, 'Optional email address', 'type="email"')}
 <button class="btn dark">Save distribution settings</button>
 <details><summary>Export for Kit ${ic('chevron-down', 17)}</summary><p class="small">Upload ${ext('assets/press.png', 'the masthead')} to your public image host and paste the image URL below. Leave blank for a text masthead. Save these settings before exporting.</p>
 ${pubField('Public masthead image', 'image', p.image, 'https://…', 'type="url"')}
 <p class="small">Import the HTML into a custom Kit template. Add a sign-off in the broadcast editor, confirm your sender and address, check the unsubscribe link and send yourself a test.</p>
 <div class="actions">${act('newsKit/' + e.no, ic('download', 16) + 'Kit template', 'btn white compact')}${ext('https://help.kit.com/en/articles/2810454-troubleshooting-html-email-templates', 'Template guide')}</div></details></form></section></div>`
}
function sponsorPanel(e) {
  const ad = db.ads?.[e.no] || {}
  return `<div class="stack"><form class="box fields" id="creative" data-edition="${e.no}">
 <h3>One partner per issue</h3><p class="small">One visible, labelled ad after the lead story. Current setting · ${ad.paid ? 'Sponsor draft' : 'House ad'}. Rankings and recommendations stay independent.</p>
 ${field('Sponsor name', 'brand', ad.brand, 'Your partner’s name', 45)}
 ${field('Headline', 'title', ad.title, 'What can a reader do with it?', 76)}
 ${field('Copy · up to 40 words', 'body', ad.body, 'One concrete use case for this audience.', 290, 4)}
 ${field('Link text', 'cta', ad.cta, 'Try the tool', 32)}
 ${pubField('Destination', 'url', ad.url, 'https://…', 'type="url" required')}
 <p class="small">Campaign tags are added to the link. You can measure conversions at the destination. No tracking pixels.</p>
 <button class="btn gold">Preview in this issue</button>${act('clearAd/' + e.no, 'Use the house ad', 'plain')}
 </form>${offerActions(e)}</div>`
}
function offerActions(e) {
  return `<div class="box pitchkit"><div>${crew(2)}<h3>Founding sponsor</h3><p>Test a flat fee with a relevant partner. No invented reach or performance claims.</p></div>
 <div class="fields">${act('mediaKit/' + e.no, ic('download', 17) + 'Sponsor kit', 'btn dark')}${act('pitchSponsor/' + e.no, ic('copy', 17) + 'Draft an invitation', 'plain')}</div></div>`
}
function salesPanel(e) {
  const p = publishing(),
    m = db.metrics?.[e.no] || {}
  const num = 'type="number" min="0" step="1" max="1000000"'
  return `<div class="stack"><form class="box fields" id="rates"><h3>Plan a pilot</h3><p>Start with one sponsor on Fridays. Keep the other editions ad-free until a partner wants to come back.</p>
 ${pubField('Price per placement · CAD', 'rate', p.rate, '', num + ' required')}
 <div class="two">${pubField('Issues offered', 'slots', p.slots, '', num + ' required')}${pubField('Bookings to model', 'sold', p.sold, '', num + ' required')}</div>
 <div id="projection" class="calc-result" aria-live="polite">${projection(p)}</div>
 <p class="small">Illustrative monthly gross revenue before costs. This price also appears in your downloadable kit.</p><button class="btn dark">Save pilot terms</button>
 </form>${offerActions(e)}</div><div class="stack"><div class="box largebox"><h2>Did the ad work?</h2><p>Add the numbers from your email platform and sponsor after the pilot. This site doesn’t track readers.</p>
 <form class="fields" id="metric" data-edition="${e.no}">${pubField('Delivered emails', 'delivered', m.delivered, 'From email report', num + ' required')}
 ${pubField('Unique sponsor clicks', 'clicks', m.clicks, 'From email report', num + ' required')}
 ${pubField('New customers attributed', 'won', m.won, 'Optional', num)}
 ${pubField('Amount received · CAD', 'received', m.received, 'Actual revenue', num + ' required')}
 <button class="btn gold">Save results for issue ${e.no}</button></form></div>
 <div class="box" style="background:#e1f4e8"><h3>Partner report</h3>${m.delivered ? `<p>${safe(report(e, m))}</p>${act('report/' + e.no, ic('copy', 17) + 'Copy report', 'plain')}` : '<p>No results recorded for this edition.</p>'}</div></div>`
}
function report(e, m) {
  const amt = Number(m.received)
  return `Issue ${e.no} · ${e.date}. ${m.delivered} delivered, ${m.clicks} unique sponsor clicks (${((100 * m.clicks) / m.delivered).toFixed(2)}%). ${m.won !== '' ? m.won + ' new customers. ' : ''}CAD $${amt} paid.${+m.clicks ? ' $' + (amt / m.clicks).toFixed(2) + ' per click.' : ''}${+m.won ? ' $' + (amt / m.won).toFixed(2) + ' per customer.' : ''}`
}
function projection(p) {
  return +p.sold > +p.slots
    ? 'Bookings must fit available slots.'
    : `<div><strong>CAD $${(+p.rate * +p.sold).toLocaleString('en-CA')} / month</strong>${p.sold} of ${p.slots} placements · scenario only</div>`
}
function publisher(e, mode) {
  if (mode === 'edit' && e.custom) return composePage(e)
  const tab = ['sponsor', 'sales'].includes(mode) ? mode : 'email'
  return `<section class="wrap inside publisher"><div class="crumb">${link('catch/' + e.no, ic('chevron-left', 18) + 'The Daily Catch', 'plain')}${pill('Local drafts', 'settings-2')}</div>
 <h1>Publisher’s desk</h1><p class="lead">${safe(e.title)}</p>${pubNav(e, tab)}
 <div class="pub-grid">${tab === 'sales' ? salesPanel(e) : (tab === 'email' ? emailPanel(e) : sponsorPanel(e)) + `<section class="mailbox"><div class="mail-info"><div><span>Subject</span><b>${safe(subject(e))}</b></div><div><span>Preview</span>${safe(e.pre)}</div></div><div id="mail-output"></div></section>`}</div></section>`
}
let mastheadData = ''
async function previewEmail(e, ad = false) {
  const box = $('#mail-output')
  if (!box) return
  let pic = mastheadData
  try {
    pic = pic || (await pressPic())
    mastheadData = pic
  } catch {}
  if (!box.isConnected) return
  if ($('#composition')) e = readComposition($('#composition')) || e
  box.innerHTML = `<iframe title="Email preview" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin" srcdoc="${safe(publicMail(e, pic).replace('<head>', '<head><base target=\"_blank\">'))}"></iframe>`
  const frame = box.firstElementChild
  frame.onload = () => {
    try {
      if (ad)
        frame.contentWindow.scrollTo(0, frame.contentDocument.querySelectorAll('.pad')[1].offsetTop - 62)
    } catch {}
  }
}

// Only the public market can seed the newsletter. Personal submissions stay in the nest.
function chooseLead() {
  pop(
    'Pick a lead story',
    `<p>Start with a public find. Edit the suggested copy, choose two more ideas and review the email before you export it.</p><div class="lead-picker">${ideas.map((i) => `<a href="#publisher/new/${i.id}"><span style="background:${artColors[i.art]}">${art(i)}</span><div><b>${i.title}</b><small>${db.drafts?.['new-' + i.id] ? 'Resume draft' : i.type + ' · ' + i.effort}</small></div>${ic('chevron-right', 18)}</a>`).join('')}</div>`,
  )
}
function editionDate(iso) {
  const d = new Date(iso + 'T12:00:00Z')
  if (isNaN(d.valueOf())) return null
  const part = (opts) => d.toLocaleDateString('en-US', { ...opts, timeZone: 'UTC' })
  return {
    iso,
    date: part({ month: 'long', day: 'numeric', year: 'numeric' }),
    weekday: part({ weekday: 'long' }),
  }
}
function freshIssue(id) {
  const i = ideas.find((x) => x.id === id) || ideas[2],
    a = articles.find((s) => s.id === i.related),
    t = toolbox.find((s) => s[0] === i.tools[0])
  const start = ideas.findIndex((x) => x.id === i.id)
  const day = new Date(digest().date + ' 12:00:00 GMT')
  do {
    day.setUTCDate(day.getUTCDate() + 1)
  } while ([0, 6].includes(day.getUTCDay()))
  return {
    no: String(Number(digest().no) + 1).padStart(3, '0'),
    custom: true,
    ...editionDate(day.toISOString().slice(0, 10)),
    lead: i.id,
    topic: i.type + ' ideas',
    title: i.question,
    pre: i.desc,
    paragraphs: [i.source[2], i.gap, i.price],
    challenge: i.experiment,
    counter: i.invert,
    evidence: [
      [i.source[1], i.source[0]],
      [i.comp[0], i.comp[1]],
    ],
    finds: [i.id, ideas[(start + 1) % ideas.length].id, ideas[(start + 2) % ideas.length].id],
    fish: a.id,
    fishTitle: a.title,
    fishCopy: a.read,
    pattern: a.move,
    tool: t[0],
    use: t[6],
    ps: 'Know someone who could test ' + i.title + '? Forward this edition and ask what they would change.',
  }
}
function composePage(base) {
  const editing = allIssues().some((x) => x.no === base.no)
  const key = editing ? base.no : 'new-' + base.lead
  const draft = db.drafts?.[key],
    e = draft ? { ...draft, no: base.no } : base
  const pick = (n) =>
    `<label class="field">Find ${n + 1}<select name="find${n}">${ideas
      .filter((x) => x.id !== e.lead)
      .map((x) => `<option value="${x.id}" ${x.id === e.finds[n] ? 'selected' : ''}>${x.title}</option>`)
      .join('')}</select></label>`
  const i = find(base.lead),
    t = toolbox.find((x) => x[0] === e.tool),
    a = articles.find((x) => x.id === e.fish)
  return `<section class="wrap inside publisher composing"><div class="crumb">${link('publisher/' + (editing ? base.no : digest().no), ic('chevron-left', 18) + 'Publisher’s desk', 'plain')}${pill('No. ' + e.no, 'newspaper')}</div>
 <div class="intro"><div><h1>${editing ? 'Edit this issue' : 'A fresh edition'}</h1><p>${i.title} leads. Changes stay in this browser. Saving adds the edition to your archive without sending it.</p></div>
 ${editing ? '' : act('newIssue', 'Change lead', 'btn white compact')}</div>
 <div class="pub-grid"><form id="composition" class="box fields" data-lead="${i.id}" data-key="${key}">
 <h3>Lead story</h3>
 ${pubField('Edition date', 'iso', e.iso, '', 'type="date" min="2000-01-01" max="2099-12-31" required')}
 ${field('Headline', 'title', e.title, '', 96, 2)}${field('Inbox preview', 'pre', e.pre, '', 180, 2)}
 ${field('Story', 'copy', e.paragraphs.join('\n\n'), 'Add a blank line between paragraphs.', 4200, 9)}
 <div class="row">${e.evidence.map((f) => ext(f[1], f[0])).join('')}</div>
 ${field('Chip’s gut check', 'counter', e.counter, '', 540, 4)}
 ${field('One small bet', 'challenge', e.challenge, '', 550, 4)}
 <h3>Fresh finds</h3><p class="small">${i.title} goes first. Choose two more from the market.</p>
 ${pick(1)}${pick(2)}
 <details><summary>Founder lesson & tool ${ic('chevron-down', 18)}</summary>
 <div class="fields"><p class="small">${a.who.join(' · ')} · ${a.facts.length} sources</p>
 ${field('Big fish', 'fishTitle', e.fishTitle, '', 140, 2)}${field('Founder move', 'fishCopy', e.fishCopy, '', 680, 4)}
 ${field('Pattern spotted', 'pattern', e.pattern, '', 720, 4)}
 ${field('Tool to try · ' + t[1], 'use', e.use, '', 650, 4)}
 </div></details>
 ${field('P.S.', 'ps', e.ps, '', 320, 3)}
 <button class="btn gold">Save issue & preview</button><span class="small" role="status" id="draftstate">${draft ? 'Draft restored' : 'Check the copy and sources before sharing.'}</span></form>
 <section class="mailbox"><div class="mail-info"><div><span>Draft</span><b id="draftsubject">${safe(subject(e))}</b></div><div><span>Preview</span><span id="draftpre">${safe(e.pre)}</span></div></div><div id="mail-output"></div></section>
 </div></section>`
}
function readComposition(f) {
  const defaults = f.dataset.key.startsWith('new-') ? freshIssue(f.dataset.lead) : digest(f.dataset.key)
  const { iso, copy, find1, find2, ...text } = Object.fromEntries(new FormData(f))
  const date = editionDate(iso)
  if (!date) return null
  return {
    ...defaults,
    ...date,
    ...text,
    paragraphs: copy
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean),
    finds: [defaults.lead, find1, find2],
  }
}
let draftTimer
function editComposition(f) {
  f.elements.find2.setCustomValidity('')
  const draft = readComposition(f)
  if (!draft) return
  db.drafts ??= {}
  db.drafts[f.dataset.key] = draft
  $('#draftstate').textContent = persist() ? 'Draft saved here' : 'Storage unavailable'
  $('#draftsubject').textContent = subject(draft)
  $('#draftpre').textContent = draft.pre
  clearTimeout(draftTimer)
  draftTimer = setTimeout(() => {
    if (f.isConnected) previewEmail(draft)
  }, 320)
}
function saveComposition(f) {
  const issue = readComposition(f)
  if (!issue) return warnField(f.elements.iso, 'Choose a valid date.')
  if (new Set(issue.finds).size < 3) return warnField(f.elements.find2, 'Choose three different ideas.')
  db.issues ??= []
  const idx = db.issues.findIndex((e) => e.no === issue.no)
  if (idx >= 0) db.issues[idx] = issue
  else db.issues.unshift(issue)
  if (db.drafts) delete db.drafts[f.dataset.key]
  const saved = persist()
  location.hash = 'publisher/' + issue.no + '/email'
  if (saved) toast('Saved to your local archive. Nothing was sent.')
}

async function loadAudience() {
  const box = $('#audience')
  if (!box) return
  const back = encodeURIComponent('/#publisher/' + digest(current()[1]).no)
  const signin = '<a class="plain" target="_top" href="/signin-with-chatgpt?return_to='+back+'">Owner sign-in</a>'
  try {
    const result = await fetch('/api/daily-catch/owner',{cache:'no-store'})
    if (result.status === 403) { box.innerHTML = signin; return }
    if (!result.ok) throw Error('Unavailable')
    const {total} = await result.json()
    if (!Number.isSafeInteger(total)) throw Error('Unavailable')
    box.innerHTML = `<h4>${total} signup request${total === 1 ? '' : 's'}</h4>
      <p class="small">Addresses are unverified. Confirm opt-in with your email service before sending.</p>
      <a href="/api/daily-catch/list.csv" class="btn white compact" download>${ic('download',17)} Export CSV</a>`
  } catch {
    box.textContent = 'The signup count is unavailable right now.'
  }
}
