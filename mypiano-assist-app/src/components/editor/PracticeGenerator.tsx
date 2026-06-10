"use client";

import { useEffect, useState } from "react";
import SheetMusic from "@/components/music/SheetMusic";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

type PracticePack = {
  id: string;
  title: string;
  notes: string;
  abcNotation: string;
  createdAt: number;
};

export default function PracticeGenerator() {
  // ======================
  // STATE
  // ======================
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PracticePack | null>(null);
  const [history, setHistory] = useState<PracticePack[]>([]);
  const [printMode, setPrintMode] = useState(false);

  // ======================
  // LOAD HISTORY
  // ======================
  useEffect(() => {
    const saved = localStorage.getItem("practice_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to parse history:", err);
      }
    }
  }, []);

  // ======================
  // SAVE HISTORY
  // ======================
  function saveToHistory(pack: PracticePack) {
    setHistory((prev) => {
      const updated = [pack, ...prev];
      localStorage.setItem("practice_history", JSON.stringify(updated));
      return updated;
    });
  }

  // ======================
  // LOAD FROM HISTORY
  // ======================
  function loadFromHistory(pack: PracticePack) {
    setResult(pack);
    setInput(pack.title);
  }

  // ======================
  // AI GENERATION (JAZZ INTELLIGENCE LAYER - B UPGRADE)
  // ======================
  async function generatePracticePack() {
    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          input: `
You are an expert jazz harmony engine and piano educator.

TASK:
Generate a structured jazz piano practice exercise.

USER INPUT:
"${input}"

MUSICAL RULES:
- Use functional harmony (ii–V–I, turnarounds, substitutions)
- Prioritize guide-tone motion (3rds and 7ths)
- Use rootless voicings (A & B shell voicings)
- Ensure smooth voice leading between chords
- Keep within piano range (C2–C6)
- Add chromatic approach tones when musically appropriate

OUTPUT:
Return ONLY valid JSON:
{
  "title": "...",
  "notes": "...",
  "abcNotation": "..."
}
          `,
        }),
      });

      const data = await res.json();

      setResult(data);

      const pack: PracticePack = {
        id: crypto.randomUUID(),
        title: data.title,
        notes: data.notes,
        abcNotation: data.abcNotation,
        createdAt: Date.now(),
      };

      saveToHistory(pack);
    } catch (err) {
      console.error("Generation failed:", err);
    }

    setLoading(false);
  }

  // ======================
  // PRINT
  // ======================
  function handlePrint() {
    window.print();
  }

  // ======================
  // PDF EXPORT (C UPGRADE)
  // ======================
  async function exportPDF() {
    const element = document.getElementById("sheet-area");

    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${result?.title || "practice-sheet"}.pdf`);
  }

  // ======================
  // UI
  // ======================
  return (
    <div
      className={`
        glass rounded-3xl p-8 flex flex-col gap-6
        print:bg-white print:text-black
      `}
    >
      {/* HEADER */}
      <div className="print:hidden">
        <h2 className="text-3xl font-bold mb-2">
          Precept upon Precept
        </h2>
        <p className="opacity-70">
          "Jazz is not a what, it's a how." - Brandfor Marsails
        </p>
      </div>

      {/* INPUT */}
      <div className="print:hidden">
        <textarea
          className="w-full h-40 rounded-2xl bg-transparent border border-white/10 p-4"
          placeholder="It's practice time! Enter a concept, technique, or song you'd like to work on. The more specific, the better!"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </div>

      {/* ACTIONS */}
      <div className="flex flex-wrap gap-3 print:hidden">
        <button
          onClick={generatePracticePack}
          disabled={loading}
          className="px-6 py-3 rounded-xl bg-black text-white dark:bg-white dark:text-black font-semibold disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Generating..." : "Generate"}
        </button>

        <button
          onClick={handlePrint}
          className="px-6 py-3 rounded-xl border border-white/20 hover:bg-black hover:text-white transition"
        >
          Print
        </button>

        <button
          onClick={exportPDF}
          className="px-6 py-3 rounded-xl border border-white/20 hover:bg-black hover:text-white transition"
        >
          Export PDF
        </button>

        <button
          onClick={() => setPrintMode(!printMode)}
          className="px-6 py-3 rounded-xl border border-white/20 hover:bg-black hover:text-white transition"
        >
          {printMode ? "Exit Print Mode" : "Print Mode"}
        </button>
      </div>

      {/* RESULT */}
      {result && (
        <div className="mt-6 space-y-4">
          <h3 className="text-2xl font-bold">{result.title}</h3>

          <p className="opacity-70 print:hidden">{result.notes}</p>

          {/* SHEET AREA (FOR PDF EXPORT) */}
          <div
            id="sheet-area"
            className="bg-white text-black rounded-xl p-4 print:p-0"
          >
            <SheetMusic notation={result.abcNotation} />
          </div>
        </div>
      )}

      {/* HISTORY */}
      <div className="mt-10 print:hidden">
        <h3 className="font-semibold mb-4">
          Previous Practice Packs
        </h3>

        <div className="space-y-3">
          {history.length === 0 && (
            <p className="opacity-50 text-sm">
              No saved packs yet
            </p>
          )}

          {history.map((item) => (
            <div
              key={item.id}
              onClick={() => loadFromHistory(item)}
              className="rounded-xl border border-white/10 p-4 cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 transition"
            >
              <div className="font-medium">{item.title}</div>
              <div className="text-xs opacity-60">
                {new Date(item.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}