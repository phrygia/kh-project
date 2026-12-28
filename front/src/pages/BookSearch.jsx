import { Link } from "react-router";
import BookCover from "../components/BookCover";
import SearchBefore from "../components/SearchBefore";
import SearchEmpty from "../components/SearchEmpty";
import { books } from "../data/sample";
import { searchBooks } from "../api/bookApi";
import { useState } from "react";

const keywords = { before: "", empty: "고양잉", results: "고양이" };

// view: 'before'(검색 전) | 'empty'(결과 없음) | 'results'(결과 있음)
function BookSearch({ view = "results" }) {
  const [keyword, setKeyword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    searchBooks(keyword).then((res) => {
      console.log(res);
    });
  };

  return (
    <>
      <section className="search-top">
        <h1>어떤 책을 읽어볼까요?</h1>
        <form className="search-bar" role="search" onSubmit={handleSubmit}>
          <select aria-label="검색 기준" defaultValue="title">
            <option value="title">제목</option>
            <option value="person">저자</option>
          </select>
          <input
            type="search"
            aria-label="검색어"
            placeholder="책 제목을 입력해주세요."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            검색
          </button>
        </form>
      </section>

      {view === "before" && <SearchBefore />}
      {view === "empty" && <SearchEmpty keyword={keywords.empty} />}
      {view === "results" && (
        <>
          <p className="search-count">
            <strong>고양이</strong> 검색 결과 24권
          </p>

          <ul className="shelf">
            {books.map((book) => (
              <li key={book.id}>
                <Link to="/books/detail" className="shelf-book">
                  <span className="shelf-stand">
                    <BookCover book={book} />
                  </span>
                  <span className="shelf-title">{book.title}</span>
                  <span className="shelf-meta">{book.author}</span>
                  <span className="shelf-meta">
                    {book.publisher}, {book.date}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <nav className="pagination" aria-label="검색 결과 페이지">
            <button type="button" disabled>
              이전
            </button>
            <button type="button" aria-current="page">
              1
            </button>
            <button type="button">2</button>
            <button type="button">3</button>
            <button type="button">다음</button>
          </nav>
        </>
      )}
    </>
  );
}

export default BookSearch;
