"use client";

import { useState, useEffect, useCallback } from "react";
import { X, Phone, Check } from "lucide-react";

interface SMSPopupProps {
  isOpen: boolean;
  onClose: () => void;
  raceName: string;
  raceSlug: string;
  smsDismissed: boolean;
}

export default function SMSPopup({
  isOpen,
  onClose,
  raceName,
  raceSlug,
  smsDismissed,
}: SMSPopupProps) {
  const [phone, setPhone] = useState("");
  const [runnerName, setRunnerName] = useState("");
  const [bib, setBib] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [autoShown, setAutoShown] = useState(false);

  // Auto-trigger popup after 5 seconds
  useEffect(() => {
    if (smsDismissed || autoShown) return;
    const timer = setTimeout(() => {
      if (!smsDismissed && !autoShown) {
        setAutoShown(true);
        window.dispatchEvent(new CustomEvent("open-sms-popup"));
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [smsDismissed, autoShown]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!phone || !runnerName) return;

      const formData = {
        phone,
        runnerName,
        bib: bib || null,
        raceName,
        raceSlug,
        source: "race-day-live",
        timestamp: new Date().toISOString(),
      };

      console.log("SMS Capture Submission:", formData);
      console.log(
        "TODO: Send to Klaviyo — create/update profile with:",
        JSON.stringify(formData, null, 2)
      );

      setSubmitted(true);
    },
    [phone, runnerName, bib, raceName, raceSlug]
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white max-w-[400px] w-full p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center hover:bg-cream-card transition-colors"
        >
          <X className="w-4 h-4 text-gray" />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-14 h-14 rounded-full bg-[#E8F5E9] flex items-center justify-center mx-auto mb-4">
              <Check className="w-7 h-7 text-[#4CAF50]" />
            </div>
            <h3 className="text-xl font-bold text-dark mb-2">
              You&apos;re all set
            </h3>
            <p className="text-sm text-gray">
              We&apos;ll text you race day tips and the moment {runnerName}{" "}
              crosses the finish line.
            </p>
          </div>
        ) : (
          <>
            <div className="w-12 h-12 rounded-full bg-[#EDE5FF] flex items-center justify-center mb-4">
              <Phone className="w-5 h-5 text-purple" />
            </div>
            <h3 className="text-xl font-bold text-dark mb-1">
              Get race day reminders
            </h3>
            <p className="text-sm text-gray mb-5">
              We&apos;ll text you spectating tips the morning of, when to head
              to your spot, and the moment your runner finishes.
            </p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="tel"
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-4 py-3 bg-cream-card border border-gray-border text-sm text-dark placeholder:text-gray-light focus:outline-none focus:border-purple transition-colors"
              />
              <input
                type="text"
                placeholder="Runner's first name"
                value={runnerName}
                onChange={(e) => setRunnerName(e.target.value)}
                required
                className="w-full px-4 py-3 bg-cream-card border border-gray-border text-sm text-dark placeholder:text-gray-light focus:outline-none focus:border-purple transition-colors"
              />
              <input
                type="text"
                placeholder="Bib number (optional)"
                value={bib}
                onChange={(e) => setBib(e.target.value)}
                className="w-full px-4 py-3 bg-cream-card border border-gray-border text-sm text-dark placeholder:text-gray-light focus:outline-none focus:border-purple transition-colors"
              />
              <button
                type="submit"
                className="w-full py-3 bg-purple hover:bg-purple-hover text-white font-bold uppercase transition-colors"
              >
                Send me reminders
              </button>
            </form>
            <p className="text-xs text-gray-light text-center mt-3">
              We&apos;ll only text you about this race. Unsubscribe anytime.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
