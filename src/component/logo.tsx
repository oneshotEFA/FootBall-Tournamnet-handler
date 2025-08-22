import Image from "next/image";

export default function Logo() {
  return (
    <div className="flex backdrop-blur rounded-[8px] items-center gap-4 lg:gap-5 pr-5 ml-7 lg:pl-14">
      <div className="relative w-20 h-20 lg:w-22 lg:h-22 flex-shrink-0">
        <Image
          src="/image/logo.png"
          alt="Logo"
          fill
          className="object-contain"
          priority
        />
      </div>

      <div className="flex flex-col text-base lg:text-2xl font-bold">
        <p className="text-violet-600">ACT</p>
        <p className="text-gray-300">TOURNAMENTS</p>
      </div>
    </div>
  );
}
