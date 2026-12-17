import Image from "next/image";
import Hero from "../components/Hero";
import cabinetsOne from "../../public/cabinets_1.jpg";
import backgroundHouse from "../../public/background_house.jpg";
import backDeck from "../../public/back_deck.jpg";

export default function Home() {
  return (
    <>
      <Hero />
      <main className="flex-1 text-center text-lg">
        <section className="grid grid-cols-1 md:grid-cols-2 items-center">
          <p className="flex flex-col py-4">From the back deck...</p>
          <Image
            src={backDeck}
            sizes="(min-width: 1024px) 40vw, (min-width: 768px) 35vw, 100vw"
            alt="A well-constructed back patio"
            className="w-full h-auto aspect-video object-center object-cover"
          />
          <p className="col-span-full bg-foreground text-background py-4">
            Decks, stairs and railings built for long summer evenings and harsh
            winters alike. <br /> We use quality materials, build to code and
            pay attention to every board.
          </p>
          <p className="order-1 md:order-2 py-4">To the kitchen sink...</p>
          <Image
            src={cabinetsOne}
            sizes="(min-width: 1024px) 40vw, (min-width: 768px) 35vw, 100vw"
            alt="A photo of some well-done kitchen cabinets"
            className="w-full h-auto order-2 md:order-1 aspect-video object-center object-cover"
          />
          <p className="col-span-full bg-foreground text-background py-4 order-3">
            Custom cabinets, flooring and finish carpentry that bring new life
            to your home.
          </p>
        </section>
        <div className="relative">
          <Image
            src={backgroundHouse}
            aria-hidden
            alt=""
            sizes="(min-width: 1024px) 80vw, (min-width: 768px) 70vw, 100vw"
            className="aspect-video w-full object-cover object-top"
          />
          <p className="p-8 text-3xl h-full w-full flex items-center justify-center absolute inset-0 place-self-center bg-[linear-gradient(rgba(255,255,255,0.5),rgba(255,255,255,0.5))] dark:bg-[linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.5))]">
            Whatever the project, big or small, one call covers it all.
          </p>
        </div>
      </main>
    </>
  );
}
