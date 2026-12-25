'use client'

import BookForm from './BookForm'
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddBook() {
    const [showForm, setShowForm] = useState(false);
    const router = useRouter();
    const handleClose = () => {
        setShowForm(false);
        router.refresh();
    };

    return(
        <div>
        <button className="text-sm border border-2 border-[#40041B] text-black bg-[#696E44] font-bold p-4 rounded-2xl mt-4" onClick={() => setShowForm(true)}>
            Add book
            </button>
            {showForm && (
                <>
                    <div 
                        className="fixed inset-0 bg-black/20 z-40"
                        onClick={handleClose}
                    />
                    <div className="fixed inset-0 z-50 flex items-center justify-center shadow-lg">
                        <BookForm onClose={handleClose} book={null} />
                    </div>
                </>
            )}
    </div>
    )
}