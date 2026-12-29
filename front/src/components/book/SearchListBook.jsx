import { Link } from "react-router";

function SearchListBook({ book }) {
  return (
    <Link
      to={`/books/detail/${book.isbn13}`}
      className="shelf-book"
    >
      <span className="shelf-stand">
        <img src={book.cover} alt={`${book.title} 커버`} className="cover" />
      </span>
      <span className="shelf-title">{book.title}</span>
      <span className="shelf-meta">{book.author}</span>
      <span className="shelf-meta">
        {book.publisher}, {book.publishDate}
      </span>
    </Link>
  );
}

export default SearchListBook;
