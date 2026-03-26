import { Smartphone, Hash } from "lucide-react";

interface TrackRunnerProps {
  appName: string;
  appLink: string;
  onOpenSMS: () => void;
}

export default function TrackRunner({
  appName,
  appLink,
  onOpenSMS,
}: TrackRunnerProps) {
  return (
    <div className="py-8">
      <h2 className="text-2xl font-bold text-dark mb-1">
        Track your runner live
      </h2>
      <p className="text-sm text-gray mb-5">
        Two ways to follow their progress on race day.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-cream-card border border-gray-border rounded-sm p-5">
          <div className="w-10 h-10 bg-white border border-gray-border flex items-center justify-center mb-3">
            <Smartphone className="w-5 h-5 text-purple" />
          </div>
          <h3 className="font-bold text-dark mb-1">Official tracking app</h3>
          <p className="text-sm text-gray mb-3">
            Download {appName} for real-time GPS tracking, split times, and push
            notifications.
          </p>
          <a
            href={appLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm font-medium text-purple hover:text-purple-hover transition-colors"
          >
            Download the app &rarr;
          </a>
        </div>
        <div className="bg-cream-card border border-gray-border rounded-sm p-5">
          <div className="w-10 h-10 bg-white border border-gray-border flex items-center justify-center mb-3">
            <Hash className="w-5 h-5 text-purple" />
          </div>
          <h3 className="font-bold text-dark mb-1">Connect their bib</h3>
          <p className="text-sm text-gray mb-3">
            Enter their bib number and we&apos;ll text you updates at every 5K
            split — plus the moment they cross the finish line.
          </p>
          <button
            onClick={onOpenSMS}
            className="inline-flex items-center text-sm font-medium text-purple hover:text-purple-hover transition-colors"
          >
            Enter your number &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
