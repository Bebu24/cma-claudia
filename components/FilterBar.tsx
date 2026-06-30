export type Filters = {
  op: string;
  tipo: string;
  rec: number;
  precio: number;
  col: string;
};

type Props = {
  filters: Filters;
  count: number;
  onChange: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
};

const fieldCls =
  "bg-filter-bg border border-filter-border text-crema text-[0.9rem] px-[0.7rem] py-[0.6rem] rounded-[2px] w-full focus:outline-2 focus:outline-[#6f927f] focus:outline-offset-1";
const labelCls = "font-mono text-[0.62rem] tracking-[0.14em] uppercase text-[#a8c0b2]";

export function FilterBar({ filters, count, onChange }: Props) {
  return (
    <section id="propiedades" className="bg-pino text-crema py-[18px]">
      <div className="mx-auto max-w-[1180px] px-[22px] grid gap-3">
        <div className="flex items-baseline justify-between gap-[10px] flex-wrap">
          <span className="font-mono text-[0.72rem] tracking-[0.22em] uppercase text-[#a8c0b2]">
            Filtrar propiedades
          </span>
          <span className="font-mono text-[0.8rem] text-[#cdd9d1]">
            {count} {count === 1 ? "propiedad" : "propiedades"}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-[10px] md:grid-cols-[repeat(4,1fr)_1.3fr]">
          <div className="flex flex-col gap-[5px]">
            <label className={labelCls} htmlFor="f-op">Operación</label>
            <select id="f-op" className={fieldCls} value={filters.op} onChange={(e) => onChange("op", e.target.value)}>
              <option value="">Todas</option>
              <option>Venta</option>
              <option>Renta</option>
            </select>
          </div>

          <div className="flex flex-col gap-[5px]">
            <label className={labelCls} htmlFor="f-tipo">Tipo</label>
            <select id="f-tipo" className={fieldCls} value={filters.tipo} onChange={(e) => onChange("tipo", e.target.value)}>
              <option value="">Todos</option>
              <option>Casa</option>
              <option>Departamento</option>
              <option>Terreno</option>
            </select>
          </div>

          <div className="flex flex-col gap-[5px]">
            <label className={labelCls} htmlFor="f-rec">Recámaras</label>
            <select id="f-rec" className={fieldCls} value={filters.rec} onChange={(e) => onChange("rec", Number(e.target.value))}>
              <option value={0}>Todas</option>
              <option value={1}>1+</option>
              <option value={2}>2+</option>
              <option value={3}>3+</option>
              <option value={4}>4+</option>
            </select>
          </div>

          <div className="flex flex-col gap-[5px]">
            <label className={labelCls} htmlFor="f-precio">Precio máx.</label>
            <select id="f-precio" className={fieldCls} value={filters.precio} onChange={(e) => onChange("precio", Number(e.target.value))}>
              <option value={0}>Sin límite</option>
              <option value={3000000}>$3 M</option>
              <option value={5000000}>$5 M</option>
              <option value={7000000}>$7 M</option>
            </select>
          </div>

          <div className="flex flex-col gap-[5px]">
            <label className={labelCls} htmlFor="f-col">Colonia</label>
            <input
              id="f-col"
              type="text"
              placeholder="Buscar colonia…"
              className={fieldCls + " placeholder:text-[#7f9d8c]"}
              value={filters.col}
              onChange={(e) => onChange("col", e.target.value)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
