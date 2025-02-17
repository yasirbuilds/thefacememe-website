import { socialLinks } from "@/data/socialLinks";
import Image from "next/image";
import Link from "next/link";
import { FaTelegram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const HeroSection = () => {
  return (
    <section className="w-full h-full container mx-auto min-h-screen relative px-4 md:px-0 flex md:block flex-col justify-end">
      <div className="flex md:flex-row flex-col items-end justify-end md:justify-between pt-32 w-full">
        <div className="w-full md:w-[50%]">
          {" "}
          <h1 className="font-bold text-shadow text-[7rem] md:text-[10rem]">
            <span className="text-3xl md:text-7xl">THE</span>
            <span className="mx-4 md:mx-12">Face</span>
            <span className="text-3xl md:text-7xl">Token</span>{" "}
          </h1>
          <p className="text-shadow text-3xl md:text-5xl -rotate-3 mb-12">
            The face you make when you get rugged
          </p>
          <Link
            href={"https://t.me/theface_wtf"}
            target="_blank"
            className="text-black bg-white [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641] border-b-[1px] text-3xl rounded-full font-bold px-4 py-4 relative"
          >
            Buy $FACE
          </Link>
        </div>
      </div>

      <Image
        src="/socials_bg.png"
        alt="socials"
        height={600}
        width={600}
        className="w-[500px] h-[200px] absolute bottom-0 hidden md:block"
      />
      <div className="hidden md:block">
        <Link
          href={socialLinks[0]?.href}
          className="absolute bottom-[8rem] left-40"
        >
          <FaTelegram className="text-black size-12" />
        </Link>
        <Link
          href={socialLinks[1]?.href}
          className="absolute bottom-[8rem] left-72"
        >
          <FaXTwitter className="text-black size-12" />
        </Link>
      </div>
      <Image
        src="/gif_face.gif"
        alt="character"
        height={600}
        width={600}
        className="h-full w-full  md:w-[50%] md:absolute bottom-0 right-0"
      />
    </section>
  );
};
