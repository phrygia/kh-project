import { Link } from "react-router";
import BookCover from "../../components/book/BookCover";
import LevelBadge from "../../components/LevelBadge";
import WormProgress from "../../components/WormProgress";
import { missions, readingLogs } from "../../data/sample";

function MissionDetail() {
  const mission = missions[0];

  return (
    <>
      <Link to="/missions" className="back">
        내 미션으로 돌아가기
      </Link>
      <article className="detail">
        <header className="detail-head">
          <BookCover book={mission.book} />
          <div>
            <p className="mission-top">
              <LevelBadge level={mission.level} />
              <span>{mission.period}</span>
              <span>{mission.note}</span>
            </p>
            <h1>{mission.title}</h1>
            <p>
              <Link to="/books/detail" className="link">
                {mission.book.title}
              </Link>{" "}
              {mission.book.author}
            </p>
          </div>
        </header>
        <div className="detail-progress">
          <p className="percent">
            {mission.percent}
            <small>%</small>
          </p>
          <div>
            <WormProgress percent={mission.percent} large />
            <p className="pages">
              <span>
                <strong>{mission.current}쪽</strong> / {mission.target}쪽
              </span>
              <span>사과까지 60쪽 남았어요</span>
            </p>
          </div>
        </div>
      </article>

      <div className="detail-cols">
        <form className="form panel record">
          <h2>오늘 어디까지 읽었나요?</h2>
          <div className="field">
            <label htmlFor="readPage">현재 페이지</label>
            <div className="input-unit">
              <input id="readPage" type="number" min="0" defaultValue="40" />
              <span>쪽</span>
            </div>
          </div>
          <div className="field">
            <label htmlFor="memo">독서 메모</label>
            <textarea
              id="memo"
              rows="3"
              placeholder="기억하고 싶은 문장이나 느낌을 적어요"
            />
          </div>
          <button type="button" className="btn btn-primary btn-block">
            기록하기
          </button>
        </form>

        <section className="logs">
          <h2>독서 기록</h2>
          <ol>
            {readingLogs.map((log) => (
              <li key={log.id}>
                <p className="log-top">
                  <strong>{log.pages}쪽</strong> <span>{log.date}</span>
                </p>
                <p>{log.memo}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="actions detail-actions">
        <Link to="/missions/delete" className="btn btn-danger">
          미션 삭제
        </Link>
        <Link to="/missions/edit" className="btn btn-soft">
          미션 수정
        </Link>
      </div>
    </>
  );
}

export default MissionDetail;
