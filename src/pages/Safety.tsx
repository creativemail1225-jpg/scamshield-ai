const ADVICE = [
  'Never share OTPs or passwords, with anyone, for any reason.',
  'Never enter a UPI PIN to receive money. A PIN is only for sending.',
  'Avoid unknown links; type official addresses yourself.',
  'Verify banking alerts inside your official banking app.',
  'Check job offers before paying any registration fee.',
  'Verify a website before entering personal information.',
  'Report suspected cybercrime at cybercrime.gov.in or call 1930 (India).',
]

const TOPICS: [string, string[]][] = [
  ['Phishing awareness', ['Phishing messages pretend to be a bank, courier, government office or brand.', 'Look for urgency, spelling mistakes, unknown senders and links that do not match the official site.', 'When in doubt, close the message and contact the organisation using the number printed on your card or its official app.']],
  ['UPI fraud prevention', ['You never need a PIN to receive money. If a “collect request” asks for your PIN, decline it.', 'Do not scan QR codes to “receive” payments.', 'Check the payee name before approving any request, and never install screen-sharing apps at a stranger’s request.']],
  ['OTP and password safety', ['An OTP is a key to your money. Bank staff, delivery agents and “support” will never need it.', 'Use a different strong password for each important account and turn on two-step verification.', 'If you shared an OTP by mistake, call your bank immediately and block the card or account.']],
  ['Reporting cybercrime in India', ['Call 1930, the national cyber fraud helpline, as soon as money is lost. Fast reports improve the chance of freezing funds.', 'File a complaint at cybercrime.gov.in and keep screenshots, transaction IDs and phone numbers.', 'Tell your bank at once and ask it to block the transaction or account.']],
]

const FAQS: [string, string][] = [
  ['What is a phishing message?', 'A message that tricks you into sharing private details or clicking a harmful link, usually by pretending to be someone you trust.'],
  ['Does a high score mean the message is definitely a scam?', 'No. The score counts known warning signs. It is an indicator, not a verdict. Always verify through an official channel.'],
  ['Does a low score mean it is safe?', 'Not necessarily. New scam styles may not match these rules, so stay careful with any request for money or personal details.'],
  ['Does ScamShield open the links I check?', 'No. The URL checker only reads the text of the link and never contacts the website.'],
  ['Where is my data stored?', 'Only in your browser’s Local Storage on this device. Screenshots are never saved, and nothing is sent to a server by the analysis.'],
  ['I already lost money. What should I do?', 'Call 1930 right away, contact your bank, and file a report at cybercrime.gov.in.'],
]

export default function Safety() {
  return (
    <>
      <div className="icon">🛡️</div>
      <h1>Cyber Safety Center</h1>
      <p className="muted">Practical advice and answers to common scam questions.</p>
      <div className="card"><h2>Practical advice</h2><ul className="spaced">{ADVICE.map(a => <li key={a}>{a}</li>)}</ul></div>
      <div className="grid two">{TOPICS.map(([t, ps]) => <div key={t} className="card"><h3>{t}</h3>{ps.map(p => <p key={p} className="muted">{p}</p>)}</div>)}</div>
      <h2>Frequently asked questions</h2>
      {FAQS.map(([q, a]) => <details key={q} className="card faq"><summary>{q}</summary><p className="muted">{a}</p></details>)}
    </>
  )
}
