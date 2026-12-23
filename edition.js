// Editorial editions are fixed snapshots. Private preferences only affect the on-site pick.
const archiveLinks = {
  bought: 'https://blog.mozilla.org/press/2017/02/mozilla-acquires-pocket/',
  volume: 'https://blog.mozilla.org/en/mozilla/reflecting-on-10-years-of-time-well-spent-with-pocket/',
  closed: 'https://blog.mozilla.org/en/mozilla/building-whats-next/',
  device: 'https://blog.mozilla.org/en/firefox/ai-tab-groups/',
  reader: 'https://docs.readwise.io/reader',
  canny: 'https://help.canny.io/en/articles/1291127-status-change-emails',
}
const editions = [
  {
    no: '003',
    date: 'December 15, 2026',
    weekday: 'Tuesday',
    lead: 'stack',
    topic: 'Second chances',
    title: 'Pocket closed. The reading pile didn’t.',
    pre: 'A $15 experiment for people who save more than they read.',
    paragraphs: [
      'There’s a particular kind of optimism in a folder called “Read later”. Mine seems to assume I’ll be living to 140.',
      'By 2022, Pocket users had saved more than 6.5 billion items. Mozilla shut the service down in July 2025 as it refocused on Firefox. That enormous number tells us people loved saving things. It says nothing about how many they finished.',
      'Here’s the smaller business I’d test. Take a bookmark export, pick three pieces that fit into one coffee break and deliver a Friday edition. The reader has to finish or dismiss those three before getting another.',
    ],
    evidence: [
      ['Pocket at ten', archiveLinks.volume],
      ['Mozilla’s decision', archiveLinks.closed],
    ],
    challenge:
      'Find five people with a neglected bookmark folder. Make the first edition by hand. If three ask for another, offer a $15 cleanup and see who pays.',
    counter:
      'An email full of unread links is just a second unread folder. Measure completed reads and repeat requests.',
    finds: ['stack', 'ring', 'tool'],
    fish: 'listening',
    fishTitle: 'Karri Saarinen is looking upstream.',
    fishCopy:
      'Linear introduced Signals alongside tools for writing and reviewing code. When shipping gets easier, deciding which problem to work on gets more interesting.',
    pattern:
      'Product teams are trying to find requests in conversations people already had. Canny collects feedback from support channels. Linear brings feedback into planning. Try this on the last ten messages in your inbox. Which complaint appears twice?',
    tool: 'tally',
    use: 'Send a one-question form after the third article. Ask which piece they finished. Let the answer decide whether to offer another edition.',
    ps: 'Send this to the friend who has 87 open tabs. You know the one.',
  },
  {
    no: '002',
    date: 'December 14, 2026',
    weekday: 'Monday',
    lead: 'patch',
    topic: 'From the archives',
    title: 'Somebody asked for that bug fix.',
    pre: 'One forgotten customer email might be worth more than a changelog.',
    paragraphs: [
      'An engineer closes an issue at 4:56 on Friday. In another tab, a customer is still composing their third follow-up.',
      'Embark Studios archived its release-note generator in May 2026. Most of us can already get a list of changes. Finding the person who asked for each one is a different job.',
      'Canny already emails voters on tracked requests. Start where there was no vote. Match one private support thread to a released change, then draft the reply for a human to approve.',
    ],
    evidence: [
      ['Embark’s archive', ideas[0].source[0]],
      ['Canny’s notifications', archiveLinks.canny],
    ],
    challenge:
      'Give a support lead ten draft replies. If they would send seven unchanged, ask for a paid trial on the next release.',
    counter: 'A single false “fixed” email could wipe out the goodwill. Hold every draft for approval.',
    finds: ['patch', 'snap', 'books'],
    fish: 'routine',
    fishTitle: 'A recurring question is a product brief.',
    fishCopy:
      'At Notion, co-founded by Ivan Zhao, Custom Agents can pull from connected sources to answer recurring questions. Start by collecting the questions that keep coming back.',
    pattern:
      'Notion, Linear and Shopify all give teams ways to repeat a task with instructions. Watch one operator do the same job twice. List the exceptions they had to handle. That list is where a specialist could earn a fee.',
    tool: 'attio',
    use: 'Connect contact history to a few pilot customers. Check the last conversation before drafting a follow-up.',
    ps: 'Forward this to the engineer whose last release deserved a better email.',
  },
  {
    no: '001',
    date: 'December 11, 2026',
    weekday: 'Friday',
    lead: 'box',
    topic: 'Street-level ideas',
    title: 'What if the boxes never left the building?',
    pre: 'A rental business you can test in a single elevator.',
    paragraphs: [
      'A moving box spends a few hours doing useful work. Then it becomes the world’s least glamorous piece of furniture.',
      'A Toronto renter weighed reusable bins against cardboard. Frogbox and Jump-Box already deliver plastic boxes. Try removing one expensive step from their model.',
      'Make a batch of bins available beside an apartment building’s freight elevator. Residents can book the bins when they reserve the elevator. The entire return route might be one floor.',
    ],
    evidence: [
      ['Toronto discussion', ideas[1].source[0]],
      ['Jump-Box', rivals[1][1]],
    ],
    challenge:
      'Borrow two batches and ask a building manager for two introductions. Log cleaning time and missing bins before buying inventory.',
    counter: 'A tenant moving across town takes the boxes along. Test a return plan for that trip, too.',
    finds: ['box', 'truck', 'sprout'],
    fish: 'manual',
    fishTitle: 'An early lesson from Brian Chesky.',
    fishCopy:
      'In a Masters of Scale interview, Chesky recalls the value of working directly with early Airbnb hosts. Meeting them helped expose the work behind a listing.',
    pattern:
      'Airbnb visited hosts. Stripe’s founders helped people install their software. In both cases a founder was present when a new customer hit friction. Be there when the first renter returns a bin.',
    tool: 'cal',
    use: 'Set up one handoff time per move. Record the actual time each trip takes and compare it with your quote.',
    ps: 'Know someone who manages an apartment building? Ask them what lives in the recycling room on moving day.',
  },
]
const allIssues = () => [...(db.issues || []), ...editions]
const digest = (n) => allIssues().find((x) => x.no === n) || allIssues()[0]
const crew = (n, cls = 'crew') => `<img class="${cls}" src="assets/chip-${n}.webp" alt="" draggable="false">`
const byline = (x, icon) => `<span class="kicker">${ic(icon, 19)}${safe(x)}</span>`
const topics = {
  patch: 'Find the customer who asked for a fix and draft a reply. Test the match against ten old tickets.',
  box: 'Keep rental bins beside an apartment elevator. Prove a return route before buying inventory.',
  ring: 'Turn voicemail into a short callback list for a tradesperson. See whether one job covers the fee.',
  truck: 'Keep a campus lunch board accurate down to the minute a truck sells out.',
  stack: 'Build a three-article edition from old bookmarks. Ask for a second export before writing code.',
  sprout: 'Try a plant-sitting visit with a photo per pot. Start with a neighbour who knows you.',
  tool: 'Tools in apartment lobbies already exist. Find a property the current suppliers cannot serve.',
  books: 'Someone already built textbook search by course. The opening might be a guaranteed pickup day.',
  snap: 'Make one contact sheet guests can take home when the party ends. Borrow the printer.',
}
function issueMeta(e) {
  return `No. ${e.no} &nbsp; · &nbsp; ${e.weekday}, ${e.date}`
}
function issueHeader(e, mini = false) {
  return `<div class="press-banner ${mini ? 'press-mini' : ''}"><div class="press-text">${byline(mini ? 'A newsletter by Dumb Gull' : e.weekday + ' · ' + e.date + ' · No. ' + e.no, 'newspaper')}
 <${mini ? 'h2' : 'h1'}>The Daily <em>Catch</em></${mini ? 'h2' : 'h1'}>
 <p>Three overlooked ideas, one founder move and a small bet you can test before the coffee gets cold.</p>
 ${mini ? '<div class="actions">' + link('catch', 'Read the latest issue', 'btn dark') + act('subscription/' + e.no, 'Join free', 'plain') + '</div>' : signupBlock(e)}</div>
 <div class="press-img"><img src="assets/press.webp" alt="Chip reading The Daily Catch in a newsboy cap"></div></div>`
}
function newsletterButton(e) {
  return act('subscription/' + e.no, ic('mail', 19) + (signupCode() ? 'Manage signup' : 'Get the newsletter'), 'btn dark')
}
function promote(e) {
  const ad = adFor(e)
  return `<aside class="placement"><div class="adlabel">${ad.paid ? 'SPONSORED BY' : 'HOUSE AD'} &nbsp;·&nbsp; ${safe(ad.brand)}</div><h3>${safe(ad.title)}</h3><p>${safe(ad.body)}</p><div class="row">${ad.paid ? ext(ad.url, ad.cta) : link('idea/' + e.lead, ad.cta, 'plain')}${link('publisher/' + e.no + '/sponsor', 'Sponsor an issue', 'small')}</div></aside>`
}
function adFor(e) {
  const ad = db.ads?.[e.no]
  if (ad?.paid && webLink(ad.url)) return { ...ad, url: tracked(ad.url, e.no, 'sponsor') }
  return {
    brand: 'Dumb Gull',
    title: 'This spot could be yours.',
    body: 'One partner per edition. Put a useful tool in front of people deciding what to build next. The reviews stay independent.',
    cta: 'Try today’s idea',
  }
}
function issueView(e) {
  const i = find(e.lead),
    a = articles.find((x) => x.id === e.fish),
    t = toolbox.find((x) => x[0] === e.tool)
  const pick = topPick(e)
  const personalized = !!db.prefs
  return `<div class="wrap inside news">${issueHeader(e)}
 <div class="issue-bar"><div class="row">${ic('coffee', 19)}<b>3 min read</b><span>·</span>${act('readIssue/' + e.no, db.read?.includes(e.no) ? ic('circle-check', 18) + 'Read' : ic('check', 18) + 'Mark as read', 'plain')}</div>
 <div class="row">${act('archive/' + e.no, ic('archive', 17) + 'Past issues', 'plain')}${act('shareNews/' + e.no, ic('share-2', 17) + 'Share issue', 'plain')}${link('publisher/' + e.no, ic('mail', 17) + 'Email & sponsors', 'plain')}</div></div>
 <div class="paper"><article class="feature-story"><div class="storybody">
 <div class="edition-label">${stars} ${e.topic}</div><h2>${safe(e.title)}</h2>
 ${e.paragraphs.map((s) => `<p>${safe(s)}</p>`).join('')}
 <div class="paper-links">${e.evidence.map((f) => ext(f[1], f[0])).join('')}</div>
 <div class="takeaway">${crew(0)}<div><h3>Chip’s gut check</h3><p>${safe(e.counter)}</p></div></div>
 <div class="actions">${link('idea/' + i.id, ic('book-open', 18) + 'Full opportunity report', 'btn dark')}${bookmark(i.id, true)}</div></div>
 ${promote(e)}
 <section class="columns-news"><h2>Fresh finds</h2><p>Three ideas in circulation. Take the one you can put to the test.</p>
 ${e.finds
   .map((k) => {
     const idea = find(k)
     return `<div class="news-find"><a href="#idea/${k}"><div class="square-art" style="background:${artColors[idea.art]}">${art(idea)}</div><div><h3>${idea.title}</h3><p>${topics[k]}</p>${rating(idea)}</div></a>${bookmark(k)}</div>`
   })
   .join('')}</section>
 <section class="columns-news">${byline('Big fish', 'radar')}<h2>${safe(e.fishTitle)}</h2><p>${safe(e.fishCopy)}</p>
 <h3>Pattern spotted</h3><p>${safe(e.pattern)}</p><div class="paper-links">${a.facts.map((f) => ext(f[2], f[0])).join('')}</div>
 ${link('signal/' + a.id, 'Read the founder brief', 'btn white compact')}</section>
 <section class="columns-news">${byline('Tool to try', 'wrench')}<h2>${t[1]}</h2><p>${safe(e.use)}</p><div class="row">${ext(t[8], 'Explore ' + t[1])}${bookmark('t-' + t[0], true)}</div></section>
 <section class="smallbet">${byline('One small bet', 'flask-conical')}<h2>Before you build</h2><p>${safe(e.challenge)}</p>${link('venture/' + i.id, 'Try the experiment', 'btn dark')}</section>
 <div class="by-chip"><span>Until next time,</span><strong>Chip</strong><p>P.S. ${safe(e.ps)}</p></div>
 </article>
 <aside class="news-side">
 <section class="pickbox" style="--pick:${artColors[pick.art]}"><div class="picktop">${byline(personalized ? 'Picked for you' : 'Pick of the day', 'star')}${bookmark(pick.id)}</div>
 <div class="art-back">${art(pick)}</div><h3>${pick.title}</h3><p>${topics[pick.id]}</p>
 ${personalized ? `<p class="match-line">${safe(fitSummary(pick))}</p>` : ''}
 <div class="actions">${link('idea/' + pick.id, 'See the idea', 'btn dark compact')}${act('preferences', ic('sliders-horizontal', 17) + (personalized ? 'Edit fit' : 'Personalize'), 'plain')}</div></section>
 <section class="issue-list"><h3>Other editions</h3>${allIssues()
   .filter((x) => x.no !== e.no)
   .slice(0, 3)
   .map(issueLine)
   .join('')}</section>
 <section class="aside-promo">${byline('The Daily Catch', 'mail')}<p>Pass the whole issue along, including the sources. No account needed for the downloaded edition.</p>${act('newsWeb/' + e.no, ic('download', 18) + 'Download issue', 'plain')}</section>
 </aside></div><div class="endcap"><div><h2>Good things come to those who scavenge.</h2><p>${safe(e.ps)}</p></div><div class="actions">${act('shareNews/' + e.no, ic('share-2', 17) + 'Share issue', 'btn white')}${newsletterButton(e)}</div></div></div>`
}
function issueLine(e) {
  return `<a class="issue-line" href="#catch/${e.no}"><small>${e.date} ${db.read?.includes(e.no) ? ' · Read' : ''}</small><b>${safe(e.title)}</b></a>`
}
function webLink(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : ''
  } catch {
    return ''
  }
}
function tracked(value, n, place) {
  const clean = webLink(value)
  if (!clean) return ''
  const u = new URL(clean)
  Object.entries({
    utm_source: 'dumb_gull',
    utm_medium: 'newsletter',
    utm_campaign: 'daily_catch_' + n,
    utm_content: place,
  }).forEach(([k, v]) => u.searchParams.set(k, v))
  return u.href
}
function publicCatchURL() {
  if (typeof location === 'undefined' || location.protocol !== 'https:') return ''
  if (!['dumb-gull.nelac.chatgpt.site','dumbgull.com','www.dumbgull.com'].includes(location.hostname)) return ''
  return location.origin + '/daily-catch'
}
const signupKey = 'dumbgull:catch-request:1'
let temporarySignupCode = ''
function signupCode() {
  try { return localStorage.getItem(signupKey) || temporarySignupCode }
  catch { return temporarySignupCode }
}
function signupBlock(e, dialog=false) {
  const form = signupCode() ? `<div class="catch-success" role="status">
    <b>${ic('circle-check',20)} Signup request received</b>
    <span>We’ll email you when the first edition is ready.</span>
    ${act('leaveCatch', 'Withdraw this request', 'plain')}
    <span class="signup-error" role="alert"></span></div>` :
    `<form id="${dialog ? 'catchSignupDialog' : 'catchSignup'}" data-edition="${safe(e.no)}" method="post" action="/api/daily-catch">
      <div class="signup-line">
        <input name="email" aria-label="Email address" autocomplete="email" type="email" inputmode="email" placeholder="you@example.com" maxlength="254" required>
        <input type="text" tabindex="-1" autocomplete="off" aria-hidden="true" name="website" hidden>
        <button class="btn dark" type="submit">Join free</button>
      </div>
      <span class="signup-error" role="alert"></span>
      <span class="signup-note">Join the email list for The Daily Catch from Dumb Gull. The first email is in the works. Unsubscribe anytime.</span>
      <details><summary>How we use your email</summary>
        <span>We save your email, signup time and issue number for this newsletter, which may include a sponsor. We don’t share your address with sponsors. Return in this browser to withdraw before launch. Each email will include an unsubscribe link.</span>
      </details>
    </form>`
  return `<div class="signup-block">${form}</div>`
}
function showSignup(e) {
  pop('The Daily Catch',
    `<div class="join-hero"><img src="assets/press.webp" alt=""></div>
     <p>Three finds, a founder lesson and a small experiment for the weekend.</p>
     ${signupBlock(e, true)}
     <div class="actions">${act('newsEml/' + e.no, ic('mail',17)+'Sample email','plain')}${link('catch/' + e.no,'Read online','plain')}</div>`)
}
async function changeSignup(button, path, payload) {
  const error = $('.signup-error',button.closest('.signup-block'))
  error.textContent = ''
  const label = button.textContent
  button.disabled = true
  button.textContent = 'Saving…'
  try {
    const result = await fetch('/api/daily-catch' + path, {
      method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000)
    })
    if (result.ok && (await result.json()).ok) return true
    if (result.status === 429) error.textContent = 'Too many requests. Please try again in an hour.'
    else if (result.status === 400) error.textContent = 'Check your email address and try again.'
    else error.textContent = 'We couldn’t save that. Please try again later.'
  } catch {
    error.textContent = 'We couldn’t confirm that change. Check your connection and try again.'
  } finally {
    button.disabled = false
    button.textContent = label
  }
  return false
}
async function requestSignup(form) {
  const button = $('button[type="submit"]', form)
  if (button.disabled) return
  const code = form.dataset.requestCode || crypto.randomUUID()
  form.dataset.requestCode = code
  const ok = await changeSignup(button,'',{
    email: form.elements.email.value, website: form.elements.website.value,
    issue: form.dataset.edition, consent:'daily-catch-v1', code
  })
  if (!ok) return
  temporarySignupCode = code
  try { localStorage.setItem(signupKey,code) } catch {}
  render(true)
  toast('Daily Catch request received. Thank you!')
}
async function withdrawSignup(button) {
  const code = signupCode()
  if (!code || button.disabled) return
  if (!await changeSignup(button,'/remove',{code})) return
  temporarySignupCode = ''
  try { localStorage.removeItem(signupKey) } catch {}
  render(true)
  toast('This browser’s signup request was withdrawn.')
}
