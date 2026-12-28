import { Link } from 'react-router'
import BookCover from '../../components/book/BookCover'
import LevelBadge from '../../components/LevelBadge'
import { books } from '../../data/sample'

function BookDetail() {
  const book = books[0]

  return (
    <>
      <Link to="/books" className="back">검색 결과로 돌아가기</Link>
      <article className="book">
        <div className="book-stage">
          <BookCover book={book} size="lg" />
        </div>
        <div className="book-info">
          <h1>{book.title}</h1>
          <p className="book-author">{book.author} 지음</p>
          <dl className="book-meta">
            <div><dt>출판사</dt><dd>{book.publisher}</dd></div>
            <div><dt>출판일</dt><dd>{book.date}</dd></div>
            <div><dt>ISBN</dt><dd>9791100000001</dd></div>
          </dl>
          <h2>책 소개</h2>
          <p className="book-desc">
            골목 끝 작은 서점은 해가 지면 다시 문을 연다. 계산대에 앉은 건 안경 쓴 고양이 한 마리.
            잠 못 드는 손님에게 꼭 맞는 책을 한 권씩 골라주는 고양이와, 그 밤에 찾아온 사람들의
            다정한 이야기를 담았다.
          </p>
          <Link to="/missions/new" className="btn btn-primary">이 책으로 미션 만들기</Link>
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
  )
}

export default BookDetail
