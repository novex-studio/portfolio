/* Interface sketches drawn in SVG: sharp at any size, no image files to load. */

const W = "#ffffff";
const G = "#858585";
const L = "#262626";
const S = "#121212";

function Architecture() {
  return (
    <>
      <rect width="800" height="560" fill={S} />
      <text x="40" y="52" fill={W} fontSize="18" fontWeight="700">Atelier</text>
      {["Work", "Practice", "Contact"].map((t, i) => (
        <text key={t} x={560 + i * 76} y="52" fill={G} fontSize="13">{t}</text>
      ))}
      <path d="M40 78H760" stroke={L} />
      <text x="40" y="150" fill={W} fontSize="54" fontWeight="650">Quiet rooms,</text>
      <text x="40" y="208" fill={W} fontSize="54" fontWeight="650">long light.</text>
      <g stroke={G} fill="none">
        <path d="M40 500H760" stroke={W} />
        <path d="M90 500V330L250 262L410 330V500" />
        <path d="M410 340H706V500" />
        <path d="M130 500V390H190V500M230 500V390H290V500M330 500V390H370V500" />
        <path d="M444 372H672V456H444ZM501 372V456M558 372V456M615 372V456" />
        <path d="M250 262V236M40 522H760M90 516V528M410 516V528M706 516V528" stroke="#4a4a4a" />
      </g>
      <circle cx="668" cy="170" r="52" fill={W} />
    </>
  );
}

function Booking() {
  const slots = [
    [0, 0, 2, 0], [0, 4, 1, 1], [1, 1, 3, 1], [2, 0, 1, 0], [2, 3, 2, 2], [3, 2, 2, 1], [4, 0, 3, 0], [4, 5, 1, 2],
  ];
  return (
    <>
      <rect width="800" height="560" fill={S} />
      <path d="M180 0V560" stroke={L} />
      <text x="28" y="46" fill={W} fontSize="17" fontWeight="700">Bookings</text>
      {["Calendar", "Clients", "Rooms", "Reminders"].map((t, i) => (
        <g key={t}>
          {i === 0 && <rect x="14" y="78" width="152" height="36" rx="8" fill="#232323" />}
          <text x="28" y={101 + i * 44} fill={i === 0 ? W : G} fontSize="14">{t}</text>
        </g>
      ))}
      <text x="208" y="48" fill={W} fontSize="24" fontWeight="650">This week</text>
      <rect x="660" y="26" width="112" height="32" rx="16" fill={W} />
      <text x="716" y="47" fill="#050505" fontSize="13" fontWeight="600" textAnchor="middle">New booking</text>
      {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
        <g key={d}>
          <text x={216 + i * 114} y="104" fill={G} fontSize="13">{d}</text>
          <path d={`M${208 + i * 114} 118V540`} stroke={L} />
        </g>
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={`M208 ${118 + i * 62}H778`} stroke={L} />
      ))}
      {slots.map(([day, row, len, tone]) => (
        <g key={`${day}-${row}`}>
          <rect x={214 + day * 114} y={122 + row * 62} width="102" height={len * 62 - 8} rx="6" fill={[W, "#6e6e6e", "#2b2b2b"][tone]} />
          <rect x={224 + day * 114} y={134 + row * 62} width="56" height="6" rx="3" fill={tone === 0 ? "#050505" : W} />
          <rect x={224 + day * 114} y={148 + row * 62} width="36" height="5" rx="2.5" fill={tone === 0 ? "#666" : "#bbb"} />
        </g>
      ))}
    </>
  );
}

