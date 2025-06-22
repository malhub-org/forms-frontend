"use client";

import Image from "next/image";
import illustration from "@/public/illustration.png";
import space from "@/public/space.png";

import logo from "@/public/white-logo.png";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function InfoSection() {
  const pathname = usePathname();
  console.log(pathname);
  return (
    <div className="bg-primary text-white h-full">
      <div className="p-4 lg:p-8">
        <Link
          href="https://malhub.org/"
          className="cursor-pointer"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image src={logo} className="w-[150px]" alt="logo" />
        </Link>

        <div className="mt-10">
          <div className="flex flex-col justify-center items-center gap-8">
            <Image
              src={pathname === "/co-working-space" ? space : illustration}
              alt="Tech course illustration"
              className={
                pathname === "/co-working-space" ? "w-[800px]" : "w-[500px]"
              }
              priority
            />

            <h3 className="text-4xl font-bold mb-4 text-center lg:w-[600px]">
              {pathname === "/co-working-space"
                ? "Unlock Your Productivity Potential at our Co-Work Space!"
                : "Master in-demand tech skills effortlessly."}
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
