import InfoSection from "@/components/info-section";
import KidsVirtualProgrammeForm from "@/components/kids-virtual-programme-form";

export default function KidsVirtualProgramme() {
  return (
    <main className="grid lg:grid-cols-2">
      <div className="relative hidden lg:block lg:sticky lg:top-0 h-screen">
        <InfoSection />
      </div>
      <div>
        <KidsVirtualProgrammeForm />
      </div>
    </main>
  );
}
