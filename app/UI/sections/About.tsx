import Image from "next/image";

export const AboutSection = () => {
  return (
    <section id="about" className="min-h-screen flex md:flex-row flex-col items-start justify-center container mx-auto py-24 px-4 md:px-0">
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
        <h2 className="text-black text-center bg-white [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641] border-b-[1px] mt-12 text-5xl md:text-7xl rounded-full font-bold px-4 py-4">
          About The Face Token
        </h2>
        <div className="text-center flex flex-col space-y-5 text-2xl mt-12">
          <p>
            Welcome to The Face Token—the face you make when the charts
            nosedive, the dev ghosts, and your bags hit negative vibes. While
            everyone else in crypto is out here flexing their “next big thing,”
            we’re busy immortalizing that split-second horror of realizing you
            just got rugged. But instead of crying into our empty wallets, we
            made it a token. Because if you can’t beat the grift, you might as
            well meme it.
          </p>
          <p>
            From the ashes of bad trades and worse decisions, The Face rose like
            a phoenix—if that phoenix was broke, confused, and holding the
            world’s heaviest bags. Now, you can’t scroll through CT (Crypto
            Twitter for you normies) without seeing that face. It’s on your
            feed. It’s on your mind. It’s in your portfolio.
          </p>
          <p>
            And guess what? This isn’t just a meme—it’s the meme. The ultimate
            expression of crypto’s glorious, chaotic soul. You didn’t lose
            everything, you just bought into The Face experience. You’re
            welcome.
          </p>
        </div>
      </div>
    </section>
  );
};
