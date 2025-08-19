import { Gamepad2Icon } from "lucide-react";
export default function Logo() {
  return (
    <div className="flex pl-30 lg:pl-14 lg:p-0 gap-5">
      <div className="flex flex-col relative left-2 top-1">
        <Gamepad2Icon color="violet" size={50} />
      </div>
      <div className="flex flex-col text-base lg:text-xl font-semibold">
        <p className="  text-violet-400">ACT</p>
        <p className="text-gray-600 ">TOURNAMENTS</p>
      </div>
    </div>
  );
}
