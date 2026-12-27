// 책벌레 진행률 바: percent(0~100)만큼 몸이 길어지고, 끝에 있는 사과를 향해 갑니다.
function WormProgress({ percent, large = false, label = '미션 진행률' }) {
  return (
    <div
      className={`worm ${large ? 'worm-large' : ''} ${percent === 100 ? 'worm-done' : ''}`}
      style={{ '--p': percent / 100 }}
      role="progressbar"
      aria-label={label}
      aria-valuenow={percent}
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <svg className="worm-apple" viewBox="0 0 30 32" aria-hidden="true">
        <path d="M15 10C8 5 2 10 2 18s6 13 10 13c1.500 0 2-.6 3-.6s1.500.6 3 .6c4 0 10-5 10-13S22 5 15 10Z" fill="#f4647f" />
        <path d="M15 10q0-5 3-8" stroke="#6b4a3a" strokeWidth="2.500" fill="none" strokeLinecap="round" />
        <path d="M18 6q5-5 9-2-3 5-9 2Z" fill="#7fbd50" />
        <path d="M7 15q1-3 4-3" stroke="#ffc2cd" strokeWidth="2.500" fill="none" strokeLinecap="round" />
      </svg>
      <span className="worm-body">
        <img className="worm-head" src="/bookworm.svg" alt="" />
      </span>
    </div>
  )
}

export default WormProgress
