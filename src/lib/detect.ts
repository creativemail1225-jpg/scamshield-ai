import type { Draft, Level } from './types'

export const levelOf = (s: number): Level => (s >= 60 ? 'High' : s >= 30 ? 'Medium' : 'Low')

interface Rule { re: RegExp; pts: number; label: string; tip: string }

const MESSAGE_RULES: Rule[] = [
  { re: /urgent|immediately|right now|within \d+ ?(hours?|hrs?|minutes?|mins?)|last chance|expires?|act now|today only|final notice/i, pts: 15, label: 'Urgency or time pressure', tip: 'Scammers rush you so you do not think. Pause and verify first.' },
  { re: /you (have )?won|congratulations|lottery|lucky draw|prize|reward points|cashback/i, pts: 20, label: 'Prize, lottery or reward claim', tip: 'You cannot win a contest you never entered.' },
  { re: /(share|send|enter|tell|give|provide|forward).{0,30}(otp|upi pin|pin|cvv|password)|(otp|cvv|pin).{0,30}(share|send|tell)/i, pts: 30, label: 'Asks for OTP, PIN, CVV or password', tip: 'Never share an OTP, PIN or password. No bank or app will ask for it.' },
  { re: /(pay|send|transfer|deposit).{0,25}(fee|₹|rs\.?|inr|amount|money)|registration fee|processing fee|advance (payment|fee)/i, pts: 20, label: 'Demands a payment or fee', tip: 'Do not pay fees to claim prizes, loans or jobs.' },
  { re: /\b(sbi|hdfc|icici|axis|rbi|kyc|income tax|customs|courier|paytm|phonepe|google pay|amazon|trai|bank)\b/i, pts: 8, label: 'Mentions a bank, authority or well-known brand', tip: 'Contact the organisation through its official app or website, not through this message.' },
  { re: /(blocked|suspended|deactivated|expire[sd]?|verify|update).{0,30}(account|kyc|card|sim|number)/i, pts: 15, label: 'Threatens account block or asks for verification', tip: 'Check account alerts inside your official banking app.' },
  { re: /arrest|legal action|police|case (filed|registered)|digital arrest|court/i, pts: 20, label: 'Threat of arrest or legal action', tip: 'Real agencies do not demand money or video calls to “settle” a case.' },
  { re: /work from home|earn.{0,20}(per day|daily|weekly)|part[- ]?time job|like (and )?subscribe|task/i, pts: 15, label: 'Too-good-to-be-true job offer', tip: 'Genuine employers never ask you to pay before you start.' },
  { re: /click (here|now|below|the link)|tap (here|the link)/i, pts: 10, label: 'Pushes you to click a link', tip: 'Do not tap unknown links. Type official addresses yourself.' },
  { re: /https?:\/\/|www\.|\b[a-z0-9-]+\.(xyz|top|click|link|tk|cc|info|ru)\b/i, pts: 10, label: 'Contains a link', tip: 'Check the link on the URL page before opening it.' },
  { re: /bit\.ly|tinyurl|cutt\.ly|t\.co|rb\.gy|is\.gd/i, pts: 10, label: 'Uses a shortened link that hides the destination', tip: 'Shortened links hide where you will land.' },
]

const finish = (score: number, indicators: string[], tips: string[], fallbackOk: string): Draft => {
  const s = Math.min(100, score)
  const baseTips = ['Risk scores are indicators, not verdicts. When unsure, verify through an official channel.']
  return {
    score: s,
    level: levelOf(s),
    indicators: indicators.length ? indicators : [fallbackOk],
    tips: [...new Set([...tips, ...baseTips])],
  }
}

export function analyzeMessage(text: string): Draft {
  let score = 0
  const indicators: string[] = []
  const tips: string[] = []
  for (const r of MESSAGE_RULES) {
    if (r.re.test(text)) { score += r.pts; indicators.push(`${r.label} (+${r.pts})`); tips.push(r.tip) }
  }
  return finish(score, indicators, tips, 'No common scam patterns found in this text')
}

