import { WarStories } from "@/data/warStories";

export const WarStoriesSection = () => {
  return (
    <section
      id="war-stories"
      className="min-h-screen flex flex-col items-center justify-center container mx-auto py-24 px-4 md:px-0 gap-12 bg-[url(/Tokenomics.png)] bg-cover bg-no-repeat bg-bottom relative"
    >
      <div className="bg-primary/90 absolute inset-0 z-10 w-full h-full" />
      <div className="w-full md:w-1/2 z-20">
        <h2 className="text-black text-center bg-white [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641] border-b-[1px] mt-12 text-5xl md:text-7xl rounded-full font-bold px-4 py-4">
          The War Stories
        </h2>
        <p className="text-2xl text-center mt-12">
          We’re not just any degen community. We’re the ones who have seen
          things. Horrible things.
        </p>
      </div>
      <div className="w-full md:w-11/12 z-20">
        <div className="grid md:grid-cols-3 grid-cols-1 gap-x-5 gap-y-7">
          {WarStories.map((item, index) => (
            <div
              key={index}
              className="text-black text-center bg-white [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641] border-b-[1px] text-xl md:text-2xl rounded-xl font-bold py-4 flex items-center px-4 min-h-[200px]"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
