"use client";

import { useState } from "react";

const sections = [
  { id: "guide", label: "Guide" },
  { id: "watch-spots", label: "Watch spots" },
  { id: "track", label: "Track" },
  { id: "signs-gifts", label: "Signs & Gifts" },
  { id: "fun-facts", label: "Fun facts" },
  { id: "after-party", label: "After party" },
];

export default function NavPills() {
  const [active, setActive] = useState("guide");

  const handleClick = (id: string) => {
    setActive(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex gap-2 overflow-x-auto pb-6 -mx-4 px-4 scrollbar-hide">
      {sections.map((s) => (
        <button
          key={s.id}
          onClick={() => handleClick(s.id)}
          className={`whitespace-nowrap px-4 py-2 text-sm font-medium transition-colors ${
            active === s.id
              ? "bg-purple text-white"
              : "bg-cream-card text-gray hover:text-dark"
          }`}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
