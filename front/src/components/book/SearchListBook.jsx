import { Link } from "react-router";

function SearchListBook({ book }) {
  return (
    <Link
      to={`/books/detail/${encodeURIComponent(book.isbn)}`}
      className="shelf-book"
    >
      <span className="shelf-stand">
        <img src={book?.thumbnail} alt={`${book.title} 커버`} />
      </span>
      <span className="shelf-title">{book.title}</span>
      <span className="shelf-meta">{book?.authors?.join(", ")}</span>
      <span className="shelf-meta">
        {book.publisher}, {book.datetime}
      </span>
    </Link>
  );
}

export default SearchListBook;
