import InfoSection from "@/components/info-section";
import KidsPhysicalProgrammeForm from "@/components/kids-physical-programme-form";

export default function KidsPhysicalProgramme() {
  return (
    <main className="grid lg:grid-cols-2">
      <div className="relative hidden lg:block lg:sticky lg:top-0 h-screen">
        <InfoSection />
      </div>
      <div>
        <KidsPhysicalProgrammeForm />
      </div>
    </main>
  );
}
