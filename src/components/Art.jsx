/* Original illustrations for the two new services */
export function BookArt() {
  return (
    <svg className="size-full" viewBox="0 0 600 520" role="img" aria-label="A stack of books with one standing upright">
      <rect width="600" height="520" rx="48" fill="#10294a" />
      <g transform="translate(300 410)">
        <rect x="-200" y="0" width="400" height="52" rx="8" fill="#0f9d68" /><rect x="-186" y="10" width="386" height="32" fill="#fff" /><path d="M-186 20h386M-186 31h386" stroke="#cfcfcf" />
        <rect x="-176" y="-50" width="360" height="50" rx="8" fill="var(--color-accent)" /><rect x="-176" y="-41" width="346" height="32" fill="#fff" /><path d="M-176-31h346M-176-20h346" stroke="#cfcfcf" />
      </g>
      <g transform="rotate(-7 300 220)">
        <path d="M196 82h214a10 10 0 0 1 10 10v254a10 10 0 0 1-10 10H196z" fill="#fff" stroke="#06142b" strokeWidth="3" />
        <path d="M184 72h210a10 10 0 0 1 10 10v254a10 10 0 0 1-10 10H184a12 12 0 0 1-12-12V84a12 12 0 0 1 12-12z" fill="#06142b" />
        <path d="M194 72v274" stroke="#28485c" strokeWidth="2" />
        <circle cx="300" cy="178" r="54" fill="var(--color-accent)" /><path d="M246 178a54 54 0 0 0 108 0z" fill="#fff" />
        <path d="M226 270h148M250 292h100" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function AiArt() {
  const n = [[90, 110, 'Enquiry'], [90, 260, 'Call'], [90, 410, 'Form'], [510, 110, 'Reply'], [510, 260, 'Booking'], [510, 410, 'CRM']]
  return (
    <svg className="size-full" viewBox="0 0 600 520" role="img" aria-label="Enquiries, calls and forms flow through an AI hub into replies, bookings and a CRM">
      <rect width="600" height="520" rx="48" fill="#06142b" />
      <g fill="none" stroke="var(--color-accent)" strokeWidth="2.5" className="*:animate-dash" strokeDasharray="8 8">
        {n.map(([x, y, l]) => <path key={l} d={x < 300 ? `M150 ${y}C220 ${y} 200 260 240 260` : `M360 260C400 260 380 ${y} 450 ${y}`} />)}
      </g>
      <rect x="232" y="192" width="136" height="136" rx="40" fill="var(--color-accent)" />
      <text x="300" y="282" textAnchor="middle" fontSize="60" fill="#06142b" fontWeight="500">AI</text>
      {n.map(([x, y, l]) => (
        <g key={l}><rect x={x - 62} y={y - 27} width="124" height="54" rx="27" fill="#0d4f4f" stroke="#fff" strokeWidth="1.5" /><text x={x} y={y + 6} textAnchor="middle" fontSize="19" fill="#fff">{l}</text></g>
      ))}
    </svg>
  )
}

export function EbookArt() {
  const line = (x, y, w) => <rect key={y} x={x} y={y} width={w} height="8" rx="4" fill="#a2beb7" />
  return (
    <svg className="size-full" viewBox="0 0 600 520" role="img" aria-label="The same book open on a tablet, on a phone and in print">
      <rect width="600" height="520" rx="48" fill="#10294a" />
      <rect x="110" y="70" width="270" height="370" rx="24" fill="#06142b" /><rect x="128" y="92" width="234" height="326" rx="8" fill="#fff" />
      <rect x="150" y="118" width="130" height="16" rx="8" fill="#0f9d68" />
      {[160, 184, 208, 232, 256, 280, 304, 328, 352, 376].map((y, i) => line(150, y, i % 4 === 3 ? 120 : 190))}
      <rect x="340" y="190" width="150" height="270" rx="22" fill="#06142b" stroke="#10294a" strokeWidth="8" /><rect x="354" y="212" width="122" height="226" rx="8" fill="var(--color-accent)" />
      <circle cx="415" cy="290" r="36" fill="#fff" /><path d="M379 290a36 36 0 0 0 72 0z" fill="#06142b" />
      <path d="M380 362h70M390 382h50" stroke="#06142b" strokeWidth="8" strokeLinecap="round" />
    </svg>
  )
}

export function ChatArt() {
  const m = [[90, 76, 250, 'Do you design logos?', 0], [210, 152, 300, 'Yes! Packages start at $25.', 1], [90, 228, 270, 'Can I book a call today?', 0], [210, 304, 300, 'Of course. What time suits you?', 1], [90, 380, 200, '3 pm, please.', 0]]
  return (
    <svg className="size-full" viewBox="0 0 600 520" role="img" aria-label="A chat assistant answering a question and booking a call">
      <rect width="600" height="520" rx="48" fill="#06142b" />
      {m.map(([x, y, w, t, bot]) => <g key={y}><rect x={x} y={y} width={w} height="58" rx="24" fill={bot ? 'var(--color-accent)' : '#10294a'} /><text x={x + 22} y={y + 36} fontSize="18" fill={bot ? '#06142b' : '#fff'}>{t}</text></g>)}
    </svg>
  )
}

export const arts = { book: BookArt, ai: AiArt, ebook: EbookArt, chat: ChatArt }
