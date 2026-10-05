'use client'
import { useState } from 'react';
import BookForm from './BookForm';

export default function UpdateBook({book}: {book: any}) {
    const [showForm, setShowForm] = useState(false);
    const handleClose = () => {
        setShowForm(false);
    };

    return(
        <div>
            <button className="bg-black text-sm p-3 text-white rounded-xl mt-3" onClick={() => setShowForm(true)}>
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