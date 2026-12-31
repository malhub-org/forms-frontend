import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";

export default function OfferLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-svh px-5 py-8 sm:py-12">
      <div className="mx-auto flex max-w-[560px] flex-col gap-8">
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
        {children}
      </div>
    </main>
  );
}
