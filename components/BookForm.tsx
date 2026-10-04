"use client";
import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from "next/navigation";

export default function BookForm({ onClose }: {onClose: any}) {
  const [formData, setFormData] = useState({
    title: '',
    total_pages: '',
    due_date: '',
    current_page: '0',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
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
            
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
            router.refresh();
        }
    };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md my-4 max-w-md text-black">
      <h2 className="text-2xl font-bold mb-4">Add New Book</h2>
      
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>
      )}
      

      <form onSubmit={handleSubmit} className="space-y-4 w-full md:w-100">
        <div>
          <label className="block text-sm font-medium mb-1">Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-[#C689D9] outline-none"
            placeholder="Enter book title"
            required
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
            placeholder="Number of pages"
            min="1"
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
            placeholder="Library due date"
          />
        </div>
              <button
          type="submit"
          disabled={loading}
          className={`w-full bg-black text-white py-3 rounded-2xl font-bold transition ${
            loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-800'
          }`}
        >
          {loading ? 'Adding...' : 'Add Book'}
        </button>
                <button 
        className="w-full text-black text-md bg-[#820D3D] rounded-2xl text-white p-3"
        onClick={onClose}
        >Close</button>
      </form>
    </div>
  );
}