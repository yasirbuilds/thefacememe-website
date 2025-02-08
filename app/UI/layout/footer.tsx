import { socialLinks } from "@/data/socialLinks";
import Image from "next/image";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="pt-32 pb-12 text-black min-h-[500px] flex flex-col items-center justify-center container mx-auto w-full md:max-w-[70%] px-4 md:px-0">
      <div className="w-full relative flex md:flex-row flex-col items-center justify-between p-6 rounded-3xl bg-white [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641] border-black border-[2px]">
        <div className="md:w-[25%]">
          <Image
            src="/mail_box.png"
            alt="mail box"
            height={500}
            width={500}
            className="h-[150px] w-[150px] md:w-[300px] md:h-[300px] md:absolute bottom-0"
          />
        </div>
        <div className="w-full md:w-[70%]">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-center md:text-left">
            Join Us Today
          </h2>

          <p className="text-lg text-center md:text-left">
            Cryporcurrency investment carry a hight risk of volatility.Be aware
            of the tax implementation.
          </p>

          <div className="flex items-end justify-between mt-8">
            <div className="flex items-center space-x-7 md:space-x-12">
              {socialLinks.map(({ id, href, icon: Icon }) => (
                <Link key={id} href={href} className="text-black text-3xl md:text-4xl">
                  {Icon}
                </Link>
              ))}
            </div>
            <p className="text-black">© 2025 All Rights Reserved.</p>
          </div>
        </div>
      </div>
      <div className="mt-12 flex flex-col space-y-6">
        <p className="text-lg">
          <span className="font-bold">Disclaimer:</span> The Face Token ($FACE)
          is a meme coin created purely for entertainment purposes and holds no
          intrinsic value. Investing in cryptocurrencies, especially meme coins,
          is highly volatile and carries significant risk. There are no
          guarantees of profit, and you should be prepared for the possibility
          of losing your entire investment.
        </p>
        <p className="text-lg">
          This is not financial advice. Always do your own research (DYOR)
          before making any investment decisions. Consult with a financial
          advisor if needed, and never invest more than you can afford to lose.
          By purchasing $FACE, you acknowledge and accept the risks involved in
          participating in the cryptocurrency market.
        </p>
      </div>
    </footer>
  );
};
