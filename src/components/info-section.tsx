"use client";

import Image from "next/image";
import illustration from "@/public/illustration.png";
import space from "@/public/space.png";

import logo from "@/public/white-logo.png";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function InfoSection() {
  const coWorking = usePathname() === "/co-working-space";

  return (
    <div className="flex h-full flex-col bg-primary p-6 text-white lg:p-10">
      <Link
        href="https://malhub.org/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-fit"
      >
        <Image
          src={logo}
          className="h-auto w-[130px] lg:w-[150px]"
          alt="MALhub"
          priority
        />
      </Link>

      <div className="hidden min-h-0 flex-1 flex-col justify-between gap-8 pt-8 lg:flex">
        <div className="relative min-h-0 flex-1">
          <Image
            src={coWorking ? space : illustration}
            alt=""
            fill
            sizes="50vw"
            className="object-contain"
            priority
          />
        </div>

        <p className="max-w-[600px] font-headline text-[51px] leading-none tracking-[-0.02em]">
          {coWorking
            ? "Unlock your productivity potential at our co-work space."
            : "Master in-demand tech skills effortlessly."}
        </p>

        <p className="text-sm">
          {new Date().getFullYear()} &copy; MALhub. All rights reserved.
        </p>
      </div>
    </div>
  );
}
