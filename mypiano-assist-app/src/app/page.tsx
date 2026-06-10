import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PracticeGenerator from "@/components/editor/PracticeGenerator";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      
      <Navbar />

      <section className="flex-1 max-w-7xl mx-auto w-full px-6 py-12">
        <div className="grid lg:grid-cols-[1fr_350px] gap-6">

          {/* MAIN FEATURE */}
          <PracticeGenerator />

          {/* SIDEBAR (now purely decorative or future use) */}
          <aside className="glass rounded-3xl p-6">
            <h3 className="font-semibold mb-4">
              Tips for Practice
            </h3>

            <div className="space-y-3 text-sm opacity-70">
              <p>• Focus on voice leading, not speed</p>
              <p>• Practice ii–V–I in all 12 keys</p>
              <p>• Keep left hand minimal and clean</p>
            </div>
          </aside>

        </div>
      </section>

      <Footer />

    </main>
  );
}