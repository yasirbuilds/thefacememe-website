import Image from "next/image";
import Link from "next/link";

export const Logo = () => {
  return (
    <Link href={"#"}>
      <Image src="/logo_1.png" alt="logo" height={100} width={100} className="h-[50px] w-[50px] md:h-[90px] md:w-[90px]" />
    </Link>
  );
};
