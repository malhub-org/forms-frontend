import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SubmitButton({
  loading,
  loadingText = "Submitting...",
  children,
}: {
  loading: boolean;
  loadingText?: string;
  children: React.ReactNode;
}) {
  return (
    <Button type="submit" className="w-full gap-2" disabled={loading}>
      {loading ? (
        loadingText
      ) : (
        <>
          {children}
          <ArrowRight className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
        </>
      )}
    </Button>
  );
}
