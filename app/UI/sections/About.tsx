import Image from "next/image";

export const FairLaunch = () => {
  return (
    <section
      id="fair-launch"
      className="min-h-screen flex md:flex-row flex-col items-center justify-center container mx-auto py-24 px-4 md:px-0"
    >
      <div className="w-full md:w-1/2 h-full">
        <Image
          src="/rugpull_skate.png"
          alt="the face character"
          height={800}
          width={800}
          className="mt-12"
        />
      </div>
      <div className="w-full md:w-1/2">
        <h2 className="text-black text-center bg-white [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641] border-b-[1px] mt-12 text-5xl md:text-6xl rounded-full font-bold px-4 py-4">
          Fair Launch, No Rug, Just Vibes
        </h2>
        <div className="text-center flex flex-col space-y-5 text-2xl mt-12">
          <p>
            The Face is more than just a token—it’s a cultural statement. In the
            wild world of crypto, the only way forward is to laugh, meme harder,
            and keep pushing. We’ve been rugged, scammed, and rekt, but we’re
            still here—stronger, wiser, and a whole lot funnier.
          </p>
          <p>
            We’ve seen countless launches on Pump Fun crash to zero within
            hours, thanks to snipers hoarding supply just to dump and run.
            Instead of repeating history, we’re doing things differently. Our
            community has chosen Meteora as the launch platform, leveraging
            Alpha Vaults to prevent early-stage sniping—the number one cause of
            instant dumps in Pump Fun projects. This isn’t just another degen
            gamble; it’s a launch designed to be fair, sustainable, and actually
            fun.
          </p>
        </div>
      </div>
    </section>
  );
};
