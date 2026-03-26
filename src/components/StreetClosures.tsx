import { StreetClosures as StreetClosuresType } from "@/lib/types";
import { AlertTriangle, ExternalLink } from "lucide-react";

export default function StreetClosures({
  closures,
}: {
  closures: StreetClosuresType;
}) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-dark mb-1">Street closures</h2>
      <p className="text-sm text-gray mb-5">
        Roads close at {closures.closureStart} and reopen by{" "}
        {closures.closureEnd}.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div className="bg-cream-card border border-gray-border rounded-sm p-5">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-purple" />
            <p className="text-sm font-bold text-dark">Fully closed</p>
          </div>
          <div className="space-y-2">
            {closures.full.map((c, i) => (
              <div key={i} className="text-sm">
                <p className="text-dark font-medium">{c.street}</p>
                <p className="text-gray-light text-xs">{c.time}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-cream-card border border-gray-border rounded-sm p-5">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-gray-light" />
            <p className="text-sm font-bold text-dark">Rolling closures</p>
          </div>
          <div className="space-y-2">
            {closures.rolling.map((c, i) => (
              <div key={i} className="text-sm">
                <p className="text-dark font-medium">{c.street}</p>
                <p className="text-gray-light text-xs">{c.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        {closures.mapPdfLink && (
          <a
            href={closures.mapPdfLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-cream-card text-sm font-medium text-purple hover:bg-gray-border transition-colors"
          >
            Full road closure map
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
        {closures.googleMapsRouteLink && (
          <a
            href={closures.googleMapsRouteLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-cream-card text-sm font-medium text-purple hover:bg-gray-border transition-colors"
          >
            Plan your drive
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
