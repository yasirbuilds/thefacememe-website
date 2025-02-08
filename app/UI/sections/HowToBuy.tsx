"use client";
import Image from "next/image";
import Accordion from "../components/accordion";
import { HowToBuyData } from "@/data/howToBuy";
import { useState } from "react";

export const HowToBuy = () => {
  const [expanded, setExpanded] = useState<number | false>(0);
  return (
    <section id="how-to-buy" className="min-h-screen bg-[url(/Tokenomics.png)] bg-cover bg-no-repeat bg-bottom relative pb-24 px-4 md:px-0">
      <div className="bg-primary/90 absolute inset-0 z-10 w-full h-full" />
      <div className="container mx-auto relative z-20 flex flex-col items-center justify-center">
        <Image
          src={"/character_1.png"}
          alt="character"
          height={550}
          width={550}
          className="w-[350px] h-[350px] md:w-[490px] md:h-[490px]"
        />
        <h2 className="text-black text-center bg-white [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641] border-b-[1px] text-4xl md:text-7xl rounded-full font-bold min-w-[350px] px-3 md:min-w-[550px] py-4">
          How to Buy
        </h2>
        {HowToBuyData?.map((item, index) => (
          <Accordion
            key={item.id}
            index={index}
            expanded={expanded}
            setExpanded={setExpanded}
            question={item.question}
            answer={item.answer}
          />
        ))}
      </div>
    </section>
  );
};
