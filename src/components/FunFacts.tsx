import { FunFact } from "@/lib/types";

export default function FunFacts({ facts }: { facts: FunFact[] }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-dark mb-1">
        Fun facts & race history
      </h2>
      <p className="text-sm text-gray mb-5">
        Conversation starters while you wait.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {facts.map((fact, i) => (
          <div
            key={i}
            className="bg-cream-card border border-gray-border rounded-sm p-5"
          >
            <h3 className="font-bold text-dark mb-1">{fact.title}</h3>
            <p className="text-sm text-gray leading-relaxed">
              {fact.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
