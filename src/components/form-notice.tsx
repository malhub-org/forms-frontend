import { Info } from "lucide-react";

export default function FormNotice({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mt-6 rounded-[18px] bg-soft p-5">
      <h2 className="mb-2 flex items-center gap-2 font-semibold">
        <Info className="h-5 w-5 shrink-0" aria-hidden="true" />
        Please read before filling the form
      </h2>
      {children}
    </div>
  );
}
