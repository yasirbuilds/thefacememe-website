"use client";
import Image from "next/image";
import React from "react";
import Marquee from "react-fast-marquee";

const memeCoins = Array(20).fill(["$FACE", "$FACE", "$FACE"]).flat();

export const MarqueeSection = () => {
  return (
    <section>
      <Marquee
        className="bg-white w-full py-6 text-2xl font-bold  relative z-20
  [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641,0_-5px_0_0_#000000,0_-9px_0_0_#33343641] 
  border-y-[1px]"
      >
        <div className="flex items-center space-x-12 text-black mx-8">
          {memeCoins.map((coin, index) => (
            <div key={index} className="flex items-center space-x-10">
              <Image src={"/logo_1.png"} alt="face" height={40} width={40} />{" "}
              <h3>{coin}</h3>
            </div>
          ))}
        </div>
      </Marquee>
    </section>
  );
};
