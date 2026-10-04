import { supabase } from '@/lib/supabaseClient'
import BookCard from "./BookCard";

export default async function CurrentBooks() {
    const { data: books, error } = await supabase
        .from('books')
        .select('*')
        .order('created_at', { ascending: false })
    
    if (error) {
        console.error('Error fetching books:', error)
        return <div>Error loading books</div>
    }

    return(
        <div>
        <h3 className="text-lg text-black">Currently reading</h3>
        <div className="grid grid-cols-3 gap-4 m-5">
            {books.map((book) => (
                <BookCard key={book.id} book={book} />
            ))}
        </div>
        </div>
    )
}