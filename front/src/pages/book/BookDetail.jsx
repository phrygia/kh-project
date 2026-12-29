import { Link, useNavigate, useParams } from "react-router";
import LevelBadge from "../../components/LevelBadge";
import { useEffect, useState } from "react";
import { searchBook } from "../../api/bookApi";

function BookDetail() {
  const [book, setBook] = useState(null);
  const [msg, setMsg] = useState("불러오는 중입니다.");
  const { isbn } = useParams();
  const navi = useNavigate();

  useEffect(() => {
    searchBook(isbn)
      .then((res) => {
        setBook(res?.data?.items?.[0]);
      })
      .catch((err) => {
        console.error(err);
        setMsg("잠시 후 다시 시도해주세요.");
      });
  }, []);

  if (book === null) {
    return (
      <>
        {/* <Message msg={msg} /> */}
        <p>
          목록으로
          <button onClick={() => navi(-1)}>목록으로</button>
        </p>
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        className="back"
        onClick={() => navi(-1)}
        style={{ backgroundColor: "transparent", border: 0 }}
      >
        검색 결과로 돌아가기
      </button>
      <article className="book">
        <div className="book-stage">
          <img src={book?.cover} alt={book.title} style={{ rotate: "-4deg" }} />
        </div>
        <div className="book-info">
          <h1>{book.title}</h1>
          <p className="book-author">{book.author} 지음</p>
          <dl className="book-meta">
            <div>
              <dt>출판사</dt>
              <dd>{book.publisher}</dd>
            </div>
            <div>
              <dt>출판일</dt>
              <dd>{book.publishDate}</dd>
            </div>
            <div>
              <dt>ISBN</dt>
              <dd>{book.isbn13}</dd>
            </div>
          </dl>
          <h2>책 소개</h2>

          <p
            className="book-desc"
            style={{ wordBreak: "keep-all", whiteSpace: "pre-line" }}
          >
            {book?.contentDetail?.bookIntroduction
              ? book.contentDetail.bookIntroduction
              : "-"}
          </p>
          <Link to="/missions/new" className="btn btn-primary">
            이 책으로 미션 만들기
          </Link>
        </div>
      </article>

      <section className="section">
        <h2 className="section-title">이만큼씩 읽어보면 어때요?</h2>
        <ul className="ideas">
          <li>
            <LevelBadge level="EASY" />
            <strong>하루 5쪽</strong>
            <span>양치하고 잠깐이면 돼요</span>
          </li>
          <li>
            <LevelBadge level="NORMAL" />
            <strong>하루 10쪽</strong>
            <span>출퇴근길에 딱 맞아요</span>
          </li>
          <li>
            <LevelBadge level="HARD" />
            <strong>하루 30쪽</strong>
            <span>주말에 푹 빠져봐요</span>
          </li>
        </ul>
      </section>
    </>
  );
}

export default BookDetail;
