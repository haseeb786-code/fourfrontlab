export default function PricingArt() {
  return (
    <svg className="pricing-art" viewBox="0 0 400 210" aria-hidden="true" fill="none">
      <defs>
        <pattern id="price-grid" width="36" height="18" patternUnits="userSpaceOnUse">
          <path d="M0 0L36 18M0 18L36 0" stroke="currentColor" strokeOpacity=".14" strokeWidth=".7"/>
        </pattern>
        <radialGradient id="price-fade"><stop offset=".3" stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient>
        <mask id="price-mask"><rect width="400" height="210" fill="url(#price-fade)"/></mask>
        <path id="price-plate" d="M117 67 Q107 62 117 57 L189 21 Q200 16 211 21 L283 57 Q293 62 283 67 L211 103 Q200 108 189 103Z"/>
        {['#a48aff','#42d9eb','#c8f542'].map((color,i) => (
          <linearGradient key={color} id={'plate-'+i} x1="0" x2="1" y1=".1" y2=".9">
            <stop stopColor={color} stopOpacity=".96"/>
            <stop offset=".58" stopColor={color} stopOpacity=".41"/>
            <stop offset="1" stopColor={color} stopOpacity=".88"/>
          </linearGradient>
        ))}
      </defs>
      <rect width="400" height="210" fill="url(#price-grid)" mask="url(#price-mask)"/>
      <g stroke="currentColor" opacity=".45" strokeDasharray="3 5">
        <path d="M44 90L200 168L356 90M44 120L200 42L356 120M112 62V144M288 62V144"/>
      </g>
      {['#a48aff','#42d9eb','#c8f542'].map((color,i) => (
        <g key={color} transform={'translate(0 '+(2-i)*37+')'}>
          <g className={'price-sheet sheet-'+i} stroke={color}>
            <use href="#price-plate" y="6" fill="#0d1520" strokeWidth="2"/>
            <use href="#price-plate" fill={'url(#plate-'+i+')'} strokeWidth="1.5"/>
            <path d="M125 65L192 98Q200 102 208 98L275 65" stroke="white" opacity=".6"/>
            {i===2 && <g stroke="#192b11" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
              <path d="M169 55L200 40L231 55L200 70Z" fill="#dfff88"/>
              <path d="M169 64L200 79L231 64M169 73L200 88L231 73"/>
            </g>}
          </g>
        </g>
      ))}
      <g className="price-orbit" stroke="currentColor">
        <path d="M31 131Q51 187 243 117T365 52" strokeOpacity=".4"/>
        <circle cx="78" cy="153" r="4" fill="#a48aff" strokeWidth=".6"/>
        <circle cx="338" cy="78" r="5" fill="#c8f542" strokeWidth=".6"/>
        <path d="M76 43V61M67 52H85M318 145V159M311 152H325" strokeWidth="2"/>
      </g>
    </svg>
  )
}
