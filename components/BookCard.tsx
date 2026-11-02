import UpdateBook from "./UpdateBook";
import DeleteBook from "./DeleteBook"

export default function BookCard({book}: {book: any}) {
    const stillToRead = book.totalPages - book.currentPage;
    const returnDate = new Date(book.returnDate).getTime();
    const today = new Date().getTime();
    const daysLeft = Math.ceil((returnDate - today) / (1000 * 60 * 60 * 24));
    const todaysPages = Math.ceil(stillToRead / daysLeft);

    const returnDateFin = new Date(book.returnDate);
    const localTime = returnDateFin.toLocaleDateString("fi-FI");

    return(
        <div className="flex flex-col items-center bg-[#6F0F8C] w-full md:w-60 md:h-55 rounded-2xl shadow-md mt-4 p-5">
            <p className="text-md font-bold mb-3">{book.title}</p>
            <p className="text-sm">You're on page {book.currentPage ? book.currentPage : 0} / {book.totalPages}</p>
            <p className="text-sm">Today you should read:</p>
            <p className="font-bold mt-1 text-sm"> {todaysPages} {todaysPages === 1 ? "page!" : "pages!"}</p>
            <div className="flex">
            <UpdateBook
            book={book} />
            <DeleteBook
            book={book} />
            </div>
            <p className="text-sm">Library return date:</p> 
            <p className="text-sm">{localTime}</p>
        </div>
    )
}