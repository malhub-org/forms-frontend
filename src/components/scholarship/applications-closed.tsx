import { CalendarX2 } from "lucide-react";
import { formatDate } from "@/lib/scholarship";
import { Message, SupportEmail } from "./message";

export default function ApplicationsClosed({ deadline }: { deadline: string }) {
  return (
    <div className="mx-auto max-w-[720px] p-6 lg:p-12">
      <Message title="Applications have closed" icon={CalendarX2}>
        <p>
          The deadline to apply for the MALhub 2027 Tech Scholarship was{" "}
          {formatDate(deadline)}.
        </p>
        <p>
          If you have already applied, we will contact you by email. If you need
          help, email <SupportEmail />.
        </p>
      </Message>
    </div>
  );
}
