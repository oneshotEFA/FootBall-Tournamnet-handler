import Image from "next/image";

export default function Logo() {
  return (
    <div className="flex items-center gap-3 px-3 ml-32 md:ml-25 lg:ml-10 rounded-md backdrop-blur">
      {/* Logo image */}
      <Image
        src="/image/logo.png"
        alt="Logo"
        width={64} // base size (desktop)
        height={64}
        className="h-auto w-auto max-w-[5.5rem] max-h-[5.5rem] min-w-[3rem] min-h-[3rem] object-contain"
        priority
      />

      {/* Logo text */}
      <div className="flex flex-col font-bold text-[clamp(1rem,2vw,1.5rem)] leading-tight">
        <p className="text-violet-600 ">ACT</p>
        <p className="text-gray-300">TOURNAMENTS</p>
      </div>
    </div>
  );
}
