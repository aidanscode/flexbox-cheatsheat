import ContainerSection from "@/components/container-section";
import ItemsSection from "@/components/items-section";

export default function Home() {
  return (
    <main className="container max-w-[95%] mx-auto flex flex-col gap-6">
      <ContainerSection />
      <ItemsSection />
    </main>
  );
}
