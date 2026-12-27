import { Link } from 'react-router'

function NotFound() {
  return (
    <section className="notfound">
      {/* 책벌레가 갉아먹은 책장: 가운데 구멍이 404의 0 */}
      <svg className="notfound-art" viewBox="0 0 520 300" role="img" aria-label="404">
        <defs>
          <mask id="bites">
            <rect width="520" height="300" fill="#fff" />
            <g fill="#000">
              <circle cx="478" cy="34" r="30" />
              <circle cx="446" cy="20" r="22" />
              <circle cx="492" cy="70" r="22" />
              <circle cx="40" cy="262" r="24" />
              <circle cx="68" cy="280" r="20" />
            </g>
          </mask>
        </defs>
        <g mask="url(#bites)">
          <rect x="34" y="26" width="452" height="256" rx="22" fill="#dcedc8" />
          <rect x="34" y="18" width="452" height="256" rx="22" fill="#fff" />
          <path d="M70 58h330M70 238h380" stroke="#edf6e1" strokeWidth="10" strokeLinecap="round" />
        </g>
        <g fill="#45332f" fontFamily="Jua, sans-serif" fontSize="170" textAnchor="middle">
          <text x="120" y="208">4</text>
          <text x="402" y="208">4</text>
        </g>
        <circle cx="260" cy="148" r="70" fill="#ffe08a" />
        <g className="notfound-worm">
          <path d="M247 96q-4-20-17-27M273 96q4-20 17-27" stroke="#5d9437" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="229" cy="68" r="8" fill="#ff8fa6" />
          <circle cx="291" cy="68" r="8" fill="#ff8fa6" />
          <circle cx="260" cy="150" r="56" fill="#9bd46a" />
          <circle cx="238" cy="144" r="19" fill="#fff" stroke="#45332f" strokeWidth="5" />
          <circle cx="282" cy="144" r="19" fill="#fff" stroke="#45332f" strokeWidth="5" />
          <path d="M257 142q3-4 6 0" stroke="#45332f" strokeWidth="5" fill="none" />
          <circle cx="233" cy="146" r="7" fill="#45332f" />
          <circle cx="277" cy="146" r="7" fill="#45332f" />
          <circle cx="235" cy="143" r="2.200" fill="#fff" />
          <circle cx="279" cy="143" r="2.200" fill="#fff" />
          <ellipse cx="260" cy="179" rx="7" ry="8" fill="#45332f" />
          <ellipse cx="220" cy="172" rx="9" ry="6" fill="#ff8fa6" />
          <ellipse cx="300" cy="172" rx="9" ry="6" fill="#ff8fa6" />
        </g>
        <g fill="#fff">
          <rect x="482" y="98" width="13" height="10" rx="3" transform="rotate(24 488 103)" />
          <rect x="500" y="126" width="9" height="8" rx="2" transform="rotate(-18 504 130)" />
          <rect x="16" y="232" width="11" height="9" rx="3" transform="rotate(-20 21 236)" />
        </g>
      </svg>
      <h1>앗, 책벌레가 이 페이지를 먹어버렸어요</h1>
      <p>주소가 바뀌었거나 없는 페이지예요. 주소를 다시 확인해 주세요.</p>
      <div className="notfound-actions">
        <Link to="/missions" className="btn btn-primary">내 미션으로 가기</Link>
        <Link to="/books" className="btn btn-soft">책 찾으러 가기</Link>
      </div>
    </section>
  )
}

export default NotFound