const SHORTENERS = ['bit.ly', 'tinyurl.com', 'cutt.ly', 't.co', 'rb.gy', 'is.gd', 'goo.gl', 'shorturl.at']
const BAD_TLDS = ['xyz', 'top', 'click', 'link', 'tk', 'cc', 'info', 'ru', 'buzz', 'work', 'gq', 'ml']
const KEYWORDS = ['login', 'verify', 'secure', 'update', 'kyc', 'otp', 'refund', 'reward', 'prize', 'claim', 'bonus', 'wallet', 'account']
const BRANDS: Record<string, string[]> = {
  sbi: ['sbi.co.in', 'onlinesbi.sbi'], paytm: ['paytm.com'], phonepe: ['phonepe.com'], hdfc: ['hdfcbank.com'],
  icici: ['icicibank.com'], amazon: ['amazon.in', 'amazon.com'], google: ['google.com', 'google.co.in'], flipkart: ['flipkart.com'],
}

/** Parses the URL text only. Nothing is ever fetched or opened. */
export function analyzeUrl(raw: string): Draft | { error: string } {
  const input = raw.trim()
  if (/\s/.test(input)) return { error: 'A URL cannot contain spaces.' }
  let u: URL
  try { u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(input) ? input : `http://${input}`) } catch { return { error: 'That does not look like a valid URL.' } }
  if (!['http:', 'https:'].includes(u.protocol)) return { error: 'Only http and https links can be checked.' }
  if (!u.hostname.includes('.')) return { error: 'That does not look like a valid URL.' }

  const host = u.hostname.toLowerCase()
  const full = (u.pathname + u.search).toLowerCase()
  let score = 0
  const indicators: string[] = []
  const tips: string[] = []
  const add = (pts: number, label: string, tip: string) => { score += pts; indicators.push(`${label} (+${pts})`); tips.push(tip) }

  if (/^http:\/\//i.test(input)) add(15, 'Not using HTTPS', 'Avoid entering any details on pages without HTTPS.')
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) add(30, 'Uses a raw IP address instead of a domain name', 'Legitimate services use proper domain names.')
  if (SHORTENERS.includes(host)) add(15, 'Shortened link hides the real destination', 'Ask the sender for the full link, or skip it.')
  const tld = host.split('.').pop() || ''
  if (BAD_TLDS.includes(tld)) add(15, `Domain ends in “.${tld}”, often abused`, 'Be extra careful with unusual domain endings.')
  if (input.includes('@')) add(20, 'Contains “@”, which can disguise the real host', 'Everything before “@” is ignored by the browser.')
  if (host.includes('xn--')) add(20, 'Punycode domain, may imitate look-alike characters', 'Look-alike letters can fake a trusted name.')
  if (host.split('.').length > 4) add(10, 'Many subdomains', 'Read the domain from right to left to find the real owner.')
  if ((host.match(/-/g) || []).length >= 3) add(10, 'Many hyphens in the domain', 'Long hyphenated names are common in fake sites.')
  const hits = KEYWORDS.filter(k => host.includes(k) || full.includes(k))
  if (hits.length) add(15, `Sensitive words in the link: ${hits.slice(0, 3).join(', ')}`, 'Do not log in or verify through links you were sent.')
  for (const [brand, doms] of Object.entries(BRANDS)) {
    if (host.includes(brand) && !doms.some(d => host === d || host.endsWith('.' + d))) { add(25, `Mentions “${brand}” but is not its official domain`, `Open the real ${brand} app or type its official address yourself.`); break }
  }
  if (input.length > 100) add(5, 'Very long URL', 'Long links can bury the real destination.')
  if (u.port && !['80', '443'].includes(u.port)) add(10, 'Unusual port number', 'Normal websites rarely use custom ports.')
  tips.push('This link was never opened or contacted. Do not open it if you are unsure.')
  return finish(score, indicators, tips, 'No common suspicious URL patterns found')
}

export const MESSAGE_SAMPLES: Record<Level, string> = {
  High: 'Congratulations! You won ₹50,000 in our lucky draw. Share your OTP and pay a ₹499 processing fee within 2 hours: http://bit.ly/claim-prize',
  Medium: 'Dear customer, your bank account needs a KYC update immediately. Visit www.sbi-kyc-update.com to avoid suspension.',
  Low: 'Hi! Are we still meeting for lunch tomorrow at 1 PM? Let me know.',
}
export const URL_SAMPLES: Record<Level, string> = {
  High: 'http://sbi-account-update.xyz/login',
  Medium: 'https://secure-paytm-offers.top/claim',
  Low: 'https://en.wikipedia.org/wiki/Phishing',
    }
