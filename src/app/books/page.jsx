
import BookCard from './../../components/BookCard';

const BooksPage = async () => {
    const res = await fetch("http://localhost:5000/books", {cache: "force-cache"});
    const books = await res.json();

    return (
        <div>
            <h2>Books: { books.length}</h2>
             <div className='grid grid-cols-3 gap-5 bg-red-900 border border-b-red-100 container mx-auto p-5 rounded-md'>
                {
                    books.map(book=> <BookCard key={book.id} book={book} />)
                }
             </div>
        </div>
    );
    };

export default BooksPage;