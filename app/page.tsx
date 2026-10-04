import CurrentBooks from "@/components/CurrentBooks"
import AddBook from "@/components/AddBook"

export default function Home() {
  return(
    <div className="bg-[#C689D9] p-10">
      <h1 className="text-5xl text-black p-4">Library loans manager :)</h1>
      <CurrentBooks />
      <AddBook />
    </div>
  )
}