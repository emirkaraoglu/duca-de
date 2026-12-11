"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { Product } from "@/content/products";

/** Eigenschaften / Technische Zeichnung / Kennlinien tabs, after the ducapump.com product page. */
export function SpecTabs({ product }: { product: Product }) {
  const tabs = [
    { key: "properties", label: "Eigenschaften" },
    ...(product.drawing ? [{ key: "drawing", label: "Technische Zeichnung" }] : []),
    ...(product.performance ? [{ key: "performance", label: "Kennlinien" }] : []),
  ];
  const [active, setActive] = useState(tabs[0].key);
  const id = useId();

  return (
    <div>
      <div role="tablist" aria-label={`${product.name}: Details`} className="flex gap-8 border-b border-line">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            type="button"
            id={`${id}-${t.key}-tab`}
            aria-controls={`${id}-${t.key}`}
            aria-selected={active === t.key}
            onClick={() => setActive(t.key)}
            className={`-mb-px border-b-2 pb-4 text-[15px] transition-colors ${
              active === t.key ? "border-green font-semibold text-ink" : "border-transparent text-muted hover:text-ink"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${id}-properties`} aria-labelledby={`${id}-properties-tab`} hidden={active !== "properties"}>
        <table className="w-full text-[15px]">
          <caption className="sr-only">Technische Eigenschaften {product.name}</caption>
          <tbody>
            {product.specs.map((s) => (
              <tr key={s.label} className="border-b border-line">
                <th scope="row" className="py-5 pr-6 text-left font-semibold text-ink">
                  {s.label}
                </th>
                <td className="py-5 text-right text-ink/80">{s.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {product.drawing && (
        <div role="tabpanel" id={`${id}-drawing`} aria-labelledby={`${id}-drawing-tab`} hidden={active !== "drawing"} className="pt-8">
          <Image
            src={product.drawing}
            alt={`${product.name}: technische Zeichnung mit Abmessungen`}
            width={1200}
            height={1000}
            className="h-auto w-full max-w-2xl"
          />
        </div>
      )}
      {product.performance && (
        <div
          role="tabpanel"
          id={`${id}-performance`}
          aria-labelledby={`${id}-performance-tab`}
          hidden={active !== "performance"}
          className="pt-8"
        >
          <Image
            src={product.performance}
            alt={`${product.name}: Kennlinien`}
            width={1200}
            height={1200}
            className="mx-auto h-auto max-h-[720px] w-auto max-w-full"
          />
        </div>
      )}
    </div>
  );
}
