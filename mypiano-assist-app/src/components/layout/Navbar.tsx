import ThemeToggle from "@/components/theme-toggle";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="font-bold text-xl">MyPiano Assist</h1>
        <ThemeToggle />
      </div>
    </nav>
  );
}