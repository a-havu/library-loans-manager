import CurrentBooks from "@/components/CurrentBooks"
import AddBook from "@/components/AddBook"

export default function Home() {
  return(
    <div className="flex flex-col items-center bg-[url/(lilac.jpg)] p-3 md:p-10">
      <h1 className="text-2xl md:text-5xl text-black p-4">Library loans manager :)</h1>
      <AddBook />
      <CurrentBooks />
    </div>
  )
}