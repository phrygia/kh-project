import { Link } from "react-router";
import BookCover from "./book/BookCover";

const difficulties = [
  { value: "EASY", name: "쉬움", goal: "하루 5쪽", exp: 10 },
  { value: "NORMAL", name: "보통", goal: "하루 10쪽", exp: 20 },
  { value: "HARD", name: "도전", goal: "하루 30쪽", exp: 30 },
];

// 미션 생성·수정 화면이 함께 쓰는 폼 마크업
function MissionForm({ book, mission, edit = false }) {
  return (
    <form className="form panel mission-form">
      <div className="picked">
        <BookCover book={book} size="sm" />
        <div>
          <p className="picked-title">{book.title}</p>
          <p>
            {book.author}, {book.publisher}
          </p>
        </div>
        {!edit && (
          <Link to="/books" className="btn btn-soft">
            다른 책 고르기
          </Link>
        )}
      </div>

      <div className="field">
        <label htmlFor="missionTitle">미션 이름</label>
        <input
          id="missionTitle"
          type="text"
          placeholder="예) 월요일까지 10쪽 읽기"
          defaultValue={mission?.title}
        />
      </div>

      <div className="field-pair">
        <div className="field">
          <label htmlFor="currentPage">현재 페이지</label>
          <div className="input-unit">
            <input
              id="currentPage"
              type="number"
              min="0"
              placeholder="0"
              defaultValue={mission?.current}
            />
            <span>쪽</span>
          </div>
        </div>
        <div className="field">
          <label htmlFor="targetPage">목표 페이지</label>
          <div className="input-unit">
            <input
              id="targetPage"
              type="number"
              min="1"
              placeholder="100"
              defaultValue={mission?.target}
            />
            <span>쪽</span>
          </div>
        </div>
      </div>

      <div className="field-pair">
        <div className="field">
          <label htmlFor="startDate">시작일</label>
          <input
            id="startDate"
            type="date"
            defaultValue={edit ? "2026-12-22" : "2026-12-27"}
          />
        </div>
        <div className="field">
          <label htmlFor="endDate">종료일</label>
          <input
            id="endDate"
            type="date"
            defaultValue={edit ? "2026-12-31" : "2027-01-03"}
          />
        </div>
      </div>

      <fieldset>
        <legend>난이도</legend>
        <div className="levels">
          {difficulties.map((item) => (
            <label
              key={item.value}
              className={`level level-${item.value.toLowerCase()}`}
            >
              <input
                type="radio"
                name="difficulty"
                value={item.value}
                defaultChecked={item.value === "NORMAL"}
              />
              <span className="level-worm" aria-hidden="true">
                <img src="/bookworm.svg" alt="" />
              </span>
              <strong>{item.name}</strong>
              <span>{item.goal}</span>
              <span className="level-exp">+{item.exp} EXP</span>
            </label>
          ))}
        </div>
      </fieldset>

      {edit && (
        <fieldset>
          <legend>미션 상태</legend>
          <div className="choices">
            <label>
              <input type="radio" name="status" defaultChecked />
              <span>진행 중</span>
            </label>
            <label>
              <input type="radio" name="status" />
              <span>완료</span>
            </label>
            <label>
              <input type="radio" name="status" />
              <span>취소</span>
            </label>
          </div>
        </fieldset>
      )}

      <div className="actions">
        <Link
          to={edit ? "/missions/detail" : "/missions"}
          className="btn btn-soft"
        >
          취소
        </Link>
        <button type="button" className="btn btn-primary">
          {edit ? "수정 저장" : "미션 만들기"}
        </button>
      </div>
    </form>
  );
}

export default MissionForm;
