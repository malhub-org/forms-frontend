import ApplicationForm from "@/components/application-form";
import InfoSection from "@/components/info-section";

const Page = () => {
  return (
    <main className="grid lg:grid-cols-2">
      <div className="relative lg:sticky lg:top-0 h-screen">
        <InfoSection />
      </div>
      <div>
        <ApplicationForm />
      </div>
    </main>
  );
};

export default Page;
