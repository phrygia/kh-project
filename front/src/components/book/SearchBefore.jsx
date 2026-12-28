import Bookworm from "./Bookworm";

// 검색 전: 책이 꽂히길 기다리는 빈 책장
function SearchBefore() {
  return (
    <section className="search-state">
      <div className="empty-shelf">
        <span className="slot" />
        <span className="slot slot-short" />
        <Bookworm />
        <span className="slot slot-short" />
        <span className="slot" />
      </div>
      <h2>책장이 텅 비어 있어요</h2>
      <p>읽고 싶은 책을 검색하면 여기에 꽂아 둘게요.</p>
    </section>
  );
}

export default SearchBefore;
