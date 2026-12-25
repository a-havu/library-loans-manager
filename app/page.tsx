import CurrentBooks from "@/components/CurrentBooks"
import AddBook from "@/components/AddBook"
import Image from "next/image"

export const dynamic = 'force-dynamic';

export default function Home() {
  return(
    <div className="font-montserrat flex flex-col items-center md:p-10">
      <div className="fixed inset-0 -z-10 position-relative">
      <Image 
      src={"/page.jpg"}
      alt={"background"}
      fill={true}
      className="object-cover"
      />
      </div>
      <h1 className="text-2xl md:text-5xl font-bold text-[#40041B] mt-4">Library loans manager :)</h1>
      <AddBook />
      <CurrentBooks />
    </div>
  )
}