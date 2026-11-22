"use client";
import { useForm } from "react-hook-form"
import { useRouter } from "next/navigation";
import { kMaxLength } from "buffer";

  interface IFormInput {
    title: string,
    totalPages: number,
    returnDate: Date,
    currentPage: number,
  }

export default function BookForm({ onClose, book }: {onClose: any, book: any}) {
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IFormInput>({ defaultValues: book ?? {} })

    const router = useRouter();

    const onSubmit = async (data: IFormInput) => {
      try {
          const res = await fetch("/api", {
          method: book ? "PUT" : "POST",
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(
            book
            ? { ...data, _id: book._id }
            : data
          ),
        });

        if (res.ok) {
          router.refresh();
          onClose();
        }
      } catch(e) {
          console.error(e)
      }
    }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
    <div className="bg-[#A4A68F] p-6 rounded-2xl shadow-md my-4 text-black text-sm w-70">
      <div className="flex flex-row justify-between mb-4">
        <h2 className="text-lg font-bold">{book ? "Update book" : "Add book"}</h2>
      <button className="text-lg" onClick={onClose}
        >X
        </button>
        </div>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">
          {book ?
          <div>
        <label className="block text-sm font-medium mb-1">Current page</label>
        <input
        type="number"
        className={`w-full border rounded-lg p-2 focus:ring-2 outline-none text-xs bg-[#E0E3C8]`}
        placeholder={book.currentPage ? book.currentPage : null}
        required
        {...register("currentPage", {
          min: {
            value: book.currentPage,
            message: "Can't go back in pages!"
          },
          max: {
            value: book.totalPages,
            message: "Can't go over total pages!"
          }
        })}
          />
            <p className="text-xs text-red-800 mt-1">{errors.currentPage?.message}</p>
      </div>
      : null 
      }
        
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
          {...register("title", {
            required: "Title required",
          })}
            type="text"
            className={`w-full border rounded-lg p-2 focus:ring-1 outline-none text-xs bg-[#E0E3C8]`}
            placeholder={book && book.title ? book.title.toString() : "Adventures of Laila the Great"}
            required={!book}
          />
          <p className="text-xs text-red-800 mt-1">{errors.title?.message}</p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Total Pages</label>
          <input
          {...register("totalPages", {
            required: "Total pages required",
            max: {
              value: 7000,
              message: "Are you seriously reading a book that long...?"
            }
          })}
            type="number"
            className={`w-full border rounded-lg p-2 focus:ring-2 outline-none text-xs bg-[#E0E3C8]`}
            placeholder={book ? book.totalPages : "1234"}
            min="1"
            required={!book}
          />
        <p className="text-xs text-red-800 mt-1">{errors.totalPages?.message}</p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Return date</label>
          <input
            type="date"
            className={`w-full border rounded-lg p-2 focus:ring-2 outline-none text-xs bg-[#E0E3C8]`}
            required={!book}
           {...register("returnDate", {
            required: "Return date required",
            validate: (value) => {
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              const picked = new Date(value + "T00:00:00");
              return picked >= today || "Return date can't be in the past";
            },
          })}
          />
        <p className="text-xs text-red-800 mt-1">{errors.returnDate?.message}</p>
        </div>

        <div className="flex flex-row justify-center gap-5">
              <button
          type="submit"
          className="text-white p-3 rounded-2xl md:font-bold bg-[#40041B]"
        >
          {book ? "Update Book" : "Add Book"}
        </button>
        </div>
      </form>
    </div>
    </div>
  );
}