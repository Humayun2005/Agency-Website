/* Original illustrations for the two new services */
export function BookArt() {
  return (
    <svg className="size-full" viewBox="0 0 600 520" role="img" aria-label="A stack of books with one standing upright">
      <rect className="art-bg" width="600" height="520" rx="48" fill="#10294a" />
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
      <rect className="art-bg" width="600" height="520" rx="48" fill="#06142b" />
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
      <rect className="art-bg" width="600" height="520" rx="48" fill="#10294a" />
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
      <rect className="art-bg" width="600" height="520" rx="48" fill="#06142b" />
      {m.map(([x, y, w, t, bot]) => <g key={y}><rect x={x} y={y} width={w} height="58" rx="24" fill={bot ? 'var(--color-accent)' : '#10294a'} /><text x={x + 22} y={y + 36} fontSize="18" fill={bot ? '#06142b' : '#fff'}>{t}</text></g>)}
    </svg>
  )
}


/* ---------- Illustrations for package rows (transparent, they sit on a glass panel) ---------- */
const A = 'var(--color-accent)', D = '#06142b', L = '#a9bccf'
const Svg = ({ label, children }) => <svg className="size-full" viewBox="0 0 600 440" role="img" aria-label={label}>{children}</svg>
const bar = (x, y, w, fill = L, h = 10) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />

