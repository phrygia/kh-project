const motifs = {
  cat: (
    <>
      <path d="M22 34 26 12l16 12h16l16-12 4 22q6 38-28 38T22 34Z" fill="#fff6e3" />
      <circle cx="38" cy="42" r="4" fill="#45332f" />
      <circle cx="62" cy="42" r="4" fill="#45332f" />
      <path d="M44 52q3 4 6 0 3 4 6 0" stroke="#45332f" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M14 46l12 2M14 56l12-2M86 46l-12 2M86 56l-12-2" stroke="#fff6e3" strokeWidth="2.500" strokeLinecap="round" />
    </>
  ),
  cloud: (
    <>
      <path d="M26 66a16 16 0 0 1 0-32 24 24 0 0 1 45-6 19 19 0 0 1 4 38Z" fill="#fff" />
      <circle cx="42" cy="46" r="3.500" fill="#45332f" />
      <circle cx="60" cy="46" r="3.500" fill="#45332f" />
      <path d="M47 53q4 4 8 0" stroke="#45332f" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),
  cup: (
    <>
      <path d="M70 40h8a11 11 0 0 1 0 22h-9" stroke="#fff" strokeWidth="6" fill="none" />
      <path d="M20 34h52v18q0 22-26 22T20 52Z" fill="#fff" />
      <path d="M38 25q-6-6 0-12M54 25q-6-6 0-12" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M46 62q-14-9-7-15 5-3 7 2 2-5 7-2 7 6-7 15Z" fill="#f4647f" />
    </>
  ),
  star: (
    <>
      <path d="m50 8 12 25 27 4-20 19 5 27-24-13-24 13 5-27-20-19 27-4Z" fill="#ffd35c" stroke="#ffd35c" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="42" cy="45" r="3.500" fill="#45332f" />
      <circle cx="58" cy="45" r="3.500" fill="#45332f" />
      <path d="M46 53q4 4 8 0" stroke="#45332f" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),
  sprout: (
    <>
      <path d="M50 60V34" stroke="#3f7a35" strokeWidth="5" strokeLinecap="round" />
      <path d="M50 38Q24 40 20 14q28-2 30 24ZM50 34q2-24 30-22-4 26-30 22Z" fill="#fff8c9" />
      <path d="M28 58h44l-5 24H33Z" fill="#e98d68" />
    </>
  ),
  moon: (
    <>
      <path d="M62 10a34 34 0 1 0 24 48A30 30 0 0 1 62 10Z" fill="#ffe28a" />
      <circle cx="80" cy="22" r="4" fill="#fff" />
      <circle cx="90" cy="40" r="2.500" fill="#fff" />
      <circle cx="16" cy="18" r="3" fill="#fff" />
    </>
  ),
}

// 예시 표지입니다. 연동 시 <img src={thumbnail} alt={title} className="cover" /> 로 바꾸면 됩니다.
function BookCover({ book, size = 'md' }) {
  return (
    <div className={`cover cover-${size} cover-${book.color}`} aria-hidden="true">
      <span className="cover-title">{book.title}</span>
      <svg viewBox="0 0 100 90">{motifs[book.motif]}</svg>
      <span className="cover-author">{book.author}</span>
    </div>
  )
}

export default BookCover
