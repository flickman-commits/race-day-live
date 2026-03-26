interface InlineCTAProps {
  onOpenSMS: () => void;
}

export default function InlineCTA({ onOpenSMS }: InlineCTAProps) {
  return (
    <div className="bg-cream-card border border-gray-border p-6 text-center mb-8">
      <h3 className="text-lg font-bold text-dark mb-1">
        Get notified when they finish
      </h3>
      <p className="text-sm text-gray mb-4">
        We&apos;ll text you their official time the moment they cross the line —
        plus a link to celebrate with a personalized print.
      </p>
      <button
        onClick={onOpenSMS}
        className="px-6 py-3 bg-purple hover:bg-purple-hover text-white font-bold uppercase transition-colors"
      >
        Enter your number
      </button>
    </div>
  );
}
