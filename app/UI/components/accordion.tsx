import { cn } from "@/app/libs/css";
import { AnimatePresence, motion } from "framer-motion";

interface AccordionProps {
  index: number;
  expanded: number | false;
  setExpanded: (index: number | false) => void;
  question: string;
  answer: string;
}

export default function Accordion({
  index,
  expanded,
  setExpanded,
  question,
  answer,
}: AccordionProps) {
  const isOpen = index === expanded;
  return (
    <motion.section
      initial={false}
      onClick={() => setExpanded(isOpen ? false : index)}
      className={cn(
        "flex cursor-pointer text-black flex-col mt-5 p-4 rounded-3xl bg-white [box-shadow:0_5px_0_0_#000000,0_9px_0_0_#33343641] border-b-[1px] text-3xl md:text-7xl  font-bold w-full md:w-[550px]"
      )}
    >
      <motion.h2
        className={cn(
          "transition-all duration-300 bg-right bg-no-repeat md:pr-12 font-semibold leading-[1.15] text-faq-dark-purple sm:text-lg flex items-center justify-between"
        )}
      >
        {question}
        <span className="text-4xl font-light opacity-80 ">
          {isOpen ? "-" : "+"}
        </span>
      </motion.h2>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="content"
            initial="collapse"
            animate="open"
            exit="collapse"
            variants={{
              open: { opacity: 1, height: "auto" },
              collapse: { opacity: 0, height: 0 },
            }}
            transition={{
              duration: 0.3,
              ease: [0.04, 0.62, 0.23, 0.98],
            }}
            className="overflow-hidden"
          >
            <motion.div className="pb-2 pt-4 text-[0.915rem] leading-[1.425] opacity- sm:text-base sm:leading-normal">
              {answer}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
