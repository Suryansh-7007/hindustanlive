import Image from "next/image"
import data from "../../data.json"
import Link from "next/link"

export const Trending = () =>{
    return(
        <div className="flex justify-center flex-col md:flex-row p-4">
            <div className="w-full p-2">
                <div className="border-l-4 w-full p-4 mb-2 border-red-500" >
                    <h1 className="text-3xl font-semibold">Trending</h1>
                </div>
                <div className=" relative w-full md:w-[500px] h-[400px] md:[600px] bg-amber-100">
                <Image 
                src={"/trending.jpg"}
                alt="src"
                fill
                />
               </div>
        </div>
        <div className="w-full">
                {data && 
               (data.map((i,k)=>(
                <div key={k}>
                    <Link href={`/news/${i?.id}`}>
                    <div key={k} className="bg-slate-100 m-2 p-2 w-full flex space-x-2">       
                    <div className="relative rounded-lg overflow-hidden w-[300px] h-[200px] bg-white">
                        <Image 
                        src={`${i.image}?auto=format&fit=crop&w=400&q=80`}
                        alt={i?.published_at}
                        fill
                       />
                    </div>
                    <div className="w-2/3 flex items-center text-lg md:text-2xl">
                        {i.summary}
                    </div>
                </div>
                </Link>
                </div>
                
               ))) }
               </div>
        <div>

        </div>
            
        </div>
    )
}