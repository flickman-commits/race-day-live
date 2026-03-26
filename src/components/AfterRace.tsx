import { AfterRaceSpot } from "@/lib/types";
import { MapPin } from "lucide-react";

export default function AfterRace({ spots }: { spots: AfterRaceSpot[] }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-dark mb-1">After the race</h2>
      <p className="text-sm text-gray mb-5">
        Where to meet, eat, and celebrate.
      </p>
      <div className="space-y-3">
        {spots.map((spot, i) => (
          <div
            key={i}
            className="bg-cream-card border border-gray-border rounded-sm p-5"
          >
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-purple mt-0.5 shrink-0" />
              <div>
                <h3 className="font-bold text-dark mb-1">{spot.name}</h3>
                <p className="text-sm text-gray leading-relaxed mb-2">
                  {spot.description}
                </p>
                <p className="text-xs font-medium text-purple">{spot.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
