import InfoSection from "../../components/info-section";
import VirtualApplicationForm from "../../components/virtual-application-form";

const Page = () => {
  return (
    <main className="grid lg:grid-cols-2">
      <div className="relative hidden lg:block lg:sticky lg:top-0 h-screen">
        <InfoSection />
      </div>
      <div>
        <VirtualApplicationForm />
      </div>
    </main>
  );
};

export default Page;
