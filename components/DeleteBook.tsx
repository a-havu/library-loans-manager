"use client"

import { useState } from 'react';
import ConfirmationModal from './ConfirmationModal';

export default function DeleteBook({book}: {book : any}) {
    const [showModal, setShowModal] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        setIsDeleting(true);
        await fetch(book, {method: "DELETE"});
    }

    return(
        <div>
            <button className="bg-gray-800 rounded-xl p-2 text-sm m-1" onClick={() => setShowModal(true)}>
                Delete
            </button>
            <ConfirmationModal 
            isOpen={showModal}
            message="Delete project?"
            onConfirm={handleDelete}
            onCancel={() => setShowModal(false)}
            />
        </div>
    )
}