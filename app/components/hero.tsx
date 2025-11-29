import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const headlinesList = [
    "Headlines",
    "Breaking",
    "Nation",
    "World",
    "Business",
    "Economy",
    "Politics",
    "Crime",
    "Sports",
    "Tech",
    "Weather",
    "Health",
    "Lifestyle",
    "Travel",
    "Entertainment",
    "Education",
    "Opinion",
    "Trending",
    "Elections",
    "Finance",
    "Auto"
]

export const Hero = () =>{
    return(
        <div className="py-4 px-4  flex items-center justify-center border-b-2">
            <Carousel className="max-w-[90%] ">
                <CarouselContent className="">
                        {headlinesList.map((l,k)=>(
                        <CarouselItem key={k} className="basis-1/4 md:basis-1/12 mx-6">
                            <div className="p-1 overflow-hidden bg-red-300 text-red-600 rounded-xl text-center">
                                {l}
                            </div>
                        </CarouselItem>
                    ))}
                    
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    );
}