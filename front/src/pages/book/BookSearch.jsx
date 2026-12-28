import { Link, useSearchParams } from "react-router";
// import BookCover from "../../components/book/BookCover";
import SearchBefore from "../../components/book/SearchBefore";
import SearchEmpty from "../../components/book/SearchEmpty";
// import { books } from "../../data/sample";
import { searchBooks } from "../../api/bookApi";
import { useState } from "react";
import SearchListBook from "../../components/book/SearchListBook";

function BookSearch() {
  const [keyword, setKeyword] = useState("");
  const [text, setText] = useState("");
  const [list, setList] = useState([]);
  const [meta, setMeta] = useState({
    is_end: false,
    total_count: 0,
    is_empty: false,
  });
  const [pageNo, setPageNo] = useState(1);
  // const { pageParam } = useParams();
  // const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // const query = searchParams.get("query");
  // const page = searchParams.get("page");

  // searchWord: 검색어, nextPage: 불러올 페이지
  const handleSearchBooks = (searchWord, nextPage) => {
    searchBooks(searchWord, nextPage)
      .then((res) => {
        const documents = res?.data?.documents ?? [];

        // 1페이지(새 검색)면 목록을 새로 바꾸고, 더보기면 뒤에 이어 붙이기
        setList((prev) =>
          nextPage === 1 ? documents : [...prev, ...documents],
        );
        setPageNo(nextPage);
        if (res?.data?.meta) {
          setMeta({
            is_end: !!res.data?.meta?.is_end,
            total_count: res?.data?.meta?.total_count,
            is_empty: nextPage === 1 && documents.length === 0,
          });
        }
      })
      .catch((e) => {
        console.log(e.response);
      })
      .finally(() => {
        setKeyword(searchWord);
      });
  };

  // useEffect(() => {
  //   if (query?.trim()?.length > 0) {
  //   }
  // }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim().length < 1) {
      console.log("노노노");
      return;
    }

    // setSearchParams({ query: keyword, page: pageNo });
    handleSearchBooks(text, 1);
    // setSearchParams({ page: String(Number(page || 1) + 1), query: keyword });
    // navigate(`/books?query=${keyword}`);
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
            <strong>{keyword}</strong> 검색 결과 24권
          </p>

          <ul className="shelf">
            {list.map((book) => (
              <li key={book.isbn}>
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
