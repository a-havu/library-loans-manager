import UpdateBook from "./UpdateBook";
import DeleteBook from "./DeleteBook"

export default function BookCard({book}: {book: any}) {
    const stillToRead = book.total_pages - book.current_page;
    const dueDate = new Date(book.due_date).getTime();
    const today = new Date().getTime();
    const daysLeft = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
    const todaysPages = Math.ceil(stillToRead / daysLeft);

    return(
        <div className="flex flex-col items-center bg-[#6F0F8C] w-full md:w-60 md:h-55 rounded-2xl shadow-md mt-4 p-5">
            <p className="text-md font-bold mb-3">{book.title}</p>
            <p className="text-sm">You're on page {book.current_page ? book.current_page : 0} / {book.total_pages}</p>
            <p className="text-sm">Today you should read:</p>
            <p className="font-bold mt-1 text-sm"> {todaysPages} {todaysPages === 1 ? "page!" : "pages!"}</p>
            <UpdateBook
            book={book} />
            <DeleteBook
            book={book} />
            <p className="text-sm">Library return date:</p> 
            <p className="text-sm">{book.due_date}</p>
        </div>
    )
}