const SearchArt = () => (
  <Svg label="A search page with one result standing out at the top">
    <rect x="90" y="50" width="420" height="340" rx="26" fill={D} />
    <rect x="118" y="78" width="364" height="50" rx="25" fill="#fff" /><circle cx="146" cy="101" r="9" fill="none" stroke="#0f9d68" strokeWidth="4" /><path d="m153 108 8 8" stroke="#0f9d68" strokeWidth="4" strokeLinecap="round" />{bar(176, 98, 150)}
    <rect x="70" y="150" width="460" height="84" rx="18" fill={A} />{bar(98, 172, 190, D, 14)}{bar(98, 200, 300, '#0b5c41')}<path d="M484 212v-38m-15 15 15-15 15 15" fill="none" stroke={D} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    {bar(118, 260, 150, '#4b6a88', 12)}{bar(118, 284, 280, '#28485c')}{bar(118, 324, 170, '#4b6a88', 12)}{bar(118, 348, 250, '#28485c')}
  </Svg>
)
const GrowthArt = () => (
  <Svg label="A chart with bars and a line rising to the right">
    <rect x="80" y="50" width="440" height="340" rx="26" fill={D} />
    <path d="M116 130h368M116 200h368M116 270h368M116 340h368" stroke="#28485c" strokeWidth="1.5" />
    {[60, 84, 104, 140, 176, 220].map((h, i) => <rect key={h} x={130 + i * 60} y={340 - h} width="36" height={h} rx="8" fill={i === 5 ? A : '#0f9d68'} opacity={i === 5 ? 1 : 0.35 + i * 0.1} />)}
    <path d="M148 262 208 238 268 222 328 180 388 146 448 96" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="448" cy="96" r="11" fill="#fff" />
  </Svg>
)
const LinksArt = () => {
  const n = [[120, 100], [110, 320], [300, 60], [480, 110], [490, 320], [300, 385]]
  return (
    <Svg label="Websites linking to one central page">
      <g stroke={A} strokeWidth="2.5" strokeDasharray="8 8" className="*:animate-dash">{n.map(([x, y]) => <path key={x + y} d={`M${x} ${y}L300 220`} />)}</g>
      {n.map(([x, y]) => <g key={x + y}><rect x={x - 48} y={y - 32} width="96" height="64" rx="12" fill="#10294a" stroke="#5f86a5" />{bar(x - 34, y - 16, 44)}{bar(x - 34, y + 4, 66, '#4b6a88')}</g>)}
      <rect x="205" y="150" width="190" height="140" rx="22" fill={A} />{bar(228, 176, 90, D, 14)}{bar(228, 206, 144, '#0b5c41')}{bar(228, 228, 120, '#0b5c41')}{bar(228, 250, 134, '#0b5c41')}
    </Svg>
  )
}
const EditArt = () => (
  <Svg label="A manuscript page being edited with a pen">
    <rect x="170" y="36" width="270" height="368" rx="14" fill="#fff" />{bar(200, 70, 130, D, 16)}
    {[112, 138, 164, 190, 216, 242, 268, 294, 320, 346].map((y, i) => bar(200, y, i % 4 === 3 ? 130 : 210, '#c3d1e0'))}
    <path d="M200 169h120M260 247h150" stroke="#0f9d68" strokeWidth="5" strokeLinecap="round" /><path d="M196 290q105-22 214 2t-20 14-196-8" fill="none" stroke="#0f9d68" strokeWidth="4" strokeLinecap="round" />
    <g transform="rotate(38 440 250)"><rect x="424" y="110" width="32" height="150" rx="6" fill={A} /><path d="M424 260h32l-16 38z" fill={D} stroke="#fff" strokeWidth="2" /><rect x="424" y="110" width="32" height="24" rx="6" fill={D} /></g>
  </Svg>
)
const CoversArt = () => (
  <Svg label="Three book cover designs side by side">
    {[[-12, 90, '#0f9d68', '#fff'], [12, 340, '#1a6f98', '#fff'], [0, 212, D, A]].map(([r, x, bg, fg], i) => (
      <g key={x} transform={`rotate(${r} ${x + 88} 230)`}><rect x={x} y={i === 2 ? 70 : 100} width="176" height="256" rx="10" fill={bg} stroke="rgb(255 255 255 / .35)" /><g transform={`translate(${x} ${i === 2 ? 70 : 100})`}>{i === 0 ? <path d="M30 120 88 50l58 70z" fill={fg} /> : i === 1 ? <path d="M30 100q30-50 58 0t58 0M30 130q30-50 58 0t58 0" fill="none" stroke={fg} strokeWidth="8" strokeLinecap="round" /> : <circle cx="88" cy="90" r="42" fill={fg} />}{bar(38, 168, 100, fg, 12)}{bar(56, 192, 64, fg, 8)}</g></g>
    ))}
  </Svg>
)
const FlowArt = () => (
  <Svg label="A workflow with a trigger, a check and two automatic actions">
    <g fill="none" stroke={A} strokeWidth="3" strokeDasharray="8 8" className="*:animate-dash"><path d="M300 104v46" /><path d="M300 236c0 40-150 20-150 78" /><path d="M300 236c0 40 150 20 150 78" /></g>
    {[[300, 72, 'New enquiry', 1], [300, 194, 'Check details', 0], [150, 348, 'Send reply', 0], [450, 348, 'Update CRM', 0]].map(([x, y, t, on]) => <g key={t}><rect x={x - 112} y={y - 36} width="224" height="74" rx="22" fill={on ? A : '#10294a'} stroke={on ? 'none' : '#5f86a5'} /><text x={x} y={y + 8} textAnchor="middle" fontSize="23" fill={on ? D : '#fff'}>{t}</text></g>)}
  </Svg>
)
const PipeArt = () => (
  <Svg label="Leads moving through a pipeline from new to booked">
    {[['New', 3], ['Contacted', 2], ['Booked', 1]].map(([t, k], c) => <g key={t} transform={`translate(${66 + c * 160} 60)`}><rect width="148" height="320" rx="20" fill={D} /><text x="74" y="38" textAnchor="middle" fontSize="20" fill="#fff">{t}</text>{Array.from({ length: k }, (_, i) => <g key={i} transform={`translate(14 ${60 + i * 82})`}><rect width="120" height="70" rx="14" fill={c === 2 ? A : '#10294a'} stroke={c === 2 ? 'none' : '#3d6080'} /><circle cx="26" cy="35" r="12" fill={c === 2 ? D : '#0f9d68'} />{bar(48, 22, 54, c === 2 ? D : L)}{bar(48, 40, 38, c === 2 ? '#0b5c41' : '#4b6a88')}</g>)}</g>)}
  </Svg>
)
const VoiceArt = () => (
  <Svg label="A phone call answered by a voice assistant">
    <rect x="205" y="24" width="190" height="392" rx="34" fill={D} stroke="#5f86a5" strokeWidth="2" />
    <circle cx="300" cy="130" r="46" fill={A} /><text x="300" y="143" textAnchor="middle" fontSize="36" fontWeight="500" fill={D}>AI</text><text x="300" y="214" textAnchor="middle" fontSize="21" fill="#fff">Answering call</text>
    {[22, 46, 70, 40, 84, 56, 30, 62, 26].map((h, i) => <rect key={i} x={234 + i * 15} y={280 - h / 2} width="8" height={h} rx="4" fill={A} />)}<circle cx="300" cy="368" r="22" fill="#e5484d" />
    <g fill="none" stroke={A} strokeWidth="4" strokeLinecap="round"><path d="M168 170q-26 50 0 100" opacity=".8" /><path d="M136 144q-44 76 0 152" opacity=".4" /><path d="M432 170q26 50 0 100" opacity=".8" /><path d="M464 144q44 76 0 152" opacity=".4" /></g>
  </Svg>
)

export const arts = { book: BookArt, ai: AiArt, ebook: EbookArt, chat: ChatArt, search: SearchArt, growth: GrowthArt, links: LinksArt, edit: EditArt, covers: CoversArt, flow: FlowArt, pipe: PipeArt, voice: VoiceArt }
