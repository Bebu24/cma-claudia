"use client";

import { useEffect, useMemo, useState } from "react";
import type { Property } from "@/lib/types";
import { FilterBar, type Filters } from "./FilterBar";
import { PropertyCard } from "./PropertyCard";
import { PropertyModal } from "./PropertyModal";
import { FloatingWhatsApp } from "./FloatingWhatsApp";

const EMPTY: Filters = { op: "", tipo: "", rec: 0, precio: 0, col: "" };

export function PropertiesSection({ properties }: { properties: Property[] }) {
  const [filters, setFilters] = useState<Filters>(EMPTY);
  const [selected, setSelected] = useState<Property | null>(null);

  function onChange<K extends keyof Filters>(key: K, value: Filters[K]) {
    setFilters((f) => ({ ...f, [key]: value }));
  }

  const list = useMemo(() => {
    const col = filters.col.toLowerCase().trim();
    return properties.filter(
      (p) =>
        (!filters.op || p.operation === filters.op) &&
        (!filters.tipo || p.type === filters.tipo) &&
        (filters.rec === 0 || p.bedrooms >= filters.rec) &&
        (filters.precio === 0 || p.operation === "Renta" || p.price <= filters.precio) &&
        (!col || p.colonia.toLowerCase().includes(col)),
    );
  }, [properties, filters]);

  // Lock background scroll and close on Escape while the modal is open.
  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <>
      <FilterBar filters={filters} count={list.length} onChange={onChange} />

      <section className="py-[40px] pb-[12px]">
        <div className="mx-auto max-w-[1180px] px-[22px]">
          <div className="flex items-end justify-between gap-[14px] mb-[24px]">
            <h2 className="font-display font-bold text-[clamp(1.5rem,4vw,2rem)]">Propiedades en León</h2>
          </div>

          {list.length > 0 ? (
            <div className="grid gap-[22px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <PropertyCard key={p.ref} property={p} onSelect={setSelected} />
              ))}
            </div>
          ) : (
            <p className="font-mono text-salvia py-[30px]">
              No hay propiedades con esos filtros. Ajusta la búsqueda.
            </p>
          )}
        </div>
      </section>

      {!selected && <FloatingWhatsApp />}
      {selected && <PropertyModal property={selected} onClose={() => setSelected(null)} />}
    </>
  );
}