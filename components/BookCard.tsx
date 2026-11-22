"use client"

import { useEffect, useState } from "react";
import UpdateBook from "./UpdateBook";
import DeleteBook from "./DeleteBook"

function useMidnightTick() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const schedule = () => {
      const next = new Date();
      next.setHours(24, 0, 0, 0);
      const ms = next.getTime() - Date.now();
      const id = setTimeout(() => {
        setNow(new Date());
        schedule();
      }, ms);
      return id;
    };
    const id = schedule();
    return () => clearTimeout(id);
  }, []);

  return now;
}

export default function BookCard({book}: {book: any}) {
    const now = useMidnightTick();

    const stillToRead = book.totalPages - book.currentPage;
    const returnDate = new Date(book.returnDate).getTime();
    const today = now.getTime();
    const daysLeft = Math.max(1, Math.ceil((returnDate - today) / (1000 * 60 * 60 * 24)));
    book.todaysPages = Math.ceil(stillToRead / daysLeft);

    const returnDateFin = new Date(book.returnDate);
    const localTime = returnDateFin.toLocaleDateString("fi-FI");
    
    return(
        <div className="flex flex-col border border-black border-2 relative bg-[#40041B] w-70 rounded-2xl m-4 p-3">
            <div className="flex flex-row gap-2 justify-between">
                <p className="text-md text-[#E3E291] font-bold leading-none m-2 w-40">{book.title}</p>
                <p className="text-xs text-white">{book.currentPage ? book.currentPage : 0} / {book.totalPages}</p>
            </div>
            <div className="flex flex-col items-center">
                <p className="text-md text-white m-1"> {book.todaysPages} {book.todaysPages === 1 ? "page" : "pages"} ➔ p {+book.currentPage + +book.todaysPages}</p>
            <div className="flex flex-row gap-1 m-1">
                <p className="text-sm text-white opacity-60">Return date:</p>
                { today > returnDate ?
                <p className="text-sm font-bold text-red-500">{localTime}</p>
                :
                <p className="text-sm opacity-60 text-white">{localTime}</p>}
            </div>
            <div className="flex">
            <UpdateBook
            book={book} />
            <DeleteBook
            book={book} />
            </div>
            </div>
        </div>
    )
}