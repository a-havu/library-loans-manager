'use client'
import { useState } from 'react';
import BookForm from './BookForm';
import { useRouter } from 'next/navigation';

export default function UpdateBook({book}: {book: any}) {
    const [showForm, setShowForm] = useState(false);
    const router = useRouter();
    const handleClose = () => {
        setShowForm(false);
        router.refresh();
    };

    return(
        <div>
            <button className="font-bold bg-[#696E44] text-sm p-3 text-black rounded-2xl m-2" onClick={() => setShowForm(true)}>
                Update
                </button>
            {showForm && (
                <div>
                    <div 
                    className="fixed inset-0 bg-black/20 z-40"
                    onClick={handleClose}
                    />
                    <div className="fixed inset-0 z-50 flex items-center justify-center shadow-lg">
                    <BookForm onClose={handleClose} book={book}/>
                    </div>
                    </div>
                    )}
        </div>
    )
}