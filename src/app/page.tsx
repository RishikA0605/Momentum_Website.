import Hero from "@/components/Hero";
import About from "@/components/About";
import Service from "@/components/Service";
import Products from "@/components/Products";
import InTouch from "@/components/InTouch";
import Client from "@/components/Client";
import Solution from "@/components/Solution";


export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans dark:bg-black w-full">
      <Hero />
      <About />
      <Service />
      <Products />
      <InTouch />
      <Solution />
      <Client />
    </div>
  );
}
