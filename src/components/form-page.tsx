import InfoSection from "@/components/info-section";

export default function FormPage({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid lg:grid-cols-2">
      <div className="lg:sticky lg:top-0 lg:h-screen">
        <InfoSection />
      </div>
      <div>{children}</div>
    </main>
  );
}
