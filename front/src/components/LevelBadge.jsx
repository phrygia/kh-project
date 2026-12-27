const levels = {
  EASY: '쉬움',
  NORMAL: '보통',
  HARD: '도전',
}

function LevelBadge({ level }) {
  return <span className={`badge badge-${level.toLowerCase()}`}>{levels[level]}</span>
}

export default LevelBadge
