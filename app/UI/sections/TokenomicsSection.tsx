"use client";
import Image from "next/image";
import { useState } from "react";
import { FaRegCopy } from "react-icons/fa";
import { toast } from "react-toastify";

export const TokenomicsSection = () => {
  const caText = "0000000000000000000000000000000000000000";
  const [isCopied, setIsCopied] = useState(false);
  const truncatedCaText = `${caText.slice(0, 6)} .... ${caText.slice(-4)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(caText).then(() => {
      setIsCopied(true); // Set the copied state to true
      toast.success("Copied to clipboard!", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });

      // Revert to the original text after 2 seconds
      setTimeout(() => {}, 2000);
    });
  };
  return (
    <section
      id="memenomics"
      className="min-h-screen bg-[url(/token_bg.png)] bg-cover bg-no-repeat bg-center relative pt-24 md:pb-0 pb-12 px-4 md:px-0"
    >
      <div className="bg-primary/90 absolute inset-0 z-10 w-full h-full" />
      <div className="flex md:flex-row flex-col items-end justify-between container mx-auto">
        <div>
          <Image
            src="/female_character.png"
            alt="the face character"
            height={700}
            width={700}
            className="z-10 relative md:absolute bottom-0"
          />
        </div>
        <div className="w-full md:w-[50%] relative z-10 md:mt-24">
          <h2 className="text-white text-shadow text-center text-6xl">
            Transparent MEMENOMICS—No Hidden Agendas
          </h2>
          <p className="text-center text-xl my-7">
            We’re tired of early buyers sniping tokens and teams being
            dishonest. If a project wants to grow, the team needs tokens—but
            instead of bundling and hiding them like most meme launches last
            year, we’re putting everything out in the open.
          </p>
          <div className="flex items-center space-x-5">
            <div className="z-10 w-full mx-auto flex flex-row items-center gap-4 bg-white rounded-xl px-4 py-2 border-2 border-[#fea200] transition-all group">
              <div className="flex items-center gap-4 w-full min-w-0">
                <span className="text-slate-400 text-lg font-semibold whitespace-nowrap">
                  CA:
                </span>
                <code className="text-black font-mono text-base sm:text-xl font-semibold truncate">
                  {isCopied ? "Copied!" : truncatedCaText}
                </code>
              </div>
            </div>
            <button
              className="flex-shrink-0 p-2  rounded-lg transition-colors flex items-center gap-2 group bg-white text-black border-2 border-[#fea200]"
              title="Copy contract address"
              onClick={handleCopy}
            >
              <FaRegCopy />
              <span className="font-medium">
                {isCopied ? "Copied" : "Copy"}
              </span>
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mt-4 text-center text-3xl text-white">
            <div className="bg-[#fea200] [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641] border-b-[1px] rounded-xl px-6 py-3">
              <h3 className="mb-4">Total Supply Held</h3>
              <span className="text-5xl font-bold">70%</span>
            </div>
            <div className="bg-[#fea200] [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641] border-b-[1px] rounded-xl px-6 py-3">
              <h3 className="mb-4">Locked for 100 Years</h3>
              <span className="text-5xl font-bold">50%</span>
            </div>
            <div className="bg-[#fea200] [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641] border-b-[1px] rounded-xl px-6 py-3">
              <h3 className="mb-4">Face Growth Tokens</h3>
              <span className="text-5xl font-bold">20%</span>
            </div>
            <div className="bg-[#fea200] [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641] border-b-[1px] rounded-xl px-6 py-3">
              <h3 className="mb-4">Vesting Period</h3>
              <span className="text-5xl font-bold">20 Months</span>
            </div>
          </div>
          <p className="text-center text-xl my-7">
            All these wallets will be public after launch.
          </p>
          <p className="text-center text-xl my-7">
            And the rest of the supply? The community bought on Meteora Alpha
            Vault designed to avoid snipers, ensuring a fair distribution
            between the early community. After that, DLMM liquidity was created
            for the long-term stability of the token.
          </p>
          <p className="text-center text-xl my-7">
            We’re building with full transparency—because memes should be fun,
            not shady. 🚀
          </p>
        </div>
      </div>
    </section>
  );
};
