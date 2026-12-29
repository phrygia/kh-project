import { useSearchParams } from "react-router";
import SearchBefore from "../../components/book/SearchBefore";
import SearchEmpty from "../../components/book/SearchEmpty";
// import { books } from "../../data/sample";
import { searchBooks } from "../../api/bookApi";
import { useEffect, useState } from "react";
import SearchListBook from "../../components/book/SearchListBook";

function BookSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") ?? "";
  const [keyword, setKeyword] = useState("");
  const [text, setText] = useState(query);
  const [list, setList] = useState([]);
  const [pageNo, setPageNo] = useState(1);
  const [meta, setMeta] = useState({
    is_end: false,
    total_count: 0,
    is_empty: false,
  });

  // searchWord: 검색어, nextPage: 불러올 페이지
  const handleSearchBooks = (searchWord, nextPage) => {
    searchBooks(searchWord, nextPage)
      .then((res) => {
        // 백엔드 응답: { items, currentPage, totalCount }
        const items = res?.data?.items ?? [];
        const pageSize = 12; // 백엔드 BookService의 pageSize와 같은 값
        const totalCount = res?.data?.totalCount ?? 0;

        // 1페이지(새 검색)면 목록을 새로 바꾸고, 더보기면 뒤에 이어 붙이기
        setList((prev) => (nextPage === 1 ? items : [...prev, ...items]));
        setPageNo(nextPage);
        setMeta({
          is_end: items.length === 0 || nextPage * pageSize >= totalCount,
          total_count: totalCount,
          is_empty: nextPage === 1 && items.length === 0,
        });
      })
      .catch((e) => {
        console.log(e.response);
      })
      .finally(() => {
        setKeyword(searchWord);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim().length < 1) return;

    setSearchParams({ query: text.trim() });
    handleSearchBooks(text, 1);
  };

  useEffect(() => {
    if (!query) return;
    handleSearchBooks(query, 1);
  }, [query]);

  return (
    <>
      <section className="search-top">
        <h1>어떤 책을 읽어볼까요?</h1>
        <form className="search-bar" role="search" onSubmit={handleSubmit}>
          {/* <select aria-label="검색 기준" defaultValue="title">
            <option value="title">제목</option>
            <option value="person">저자</option>
          </select> */}
          <input
            type="search"
            aria-label="검색어"
            placeholder="책 제목을 입력해주세요."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            검색
          </button>
        </form>
      </section>

      {meta.is_empty ? (
        <SearchEmpty keyword={keyword} />
      ) : list.length > 0 ? (
        <>
          <p className="search-count">
            <strong>{keyword}</strong> 검색 결과 {meta.total_count}권
          </p>

          <ul className="shelf">
            {list.map((book) => (
              <li key={book.link}>
                <SearchListBook book={book} />
              </li>
            ))}
          </ul>

          <div className="more">
            {/* <p>24권 중 8권을 보고 있어요</p> */}
            {!meta.is_end && (
              <button
                type="button"
                className="btn btn-leaf"
                onClick={() => {
                  if (!meta.is_end) {
                    handleSearchBooks(keyword, pageNo + 1);
                  }
                }}
              >
                더보기
              </button>
            )}
          </div>
        </>
      ) : (
        <SearchBefore />
      )}
    </>
  );
}

export default BookSearch;
