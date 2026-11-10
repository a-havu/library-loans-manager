"use client";
import { useForm } from "react-hook-form"
import { useRouter } from "next/navigation";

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
        {...register("currentPage")}
            type="number"
            className={`w-full border rounded-lg p-2 focus:ring-2 outline-none text-xs bg-[#E0E3C8]`}
            placeholder={book.currentPage ? book.currentPage : null}
            required
          />
            <p className="text-sm text-red-600 mt-1">{errors.currentPage?.message}</p>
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
            placeholder={book && book.title ? book.title.toString() : "Enter book title"}
            required={!book}
          />
          <p className="text-sm text-red-600 mt-1">{errors.title?.message}</p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Total Pages</label>
          <input
          {...register("totalPages", {
            required: "Total pages required",
          })}
            type="number"
            className={`w-full border rounded-lg p-2 focus:ring-2 outline-none text-xs bg-[#E0E3C8]`}
            placeholder={book ? book.totalPages : "Number of pages"}
            min="1"
            required={!book}
          />
        <p className="text-sm text-red-600 mt-1">{errors.totalPages?.message}</p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Return date</label>
          <input
           {...register("returnDate", {
            required: "Return date required"
          })}
            type="date"
            className={`w-full border rounded-lg p-2 focus:ring-2 outline-none text-xs bg-[#E0E3C8]`}
            required={!book}
          />
        <p className="text-sm text-red-600 mt-1">{errors.returnDate?.message}</p>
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