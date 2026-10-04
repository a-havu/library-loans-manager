"use client";
import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from "next/navigation";

export default function BookForm({ onClose, mode, book }: {onClose: any, mode: string, book: any}) {
  const [formData, setFormData] = useState({
    title: '',
    total_pages: '',
    due_date: '',
    current_page: '0',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const dueDate = new Date(book.due_date).getDate();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
        const { data, error: supabaseError } = await supabase
                .from('books')
                .insert([{
                    title: formData.title,
                    total_pages: formData.total_pages ? parseInt(formData.total_pages) : null,
                    due_date: formData.due_date
                }])
                .select()
                .single();

            if (supabaseError) throw supabaseError;
            onClose();
            
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
            router.refresh();
        }
    };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md my-4 max-w-md text-black">
      <div className="flex flex-row justify-between mb-4">
        <h2 className="text-2xl font-bold">{mode === "add" ? "Add book" : "Update book"}</h2>
      <button className="text-2xl" onClick={onClose}
        >X
        </button>
        </div>
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>
      )}
      

      <form onSubmit={handleSubmit} className="space-y-4 w-full md:w-100">
          {mode === "edit" ?
          <div>
        <label className="block text-sm font-medium mb-1">Current page</label>
        <input
            type="number"
            name="current_page"
            value={formData.current_page}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-[#C689D9] outline-none"
            placeholder={book.current_page}
            required
          />
      </div> 
      : null}
        
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-[#C689D9] outline-none"
            placeholder={book ? book.title : "Enter book title"}
            required={!book}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Total Pages</label>
          <input
            type="number"
            name="total_pages"
            value={formData.total_pages}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-[#C689D9] outline-none"
            placeholder={book ? book.total_pages : "Number of pages"}
            min="1"
            required={!book}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Due date</label>
          <input
            type="date"
            name="due_date"
            value={formData.due_date}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-[#C689D9] outline-none"
            required={!book}
          />
        </div>

        <div className="flex flex-row justify-center gap-5">
              <button
          type="submit"
          disabled={loading}
          className="bg-black text-white p-3 rounded-2xl md:font-bold"
        >
          {mode === "edit" ? "Update" : "Add Book"}
        </button>
        {mode === "edit" ?
        <button className="bg-red-900 text-white md:font-bold p-3 rounded-2xl">
          Delete book</button>
      : null}
        </div>
      </form>
    </div>
  );
}