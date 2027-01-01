import FormNotice from "@/components/form-notice";

export default function FeeNotice({ fee }: { fee: string }) {
  return (
    <FormNotice>
      <p className="mb-2">
        This is a 100% tuition-funded scholarship. Selected applicants will be
        required to pay {fee} to confirm their scholarship placement. The
        commitment fee is payable only after a scholarship offer has been made.
      </p>
      <p className="mb-2">
        You do not need to pay anything to submit this application. Submitting
        an application does not guarantee selection.
      </p>
    </FormNotice>
  );
}
