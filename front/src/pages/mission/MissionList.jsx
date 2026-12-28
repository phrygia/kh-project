import { Link } from "react-router";
import BookCover from "../../components/book/BookCover";
import LevelBadge from "../../components/LevelBadge";
import WormProgress from "../../components/WormProgress";
import { doneMissions, missions, pausedMission } from "../../data/sample";

function MissionList() {
  const today = missions[0];

  return (
    <>
      <section className="today">
        <BookCover book={today.book} size="lg" />
        <div className="today-body">
          <p className="today-label">오늘의 독서 미션</p>
          <h1>오늘은 12쪽만 읽어요</h1>
          <p className="today-mission">{today.title}</p>
          <WormProgress percent={today.percent} large />
          <p className="pages">
            <strong>{today.current}쪽</strong> / {today.target}쪽
          </p>
          <Link to="/missions/detail" className="btn btn-primary">
            읽은 쪽수 기록하기
          </Link>
        </div>
      </section>

      <section className="status" aria-label="나의 독서 현황">
        <div className="status-level">
          <p>
            <strong>LV. 3 새싹 독서가</strong> <span>다음 레벨까지 60 EXP</span>
          </p>
          <div
            className="exp"
            role="progressbar"
            aria-label="경험치"
            aria-valuenow="140"
            aria-valuemin="0"
            aria-valuemax="200"
          >
            <span />
          </div>
        </div>
        <dl>
          <div>
            <dt>진행 중</dt>
            <dd>3개</dd>
          </div>
          <div>
            <dt>완료</dt>
            <dd>2개</dd>
          </div>
          <div>
            <dt>읽은 쪽수</dt>
            <dd>397쪽</dd>
          </div>
        </dl>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="section-title">진행 중인 미션</h2>
          <Link to="/missions/new" className="btn btn-leaf">
            새 미션 만들기
          </Link>
        </div>
        <ul className="missions">
          {missions.map((mission) => (
            <li key={mission.id}>
              <Link to="/missions/detail" className="mission">
                <BookCover book={mission.book} size="sm" />
                <div className="mission-body">
                  <p className="mission-top">
                    <LevelBadge level={mission.level} />
                    <span>{mission.note}</span>
                  </p>
                  <h3>{mission.title}</h3>
                  <p className="mission-book">{mission.book.title}</p>
                </div>
                <div className="mission-progress">
                  <WormProgress percent={mission.percent} />
                  <p className="pages">
                    <span>
                      <strong>{mission.current}쪽</strong> / {mission.target}쪽
                    </span>
                    <span>{mission.percent}%</span>
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h2 className="section-title">잠깐 쉬고 있는 미션</h2>
        <div className="paused">
          <BookCover book={pausedMission.book} size="sm" />
          <div className="paused-body">
            <h3>{pausedMission.title}</h3>
            <p>
              기간이 지났지만 괜찮아요. {pausedMission.current}쪽까지 읽은
              기록은 그대로 있어요.
            </p>
          </div>
          <div className="paused-actions">
            <Link to="/missions/edit" className="btn btn-soft">
              기간 늘리기
            </Link>
            <Link to="/missions/new" className="btn btn-soft">
              새로 시작하기
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">완료한 미션</h2>
        <ul className="done">
          {doneMissions.map((mission) => (
            <li key={mission.id}>
              <BookCover book={mission.book} size="sm" />
              <div>
                <h3>{mission.title}</h3>
                <p>{mission.period}</p>
                <WormProgress percent={100} />
              </div>
              <span className="stamp">
                +{mission.exp}
                <small>EXP</small>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default MissionList;
