import React from "react";

const KidsImportantRead = ({ type }: { type: "virtual" | "physical" }) => {
  return (
    <div className="bg-yellow-50 p-4 rounded-lg mt-4">
      <h2 className="font-semibold mb-2">
        Please Read Before Filling the Form
      </h2>
      <p className="mb-2">
        To join the {type === "physical" ? "physical" : "virtual"} class you
        will need the following:
      </p>
      <ul className="list-disc pl-5 mb-4">
        <li>Laptop or desktop with webcam and headphones</li>
        {type === "virtual" && (
          <>
            <li>Google Meet app</li>
            <li>Fast Internet Connection (5G recommended)</li>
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
          <span className="underline">sales@malhub.org</span>
        </p>
      )}
    </div>
  );
};

export default KidsImportantRead;
