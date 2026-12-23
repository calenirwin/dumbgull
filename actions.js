function extraAction(action, key, b) {
  const [page, id] = current(),
    e = digest(key),
    i = find(id),
    v = db.ventures?.[id]
  switch (action) {
    case 'newIssue':
      chooseLead()
      break
    case 'subscription':
      showSignup(e)
      break
    case 'leaveCatch':
      withdrawSignup(b)
      break
    case 'archive':
      pop(
        'Edition archive',
        `<p>Saved editions and the three pilot issues.</p>${allIssues()
          .map((item) =>
            page === 'publisher' ? issueLine(item).replace('#catch/', '#publisher/') : issueLine(item),
          )
          .join('')}`,
      )
      break
    case 'readIssue':
      db.read = db.read || []
      db.read = db.read.includes(e.no) ? db.read.filter((x) => x !== e.no) : [...db.read, e.no]
      persist()
      render(true)
      break
    case 'shareNews': {
      const text = [
        subject(e),
        e.pre,
        '',
        e.paragraphs.at(-1),
        '',
        e.challenge,
        '',
        (!e.custom && publicCatchURL() ? tracked(publicCatchURL() + '#catch/' + e.no, e.no, 'referral') : tracked(publishing().subscribe, e.no, 'referral')) ||
          'Full issue attached. Pass it along to a friend who builds things.',
      ].join('\n')
      copyPanel(
        'Pass it along',
        text,
        e.custom ? 'Copy the intro and attach the web issue. Local drafts have no public link.' : 'Copy the intro and issue link, or attach a standalone copy. Personal notes stay private.',
        act('newsWeb/' + e.no, ic('download', 17) + 'Web issue', 'btn white') +
          act('newsText/' + e.no, 'Plain text', 'plain'),
      )
      break
    }
    case 'newsWeb':
    case 'newsText':
    case 'newsKit':
    case 'newsEml':
    case 'mediaKit':
      mailFile(e, action, b)
      break
    case 'clearAd':
      if (db.ads) delete db.ads[e.no]
      persist()
      render(true)
      toast('House ad restored')
      break
    case 'pitchSponsor':
      copyPanel(
        'Invite a founding sponsor',
        `A small experiment for your team\n\nI’m launching The Daily Catch, a short newsletter for people building their first business. Each edition features an overlooked idea, one founder lesson and a practical experiment.\n\nI’d like to test a single sponsor spot in an upcoming issue. Would your team be interested in showing readers one useful task they can do with your product?\n\nThe proposed pilot is CAD $${publishing().rate} for the web and email editions. You’d be the only paid placement. We’re still building the list, so I can’t promise reach or clicks. We’ll share the delivery and unique click data we have after seven days.\n\nI’ve attached a sample issue. Is there a specific audience or outcome you’d want to test?`,
        'Personalize the message and attach your chosen sample before sending.',
        act('newsWeb/' + e.no, 'Get sample issue', 'plain'),
      )
      break
    case 'report':
      copyPanel('Partner report', report(e, db.metrics[e.no]), 'Based on the results you entered.')
      break
    case 'preferences':
      preferences()
      break
    case 'forgetFit':
      delete db.prefs
      shelf = 'All finds'
      persist()
      render(true)
      break
    case 'shelf':
      if (key === 'For you' && !db.prefs) {
        preferences()
        return true
      }
      shelf = key
      render(true)
      $('.market-options .selected')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
      break
    case 'grades':
      pop(
        'How Chip decides',
        `<p>Editorial judgments about the next experiment. A grade is a starting point, never a revenue forecast.</p>${grades.map((name, g) => `<div class="fact"><span class="grade grade-${g}">${ic(gradeIcons[g], 16)}${name}</span><p>${['The buyer is reachable, the trial costs little and a paid result can be observed quickly.', 'A small test could resolve one important unknown.', 'Wait for access, timing or better evidence. This is also the default for unreviewed submissions.', 'The current pitch repeats a solution already on the market. Save your weekend unless the offer changes.'][g]}</p></div>`).join('')}`,
      )
      break
    case 'node':
      activeNode = key
      render(true)
      break
    case 'stage':
      v.step = Number(key)
      persist()
      render(true)
      $('.workbench').scrollIntoView({ block: 'nearest' })
      $('.stagebuttons .current').scrollIntoView({ block: 'nearest', inline: 'nearest' })
      break
    case 'undoStage':
      delete v.done[key]
      persist()
      render(true)
      break
    case 'return':
      handBack(i)
      break
    case 'resume':
      if (db.returns) {
        const prior = db.returns[key]
        if (prior) {
          const log = openVenture(find(key))
          log.handoffs = log.handoffs || []
          log.handoffs.push(handoffText(find(key)))
          delete db.returns[key]
          persist()
        }
      }
      if (page === 'venture') render()
      else location.hash = 'venture/' + key
      break
    case 'handoff':
      copyPanel('Builder handoff', handoffText(i), 'Only the public idea and return notes are included.')
      break
    case 'log':
      downloadText('venture-' + i.id + '.txt', logText(i))
      break
    case 'ventureBrief':
    case 'ventureShare':
      projectFor(i)
      studioAction(action === 'ventureBrief' ? 'prompt' : 'export', key, b)
      break
    default:
      return false
  }
  return true
}
function warnField(el, text) {
  el.setCustomValidity(text)
  el.reportValidity()
}
function extendedSubmit(f) {
  const id = current()[1],
    i = find(id),
    e = digest(f.dataset.edition),
    obj = Object.fromEntries([...new FormData(f)].map(([k, v]) => [k, v.trim()]))
  for (const k of ['url', 'subscribe', 'image'])
    if (obj[k] && !webLink(obj[k])) {
      warnField(f.elements[k], 'Please use a public HTTPS address.')
      return true
    }
  switch (f.id) {
    case 'composition':
      saveComposition(f)
      break
    case 'catchSignupDialog':
    case 'catchSignup':
      requestSignup(f)
      break
    case 'pressSetup':
      db.press = { ...publishing(), ...obj }
      persist()
      render(true)
      toast('Settings saved for this browser and future exports')
      break
    case 'rates':
      if (+obj.sold > +obj.slots) {
        warnField(f.elements.sold, 'Offer at least as many slots as bookings.')
        return true
      }
      db.press = { ...publishing(), ...obj }
      persist()
      render(true)
      toast('Pilot terms updated')
      break
    case 'metric':
      if (+obj.delivered < 1 || +obj.delivered < +obj.clicks) {
        warnField(f.elements.delivered, 'Deliveries must be positive and cover all unique clicks.')
        return true
      }
      if (!db.metrics) db.metrics = {}
      db.metrics[e.no] = obj
      persist()
      render(true)
      toast('Issue report saved')
      break
    case 'creative':
      if (obj.body.split(/\s+/).length > 40) {
        warnField(f.elements.body, 'Use at most 40 words.')
        return true
      }
      if (!db.ads) db.ads = {}
      db.ads[e.no] = { ...obj, paid: true }
      persist()
      render(true)
      if (innerWidth < 820) $('#mail-output').scrollIntoView()
      toast('Draft saved to issue ' + e.no + ' on this device')
      break
    case 'fitform':
      db.prefs = {
        ...obj,
        ...Object.fromEntries(
          ['kind', 'goal', 'channel', 'skill'].map((k) => [k, f.querySelector('#' + k).value]),
        ),
      }
      persist()
      if (current()[0] === 'market') {
        shelf = 'For you'
        market = { type: types[0], q: '', source: 'All sources', time: 'Time to test' }
      }
      render(true)
      toast('Your picks have been updated')
      break
    case 'stageForm': {
      const v = db.ventures[id]
      v.log[v.step] = obj.evidence
      v.done[v.step] = true
      const next = phases.findIndex((n, k) => k > v.step && !v.done[k])
      v.step =
        next < 0
          ? Math.max(
              0,
              phases.findIndex((n, k) => !v.done[k]),
            )
          : next
      if (progress(id) === 7) v.step = 6
      persist()
      render(true)
      $('.stagebuttons .current')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
      toast(progress(id) === 7 ? 'All seven stages recorded.' : 'Stage saved')
      break
    }
    case 'returnForm':
      if (!db.returns) db.returns = {}
      db.returns[id] = obj
      persist()
      shelf = 'Returned'
      market = { type: types[0], q: '', source: 'All sources', time: 'Time to test' }
      modal.close()
      location.hash = 'market'
      toast('Back on your market with notes')
      break
    default:
      return false
  }
  return true
}
document.addEventListener('input', (e) => {
  const f = e.target.closest('form')
  if (f?.id === 'composition') {
    editComposition(f)
    return
  }
  if (f?.id === 'rates') {
    $('#projection').innerHTML = projection(Object.fromEntries(new FormData(f)))
    f.elements.sold.setCustomValidity('')
  }
  if (f?.id === 'metric') f.elements.delivered.setCustomValidity('')
  if (f?.id === 'stageForm') {
    const v = db.ventures[current()[1]]
    v.log[v.step] = f.elements.evidence.value
    $('#stageSaved').textContent = persist() ? 'Saved here' : 'Unsaved'
  }
})
