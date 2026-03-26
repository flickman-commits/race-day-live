import { Partner } from "@/lib/types";

export default function Partners({ partners }: { partners: Partner[] }) {
  if (!partners.length) return null;

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-dark mb-1">Race day partners</h2>
      <p className="text-sm text-gray mb-5">
        Making the spectator experience better.
      </p>
      <div className="grid grid-cols-2 gap-3">
        {partners.map((partner, i) => (
          <div
            key={i}
            className="bg-cream-card border border-gray-border rounded-sm p-4"
          >
            <p className="font-bold text-dark text-sm">{partner.name}</p>
            <p className="text-xs text-gray mt-1">{partner.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
