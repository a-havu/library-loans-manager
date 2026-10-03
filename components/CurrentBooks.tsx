import PocketBase from "pocketbase"
import BookCard from "./BookCard";

export default async function CurrentBooks() {
    const pb = new PocketBase('http://127.0.0.1:8090');
    const books = await pb.collection('books').getFullList({
        sort: '-created',
    });

    return(
        <div>
        <h3 className="text-lg text-black">Nyt luvussa olevat kirjat</h3>
        <div className="grid grid-cols-3 gap-4 m-5">
            {books.map((book) => (
                <BookCard key={book.id} book={book} />
            ))}
        </div>
        </div>
    )
}