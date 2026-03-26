import { ShopProduct } from "@/lib/types";
import { ArrowRight } from "lucide-react";

export default function ShopSection({
  products,
}: {
  products: ShopProduct[];
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-2xl font-bold text-dark">
          Gifts & signs for your runner
        </h2>
        <a
          href="https://trackstar.art/collections/all?utm_source=raceday&utm_medium=web&utm_content=view-all"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-purple hover:text-purple-hover transition-colors whitespace-nowrap"
        >
          View all &rarr;
        </a>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {products.map((product, i) => (
          <a
            key={i}
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-cream-card border border-gray-border overflow-hidden hover:border-purple hover:-translate-y-0.5 transition-all"
          >
            {/* Product image placeholder */}
            <div className="aspect-square bg-cream flex items-center justify-center relative">
              <div className="w-20 h-24 bg-dark shadow-lg flex items-center justify-center">
                <div className="w-16 h-20 bg-cream flex items-center justify-center">
                  <div className="w-8 h-10 border border-gray-light/30" />
                </div>
              </div>
              {product.badge && (
                <span className="absolute top-2 left-2 bg-purple text-white text-[10px] font-bold px-2 py-0.5 uppercase">
                  {product.badge}
                </span>
              )}
            </div>
            <div className="p-3">
              <h3 className="text-sm font-bold text-dark mb-1 leading-snug">
                {product.name}
              </h3>
              <p className="text-xs text-gray mb-2 line-clamp-2">
                {product.description}
              </p>
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-dark">{product.price}</p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-purple uppercase group-hover:text-white group-hover:bg-purple px-2 py-1 transition-colors">
                  Shop
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
