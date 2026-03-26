import { NotableRunner } from "@/lib/types";
import { User } from "lucide-react";

export default function NotableRunners({
  runners,
}: {
  runners: NotableRunner[];
}) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-dark mb-1">Runners to watch</h2>
      <p className="text-sm text-gray mb-5">
        A few names worth following on race day.
      </p>
      <div className="bg-cream-card border border-gray-border divide-y divide-gray-border">
        {runners.map((runner, i) => (
          <div key={i} className="flex items-center gap-4 p-4">
            <div className="w-10 h-10 bg-white border border-gray-border flex items-center justify-center shrink-0">
              <User className="w-5 h-5 text-gray-light" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-dark">{runner.name}</p>
              <p className="text-sm text-gray truncate">{runner.context}</p>
            </div>
            <span className="text-sm font-bold text-purple shrink-0">
              #{runner.bib}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
