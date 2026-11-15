import CurrentBooks from "@/components/CurrentBooks"
import AddBook from "@/components/AddBook"
import Image from "next/image"

export default function Home() {
  return(
    <div className="flex flex-col items-center p-3 md:p-10">
      <div className="fixed inset-0 -z-10 position-relative">
      <Image 
      src={"/page.jpg"}
      alt={"background"}
      fill={true}
      className="object-cover"
      />
      </div>
      <h1 className="text-2xl md:text-5xl font-bold text-[#40041B] p-2">Library loans manager :)</h1>
      <AddBook />
      <CurrentBooks />
    </div>
  )
}