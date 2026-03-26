import { WatchSpot } from "@/lib/types";
import { MapPin } from "lucide-react";

export default function WatchSpots({ spots }: { spots: WatchSpot[] }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-dark mb-1">Where to watch</h2>
      <p className="text-sm text-gray mb-5">
        The best spectating spots along the course.
      </p>
      <div className="space-y-4">
        {spots.map((spot) => (
          <div
            key={spot.mile}
            className="bg-cream-card border border-gray-border rounded-sm p-5"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[2px] text-gray-light mb-1">
                  Mile {spot.mile}
                </p>
                <h3 className="text-lg font-bold text-dark">{spot.name}</h3>
              </div>
              <MapPin className="w-5 h-5 text-gray-light mt-1 shrink-0" />
            </div>
            <a
              href={spot.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-purple hover:text-purple-hover transition-colors"
            >
              {spot.address}
            </a>
            <p className="text-sm text-gray leading-relaxed mt-2">
              {spot.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
