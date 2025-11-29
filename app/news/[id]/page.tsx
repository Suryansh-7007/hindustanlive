"use client"
import Image from "next/image"
import data from "../../../data.json"
import { useParams } from "next/navigation"

export default function Page(){

    const {id} = useParams()
    const news = data.find(item=>String(item.id) === String(id))
    console.log(news?.image)
    return <div className="w-full h-full p-4 md:p-10 flex flex-col items-center">
        <div className="w-full">
            <h2 className="text-3xl md:text-5xl font-sans font-bold">{news?.title}</h2>
        </div>
        <div className="relative w-full md:w-1/2 h-[500px] m-4">
            <Image 
            src={`${news?.image}?auto=format&fit=crop&w=400&q=80`}
            alt={news?.title || "image"}
            fill
            />
        </div>
        <div className="w-full">
            <p className="text-red-600 text-2xl">{news?.category}</p>
            <p>Published at: {news?.published_at}</p>
            <p className="mt-6 font-semibold text-2xl md:text-3xl">{news?.summary}</p>
        </div>
    </div>
}