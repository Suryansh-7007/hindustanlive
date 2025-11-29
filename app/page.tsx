
import { Hero } from "./components/hero";
import { NavBar } from "./components/navbar";
import { Trending } from "./components/trending";

export default function Home() {
  return (
    <div className="py-2 md:px-4">
      <Hero />
      <Trending />
    </div>
  );
}
