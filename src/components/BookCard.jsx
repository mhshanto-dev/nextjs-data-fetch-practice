import Link from "next/link";


const BookCard = ({book}) => {
    const {title, author, genre, price, rating, pages, published, cover, description} = book;
    return (
        <div className="card w-96 bg-base-100 card-md shadow-sm">
  <div className="card-body">
    <h2 className="card-title">{title}</h2>
    <p>{description}</p>
    <p>Author: {author}</p>
    <p>Genre: {genre}</p>
    <p>Price: ${price.toFixed(2)}</p>
    <div className="justify-end card-actions">
     <Link href={`/books/${book.id}`} className="btn btn-primary">
  Show Details</Link>
    </div>
  </div>
</div>
    );
};

export default BookCard;