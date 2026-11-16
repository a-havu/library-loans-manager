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

    const updated = new Date(book._updatedAt).getDate();
    const now = new Date().getDate();
    
    return(
        <div className="flex flex-col items-center { updated === now ? bg-black : bg-[#40041B] } w-70 rounded-2xl mt-4 p-3">
            <div className="flex flex-row gap-2 justify-between">
                <p className="text-sm font-bold">{book.title}</p>
                <p className="text-sm">{book.currentPage ? book.currentPage : 0} / {book.totalPages}</p>
            </div>
            <div className="flex flex-row gap-2 m-1">
                <p className="text-sm">Today's read:</p>
                <p className="font-bold text-sm"> {todaysPages} {todaysPages === 1 ? "page" : "pages"} → p {+book.currentPage + todaysPages}</p>
            </div>
            <div className="flex flex-row gap-1 m-1">
                <p className="text-sm">Return date:</p>
                { today > returnDate ?
                <p className="text-sm font-bold text-red-500">{localTime}</p>
                :
                <p className="text-sm">{localTime}</p>}
            </div>
            <div className="flex mt-2">
            <UpdateBook
            book={book} />
            <DeleteBook
            book={book} />
            </div>
        </div>
    )
}