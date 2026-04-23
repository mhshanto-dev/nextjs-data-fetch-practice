
export const generateStaticParams = async () => {
    const res = await fetch("http://localhost:5000/books", {cache: "force-cache"});
    const books = await res.json();
    return books.map(book => ({bookId: book.id.toString()}));
}

const BookDetailsPage = async ({params}) => {
    const {bookId} = await params;
    const res = await fetch(`http://localhost:5000/books/${bookId}`);
    const book = await res.json();
    return (
        <div>
            <h1>Book Details: {book.title}</h1>
            <p>{book.description}</p>
            <p>Author: {book.author}</p>
            <p>Genre: {book.genre}</p>
            <p>Price: ${book.price.toFixed(2)}</p>
        </div>
    );
};

export default BookDetailsPage;