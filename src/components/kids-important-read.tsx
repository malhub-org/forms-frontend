import FormNotice from "@/components/form-notice";
import { Programme } from "@/lib/programmes";

const naira = (amount: number | null) =>
  amount === null ? "…" : `₦${(amount / 100).toLocaleString("en-NG")}`;

const KidsImportantRead = ({
  type,
  programme,
}: {
  type: "virtual" | "physical";
  programme: Programme | null;
}) => {
  return (
    <FormNotice>
      <p className="mb-2">
        To join the {type === "physical" ? "physical" : "virtual"} class you
        will need the following:
      </p>
      <ul className="list-disc pl-5 mb-4">
        <li>Laptop or desktop with webcam and headphones</li>
        {type === "virtual" && (
          <>
            <li>Google Meet app</li>
            <li>Fast internet connection (5G recommended)</li>
            <li>Distraction-free area for your kids</li>
          </>
        )}
      </ul>
      <p className="mb-2">
        12 weekends tuition is {naira(programme?.priceMinor ?? null)} for one child.
        If you have more than one child, you enjoy sibling discount - each child
        pays {naira(programme?.siblingPriceMinor ?? null)}.
      </p>

      {type === "physical" && (
        <p className="mb-2">
          Please make payment to MALhub Technologies Ltd, 0043904582, STANBIC
          IBTC BANK and send evidence of payment to{" "}
          <a
            href="mailto:sales@malhub.org"
            className="font-medium text-link underline underline-offset-4"
          >
            sales@malhub.org
          </a>
        </p>
      )}
    </FormNotice>
  );
};

export default KidsImportantRead;
