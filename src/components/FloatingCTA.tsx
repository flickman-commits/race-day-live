"use client";

import { Smartphone } from "lucide-react";

interface FloatingCTAProps {
  onOpenSMS: () => void;
  isHidden: boolean;
}

export default function FloatingCTA({ onOpenSMS, isHidden }: FloatingCTAProps) {
  if (isHidden) return null;

  return (
    <div className="fixed bottom-6 left-0 right-0 z-40 flex justify-center pointer-events-none">
      <button
        onClick={onOpenSMS}
        className="pointer-events-auto flex items-center gap-2 px-6 py-3 bg-purple hover:bg-purple-hover text-white font-bold uppercase shadow-lg shadow-purple/25 transition-all hover:-translate-y-0.5"
      >
        <Smartphone className="w-4 h-4" />
        Get race day reminders
      </button>
    </div>
  );
}