function Bot() {
  return (
    <>
      <rect width="800" height="560" fill={S} />
      <rect x="220" y="28" width="360" height="560" rx="34" fill="#050505" stroke="#333" />
      <circle cx="262" cy="76" r="17" fill={W} />
      <text x="290" y="73" fill={W} fontSize="15" fontWeight="650">Bakery orders</text>
      <text x="290" y="90" fill={G} fontSize="12">bot</text>
      <path d="M220 108H580" stroke={L} />
      <rect x="244" y="130" width="250" height="54" rx="16" fill="#1b1b1b" />
      <text x="262" y="153" fill={W} fontSize="14">Good morning! What would</text>
      <text x="262" y="171" fill={W} fontSize="14">you like to pick up?</text>
      {["Bread", "Pastry", "Cakes"].map((t, i) => (
        <g key={t}>
          <rect x={244 + i * 86} y="192" width="78" height="34" rx="8" fill="none" stroke="#444" />
          <text x={283 + i * 86} y="214" fill={W} fontSize="13" textAnchor="middle">{t}</text>
        </g>
      ))}
      <rect x="410" y="244" width="146" height="38" rx="16" fill={W} />
      <text x="428" y="268" fill="#050505" fontSize="14">Two sourdough</text>
      <rect x="244" y="300" width="232" height="96" rx="16" fill="#1b1b1b" />
      <text x="262" y="325" fill={W} fontSize="14" fontWeight="650">Your order</text>
      <text x="262" y="349" fill={G} fontSize="13">Sourdough loaf × 2</text>
      <text x="262" y="371" fill={G} fontSize="13">Pickup tomorrow, 8:30</text>
      <rect x="244" y="406" width="312" height="40" rx="8" fill={W} />
      <text x="400" y="431" fill="#050505" fontSize="14" fontWeight="600" textAnchor="middle">Confirm and pay</text>
      <rect x="244" y="500" width="312" height="42" rx="21" fill="none" stroke="#333" />
      <text x="264" y="526" fill={G} fontSize="13">Message</text>
    </>
  );
}

function Invoices() {
  const rows = [
    ["INV-0142", "Draft", "#2b2b2b", W],
    ["INV-0141", "Sent", "none", W],
    ["INV-0140", "Paid", W, "#050505"],
    ["INV-0139", "Reminder due", "#6e6e6e", W],
  ];
  return (
    <>
      <rect width="800" height="560" fill={S} />
      <text x="40" y="58" fill={W} fontSize="24" fontWeight="650">Invoices</text>
      {["Deal closed", "Draft", "Approve", "Send", "Follow up"].map((t, i) => (
        <g key={t}>
          {i < 4 && <path d={`M${160 + i * 148} 134H${188 + i * 148}`} stroke={G} />}
          <rect x={40 + i * 148} y="112" width="120" height="44" rx="10" fill={i === 2 ? W : "#050505"} stroke="#3a3a3a" />
          <text x={100 + i * 148} y="139" fill={i === 2 ? "#050505" : W} fontSize="13" textAnchor="middle">{t}</text>
        </g>
      ))}
      {rows.map(([id, status, bg, fg], i) => (
        <g key={id}>
          <path d={`M40 ${214 + i * 76}H760`} stroke={L} />
          <text x="40" y={258 + i * 76} fill={W} fontSize="16">{id}</text>
          <rect x="220" y={244 + i * 76} width={150 - i * 14} height="10" rx="5" fill="#333" />
          <rect x="450" y={244 + i * 76} width="70" height="10" rx="5" fill="#333" />
          <rect x="632" y={236 + i * 76} width="128" height="30" rx="15" fill={bg} stroke={bg === "none" ? "#555" : bg} />
          <text x="696" y={256 + i * 76} fill={fg} fontSize="13" textAnchor="middle">{status}</text>
        </g>
      ))}
      <path d="M40 518H760" stroke={L} />
    </>
  );
}

const previews: Record<string, () => React.JSX.Element> = {
  "architecture-website": Architecture,
  "booking-dashboard": Booking,
  "bakery-order-bot": Bot,
  "invoice-automation": Invoices,
};

export function ProjectPreview({ slug, label, className = "" }: { slug: string; label: string; className?: string }) {
  const Art = previews[slug];
  return (
    <svg viewBox="0 0 800 560" role="img" aria-label={label} className={`block h-auto w-full ${className}`}>
      {Art ? <Art /> : null}
    </svg>
  );
}
