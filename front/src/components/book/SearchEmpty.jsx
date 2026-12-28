import Bookworm from "./Bookworm";

// 검색 결과 없음: 돋보기를 들고 책을 찾는 책벌레
function SearchEmpty({ keyword }) {
  return (
    <section className="search-state">
      <div className="empty-shelf">
        <span className="question question-left" aria-hidden="true">
          ?
        </span>
        <Bookworm searching />
        <span className="question question-right" aria-hidden="true">
          ?
        </span>
      </div>
      <h2>
        <em>{keyword}</em>
        검색 결과가 없어요
      </h2>
      <p>책벌레가 구석구석 찾아봤지만 보이지 않아요.</p>
      <ul className="search-tips">
        <li>제목의 일부만 짧게 적어 보세요.</li>
        <li>오타나 띄어쓰기를 확인해 보세요.</li>
        <li>검색 기준을 저자로 바꿔 보세요.</li>
      </ul>
    </section>
  );
}

export default SearchEmpty;
