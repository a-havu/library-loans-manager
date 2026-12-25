"use client"

import { useState } from 'react';
import ConfirmationModal from './ConfirmationModal';
import { useRouter } from 'next/navigation';

export default function DeleteBook({book}: {book : any}) {
    const [showModal, setShowModal] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        const res = await fetch("/api", {
          method: "DELETE",
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ _id: book._id }),
        });
        setShowModal(false);
        router.refresh();
    }

    return(
        <div>
            <button className="font-bold bg-[#A46D76] rounded-2xl p-3 text-sm text-black m-2" onClick={() => setShowModal(true)}>
                Delete
            </button>
            <ConfirmationModal 
            isOpen={showModal}
            message={`Delete "${book.title}"?`}
            onConfirm={handleDelete}
            onCancel={() => setShowModal(false)}
            />
        </div>
    )
}