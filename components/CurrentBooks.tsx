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
        <div className="md:flex flex-col items-center">
        <div className="md:m-10">
            {books.map((book) => (
                <BookCard key={book.id} book={book} />
            ))}
        </div>
        </div>
    )
}