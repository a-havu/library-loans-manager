"use client";
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from "next/navigation";

type ValidationErrorType = {
  title?: string;
  total_pages?: string;
  due_date?: string;
  current_page?: string;
};

export default function BookForm({ onClose, book }: {onClose: any, book: any}) {
  const [formData, setFormData] = useState({
    title: '',
    total_pages: '',
    due_date: '',
    current_page: '0',
  }
  );
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const [validationErrors, setValidationErrors] = useState<ValidationErrorType>({});

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || "",
        total_pages: book.total_pages?.toString() || "",
        due_date: book.due_date || "",
        current_page: book.current_page || "0"
      });
    } else {
      setFormData({
        title: "",
        total_pages: "",
        due_date: "",
        current_page: "0",
      });
    }
  }, [book]);


const validateFormData = (data: {
  title: string;
  total_pages: string;
  due_date: string;
  current_page: string;
}, isEditing: boolean): ValidationErrorType => {
  const newErrors: ValidationErrorType = {};
  
  if (!data.title.trim()) {
    newErrors.title = "Title is required";
  } else if (data.title.length < 2) {
    newErrors.title = "Title must be at least 2 characters";
  }
  
  if (!isEditing && !data.total_pages) {
    newErrors.total_pages = "Total pages is required";
  } else if (data.total_pages) {
    const pages = parseInt(data.total_pages);
    if (isNaN(pages) || pages < 1) {
      newErrors.total_pages = "Must be at least 1 page";
    }
  }
  
  if (!isEditing && !data.due_date) {
    newErrors.due_date = "Return date is required";
  } else if (data.due_date) {
    const dueDate = new Date(data.due_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (dueDate < today) {
      newErrors.due_date = "Return date cannot be in the past";
    }
  }
  
  if (isEditing) {
    const currentPage = parseInt(data.current_page);
    if (isNaN(currentPage) || currentPage < 0) {
      newErrors.current_page = "Current page must be 0 or greater";
    }
    const pages = parseInt(data.total_pages);
    if (currentPage > pages) {
        newErrors.current_page = "Current page can't be greater than total pages"
    }
  }
  
  return newErrors;
};

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setError("");
  setValidationErrors({});// Clear previous errors
  
  const isEditing = !!book;
  const validationErrors = validateFormData(formData, isEditing);

  if (Object.keys(validationErrors).length > 0) {
    setValidationErrors(validationErrors);
    setLoading(false);
    return;
  }

  setLoading(true);

    try {
      const payload = {
        title: formData.title,
        total_pages: formData.total_pages ? parseInt(formData.total_pages) : null,
        due_date: formData.due_date === "" ? null : formData.due_date,
        current_page: formData.current_page ? parseInt(formData.current_page) : 0
        };

        let supabaseError;

         if (isEditing) {
          // update existing book
          ({ error: supabaseError } = await supabase
          .from('books')
          .update(payload)
          .eq('id', book.id)
          .select()
          .single());
        } else {
          // create new book
          ({ error: supabaseError } = await supabase
            .from('books')
            .insert([payload])
            .select()
            .single());
        }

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
        <h2 className="text-2xl font-bold">{book ? "Update book" : "Add book"}</h2>
      <button className="text-2xl" onClick={onClose}
        >X
        </button>
        </div>
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>
      )}
      

      <form onSubmit={handleSubmit} className="space-y-4 w-full md:w-100">
          {book ?
          <div>
        <label className="block text-sm font-medium mb-1">Current page</label>
        <input
            type="number"
            name="current_page"
            value={formData.current_page}
            onChange={(e) => {
              handleChange(e);
              setValidationErrors(prev => ({ ...prev, title: undefined }));
            }}
            className={`w-full border rounded-lg p-2 focus:ring-2 outline-none ${
              validationErrors.current_page 
                ? 'border-red-500 focus:ring-red-300 text-black' 
                : 'focus:ring-[#C689D9]'
            }`}
            placeholder={book.current_page}
            required
          />
          {validationErrors.current_page && (
            <p className="text-sm text-red-600 mt-1">{validationErrors.current_page}</p>
          )}
      </div> 
      : null}
        
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={(e) => {
              handleChange(e);
              setValidationErrors(prev => ({ ...prev, title: undefined }));
            }}
            className={`w-full border rounded-lg p-2 focus:ring-2 outline-none ${
              validationErrors.title 
                ? 'border-red-500 focus:ring-red-300 text-black' 
                : 'focus:ring-[#C689D9]'
            }`}
            placeholder={book && book.title ? book.title.toString() : "Enter book title"}
            required={!book}
          />
          {validationErrors.title && (
            <p className="text-sm text-red-600 mt-1">{validationErrors.title}</p>
          )}
        </div>


        <div>
          <label className="block text-sm font-medium mb-1">Total Pages</label>
          <input
            type="number"
            name="total_pages"
            value={formData.total_pages}
            onChange={(e) => {
              handleChange(e);
              setValidationErrors(prev => ({ ...prev, title: undefined }));
            }}
            className={`w-full border rounded-lg p-2 focus:ring-2 outline-none ${
              validationErrors.total_pages 
                ? 'border-red-500 focus:ring-red-300' 
                : 'focus:ring-[#C689D9]'
            }`}
            placeholder={book ? book.total_pages : "Number of pages"}
            min="1"
            required={!book}
          />
          {validationErrors.total_pages && (
            <p className="text-sm text-red-600 mt-1">{validationErrors.total_pages}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Return date</label>
          <input
            type="date"
            name="due_date"
            value={formData.due_date}
            onChange={(e) => {
              handleChange(e);
              setValidationErrors(prev => ({ ...prev, title: undefined }));
            }}
            className={`w-full border rounded-lg p-2 focus:ring-2 outline-none ${
            validationErrors.due_date 
              ? 'border-red-500 focus:ring-red-300' 
              : 'focus:ring-[#C689D9]'
          }`}
            required={!book}
          />
          {validationErrors.due_date && (
            <p className="text-sm text-red-600 mt-1">{validationErrors.due_date}</p>
          )}
        </div>

        <div className="flex flex-row justify-center gap-5">
              <button
          type="submit"
          disabled={loading}
          className="bg-black text-white p-3 rounded-2xl md:font-bold"
        >
          {book ? "Update Book" : "Add Book"}
        </button>
        </div>
      </form>
    </div>
  );
}