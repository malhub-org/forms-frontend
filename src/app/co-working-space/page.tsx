import CoWorkingSpaceForm from "../../components/co-working-space-form";
import InfoSection from "../../components/info-section";

const Page = () => {
  return (
    <main className="grid lg:grid-cols-2">
      <div className="relative hidden lg:block lg:sticky lg:top-0 h-screen">
        <InfoSection />
      </div>
      <div>
        <CoWorkingSpaceForm />
      </div>
    </main>
  );
};

export default Page;
