import Swal from "sweetalert2";

export const popup = Swal.mixin({
  buttonsStyling: false,
  focusConfirm: false,
  customClass: {
    popup: "!rounded-[26px] !bg-card !font-sans !text-foreground",
    title: "!font-title !text-2xl !font-semibold !tracking-[-0.02em]",
    htmlContainer: "!text-base !text-muted-foreground",
    confirmButton:
      "h-12 rounded-full bg-action px-8 text-base font-semibold text-primary transition-colors hover:bg-action-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
  },
});
