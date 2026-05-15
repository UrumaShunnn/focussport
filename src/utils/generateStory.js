import html2canvas from 'html2canvas'

const SPORT_COLORS = {
  Basketball:  { bg: 'rgba(249,115,22,0.15)',  border: 'rgba(249,115,22,0.45)',  text: '#fb923c' },
  Football:    { bg: 'rgba(34,197,94,0.15)',   border: 'rgba(34,197,94,0.45)',   text: '#86efac' },
  Tennis:      { bg: 'rgba(234,179,8,0.15)',   border: 'rgba(234,179,8,0.45)',   text: '#fde047' },
  Boxe:        { bg: 'rgba(239,68,68,0.15)',   border: 'rgba(239,68,68,0.45)',   text: '#f87171' },
  Athlétisme:  { bg: 'rgba(245,158,11,0.15)',  border: 'rgba(245,158,11,0.45)',  text: '#fcd34d' },
  Hockey:      { bg: 'rgba(14,165,233,0.15)',  border: 'rgba(14,165,233,0.45)',  text: '#7dd3fc' },
  F1:          { bg: 'rgba(156,163,175,0.15)', border: 'rgba(156,163,175,0.45)', text: '#d1d5db' },
  Natation:    { bg: 'rgba(6,182,212,0.15)',   border: 'rgba(6,182,212,0.45)',   text: '#67e8f9' },
  Gymnastique: { bg: 'rgba(217,70,239,0.15)',  border: 'rgba(217,70,239,0.45)',  text: '#e879f9' },
  Cyclisme:    { bg: 'rgba(132,204,22,0.15)',  border: 'rgba(132,204,22,0.45)',  text: '#bef264' },
}

const DEFAULT_SPORT_COLOR = {
  bg: 'rgba(168,85,247,0.15)', border: 'rgba(168,85,247,0.45)', text: '#a855f7',
}

function getSportColor(sport) {
  return SPORT_COLORS[sport] ?? DEFAULT_SPORT_COLOR
}

function quoteFontSize(len) {
  if (len < 80)  return '46px'
  if (len < 150) return '36px'
  return '28px'
}

function buildHTML(quote) {
  const sc = getSportColor(quote.sport)
  const fs = quoteFontSize(quote.text.length)

  return `
    <div style="
      position:absolute;top:32px;left:16px;
      font-size:260px;line-height:1;
      color:rgba(123,47,190,0.13);
      font-family:Georgia,serif;
      user-select:none;pointer-events:none;
    ">&ldquo;</div>

    <div style="
      position:relative;z-index:1;
      display:flex;flex-direction:column;align-items:center;
      gap:28px;width:100%;text-align:center;
    ">
      <div style="
        background:${sc.bg};border:1px solid ${sc.border};
        color:${sc.text};padding:5px 18px;border-radius:100px;
        font-size:12px;letter-spacing:2.5px;text-transform:uppercase;
        font-family:system-ui,sans-serif;font-weight:700;
      ">${quote.sport}</div>

      <p style="
        color:#F8F8FF;font-size:${fs};font-weight:700;
        line-height:1.3;font-family:system-ui,sans-serif;
        letter-spacing:0.5px;margin:0;word-wrap:break-word;
      ">${quote.text}</p>

      <div style="display:flex;flex-direction:column;align-items:center;gap:10px;">
        <span style="
          color:rgba(248,248,255,0.6);font-size:15px;font-weight:600;
          letter-spacing:3px;text-transform:uppercase;
          font-family:system-ui,sans-serif;
        ">&mdash;&nbsp;${quote.author}</span>
        <div style="
          height:2px;width:72px;
          background:linear-gradient(90deg,#7B2FBE,#A855F7,#C084FC);
          border-radius:2px;
        "></div>
      </div>
    </div>

    <div style="
      position:absolute;bottom:44px;
      display:flex;flex-direction:column;align-items:center;gap:10px;
    ">
      <div style="height:1px;width:48px;background:rgba(255,255,255,0.08);"></div>
      <span style="
        font-size:24px;font-weight:700;letter-spacing:6px;
        color:#A855F7;font-family:system-ui,sans-serif;
      ">FOCUSSPORT</span>
    </div>
  `
}

export async function generateStoryImage(quote) {
  // Wait for all fonts (incl. Google Fonts) to be ready
  await document.fonts.ready

  const el = document.createElement('div')

  Object.assign(el.style, {
    position:        'fixed',
    top:             '0',
    left:            '-9999px',
    width:           '540px',
    height:          '960px',
    overflow:        'hidden',
    background:      'linear-gradient(160deg, #0A0A0F 0%, #1a0830 45%, #0A0A0F 100%)',
    display:         'flex',
    flexDirection:   'column',
    alignItems:      'center',
    justifyContent:  'center',
    padding:         '60px 50px',
    boxSizing:       'border-box',
  })

  el.innerHTML = buildHTML(quote)
  document.body.appendChild(el)

  try {
    const canvas = await html2canvas(el, {
      scale:           2,
      useCORS:         true,
      allowTaint:      true,
      backgroundColor: '#0A0A0F',
      logging:         false,
      width:           540,
      height:          960,
    })

    const a       = document.createElement('a')
    a.download    = `focussport-${quote.author.replace(/\s+/g, '-').toLowerCase()}.png`
    a.href        = canvas.toDataURL('image/png')
    a.click()
  } finally {
    document.body.removeChild(el)
  }
}
