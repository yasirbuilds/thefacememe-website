import Link from "next/link";
export const Logo = () => {
  return (
    <Link
      href={"#"}
      className="text-2xl md:text-5xl font-bold text-black md:text-white md:[text-shadow:_4px_0px_#000000,_4px_4px_0px_#000000]"
    >
      The Face
    </Link>
  );
};
