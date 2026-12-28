// 책 더미 위에 앉은 책벌레 마스코트
function Bookworm({ className = '', party = false, searching = false }) {
  return (
    <svg className={`bookworm ${className}`} viewBox="0 0 240 190" aria-hidden="true">
      <rect x="22" y="154" width="196" height="32" rx="9" fill="#ff8fa6" />
      <path d="M40 160h178v20H40a10 10 0 0 1 0-20Z" fill="#fffdf6" />
      <path d="M48 167h170M48 173h170" stroke="#eadfce" strokeWidth="2" />
      <rect x="42" y="124" width="158" height="30" rx="9" fill="#ffd35c" />
      <path d="M182 130H42v18h140a9 9 0 0 0 0-18Z" fill="#fffdf6" />
      <path d="M42 136h134M42 142h134" stroke="#eadfce" strokeWidth="2" />
      <circle cx="62" cy="111" r="14" fill="#7fbd50" />
      <circle cx="80" cy="98" r="16" fill="#9bd46a" />
      <circle cx="102" cy="92" r="17" fill="#7fbd50" />
      <circle cx="124" cy="97" r="18" fill="#9bd46a" />
      <g className="bookworm-head">
        <path d="M143 40q-3-16-13-22M169 40q3-16 13-22" stroke="#5d9437" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="129" cy="17" r="6" fill="#ff8fa6" />
        <circle cx="183" cy="17" r="6" fill="#ff8fa6" />
        <circle cx="156" cy="74" r="39" fill="#9bd46a" />
        {party && (
          <>
            <path d="M156 1 137 41q19 8 38 0Z" fill="#ffd35c" stroke="#ffd35c" strokeWidth="3" strokeLinejoin="round" />
            <path d="M149 17q8 4 15 0M142 32q14 6 28 0" stroke="#ff8fa6" strokeWidth="5" fill="none" />
            <circle cx="156" cy="2" r="7" fill="#6cbfe0" />
          </>
        )}
        <circle cx="141" cy="72" r="14" fill="#fff" stroke="#45332f" strokeWidth="3.500" />
        <circle cx="173" cy="72" r="14" fill="#fff" stroke="#45332f" strokeWidth="3.500" />
        <path d="M155 71q2-3 4 0" stroke="#45332f" strokeWidth="3.500" fill="none" />
        <circle cx="143" cy="74" r="5" fill="#45332f" />
        <circle cx="171" cy="74" r="5" fill="#45332f" />
        <circle cx="145" cy="72" r="1.600" fill="#fff" />
        <circle cx="173" cy="72" r="1.600" fill="#fff" />
        {searching && (
          <>
            <path d="m190 91 20 24" stroke="#e98d68" strokeWidth="9" strokeLinecap="round" />
            <circle cx="174" cy="72" r="24" fill="#e8f6fc" stroke="#ffd35c" strokeWidth="6" />
            <circle cx="172" cy="74" r="10" fill="#45332f" />
            <circle cx="176" cy="70" r="3.500" fill="#fff" />
          </>
        )}
        <path d="M150 93q7 7 14 0" stroke="#45332f" strokeWidth="3.500" fill="none" strokeLinecap="round" />
        <ellipse cx="129" cy="91" rx="6" ry="4" fill="#ff8fa6" />
        <ellipse cx="184" cy="91" rx="6" ry="4" fill="#ff8fa6" />
      </g>
    </svg>
  )
}

export default Bookworm
