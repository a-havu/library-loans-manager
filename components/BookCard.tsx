export default function BookCard({book}: {book: any}) {
    const stillToRead = book.total_pages - book.current_page;
    const dueDate = new Date(book.due_date).getTime();
    const today = new Date().getTime();
    const daysLeft = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
    const todaysPages = Math.ceil(stillToRead / daysLeft);

    return(
        <div className="bg-[#6F0F8C] w-50 h-60 rounded-lg shadow-md m-2 p-3">
            <p className="text-lg">{book.title}</p>
            <p>You're on page {book.current_page} / {book.total_pages}</p>
            <p>Today you should read {todaysPages} pages</p>
            <button className="bg-black rounded-lg p-1">Update/Delete</button>
        </div>
    )
}