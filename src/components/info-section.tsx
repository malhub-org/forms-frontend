import Image from "next/image";
import illustration from "@/public/illustration.png";
import logo from "@/public/white-logo.png";

export default function InfoSection() {
  return (
    <div className="bg-primary text-white h-full">
      <div className="p-4 lg:p-8">
        <Image src={logo} className="w-[150px]" alt="logo" />

        <div className="mt-10">
          <div className="flex flex-col justify-center items-center gap-8">
            <Image
              src={illustration}
              alt="Tech course illustration"
              className="w-[500px]"
              priority
            />

            <h3 className="text-4xl font-bold mb-4 text-center lg:w-[500px]">
              Master in-demand tech skills effortlessly.
            </h3>

            <p className="pb-4">
              {new Date().getFullYear()} &copy; MALhub. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
