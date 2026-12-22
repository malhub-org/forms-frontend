import InfoSection from "@/components/info-section";
import ScholarshipApplicationForm from "@/components/scholarship-application-form";

const Page = () => {
  return (
    <main className="grid lg:grid-cols-2">
      <div className="relative hidden lg:block lg:sticky lg:top-0 h-screen">
        <InfoSection />
      </div>
      <div>
        <ScholarshipApplicationForm />
      </div>
    </main>
  );
};

export default Page;
