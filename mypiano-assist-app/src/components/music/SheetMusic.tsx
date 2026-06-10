"use client";

import { useEffect, useRef } from "react";
import abcjs from "abcjs";

export default function SheetMusic({ notation }: { notation: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!notation || !ref.current) return;

    try {
      abcjs.renderAbc(ref.current, notation, {
        responsive: "resize",
      });
    } catch (err) {
      console.error("ABCJS render error:", err);
    }
  }, [notation]);

  return <div ref={ref} className="bg-white rounded-xl p-4 overflow-auto" />;
}