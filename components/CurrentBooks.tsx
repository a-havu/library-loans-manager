import BookCard from "./BookCard";
import { client } from '@/sanity/lib/client'

export default async function CurrentBooks() {

    const books = await client.fetch(`*[_type == "book"] | order(_createdAt desc)`)

    return(
        <div className="md:flex flex-col items-center">
        <div className="md:m-10">
            {books.map((book: any) => (
                <BookCard key={book._id} book={book} />
            ))}
        </div>
        </div>
    )
}