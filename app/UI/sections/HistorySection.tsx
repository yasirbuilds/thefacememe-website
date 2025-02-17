import Image from "next/image";

export const HistorySection = () => {
  return (
    <section
      id="history"
      className="min-h-screen flex md:flex-row flex-col-reverse items-center justify-center container mx-auto py-24 px-4 md:px-0"
    >
      <div className="w-full md:w-1/2 h-full">
        <Image
          src="/tokennomiks.png"
          alt="the face character"
          height={650}
          width={650}
          className="mt-12 rounded-full border-4 border-white"
        />
      </div>
      <div className="w-full md:w-1/2">
        <h2 className="text-black text-center bg-white [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641] border-b-[1px] mt-12 text-5xl md:text-7xl rounded-full font-bold px-4 py-4">
          Our History
        </h2>
        <div className="text-center flex flex-col space-y-5 text-2xl mt-12">
          <p>
            The Face was born out of sheer frustration, relentless optimism, and
            the unbreakable spirit of degens who have been rugged one too many
            times. We are not just a meme token—we are a movement, a symbol of
            every time you stared at your screen in disbelief as your latest
            &quot;moonshot&quot; vanished into thin air.
          </p>
          <p>
            Launched by a tight-knit community of degens, The Face captures that
            unmistakable expression of helplessness and regret—an ode to all
            those who have been left holding the bag. Instead of fading into
            oblivion, we decided to embrace the chaos and turn our collective
            pain into something legendary.
          </p>
        </div>
      </div>
    </section>
  );
};
