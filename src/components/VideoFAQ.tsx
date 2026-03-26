import { VideoFAQItem } from "@/lib/types";
import { Play } from "lucide-react";

export default function VideoFAQ({ items }: { items: VideoFAQItem[] }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-dark mb-1">Quick answers</h2>
      <p className="text-sm text-gray mb-5">
        Short videos answering the most common spectator questions.
      </p>
      <div className="bg-cream-card border border-gray-border divide-y divide-gray-border">
        {items.map((item, i) => (
          <button
            key={i}
            className="w-full flex items-center gap-4 p-4 text-left hover:bg-white transition-colors"
            onClick={() => {
              if (item.videoUrl) window.open(item.videoUrl, "_blank");
            }}
          >
            <div className="w-10 h-10 rounded-full bg-[#EDE5FF] flex items-center justify-center shrink-0">
              <Play className="w-4 h-4 text-purple fill-purple" />
            </div>
            <p className="text-sm font-medium text-dark flex-1">
              {item.question}
            </p>
            <span className="text-xs text-gray-light shrink-0">
              {item.duration}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
