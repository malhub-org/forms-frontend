import FormNotice from "@/components/form-notice";
import React from "react";

const KidsImportantRead = ({ type }: { type: "virtual" | "physical" }) => {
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
        12 weekends tuition is {type === "physical" ? "₦70,000" : "₦60,000"} for
        one child. If you have more than one child, you enjoy sibling discount -
        each child pays {type === "physical" ? "₦69,000" : "₦59,000"}.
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
