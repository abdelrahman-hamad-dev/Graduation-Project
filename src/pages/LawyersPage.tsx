import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Badge from "../components/ui/Badge";
import { ConsultationType, Lawyer, lawyers } from "../mock/lawyers";
import { cn } from "../lib/cn";

const filters: ConsultationType[] = ["Family", "Property", "Corporate", "Criminal", "Immigration"];

function Stars(props: { rating: number }) {
  const full = Math.round(props.rating);
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={cn("text-sm", i < full ? "text-amber-500" : "text-slate-300")}>
          ★
        </span>
      ))}
      <span className="ml-1 text-xs font-medium text-slate-600">{props.rating.toFixed(1)}</span>
    </div>
  );
}

function LawyerCard(props: { lawyer: Lawyer }) {
  const { lawyer } = props;
  return (
    <Link to={`/app/lawyers/${lawyer.id}`} className="block">
      <Card className="transition-transform hover:-translate-y-0.5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold">{lawyer.name}</div>
            <div className="mt-1 text-sm text-slate-600">{lawyer.description}</div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {lawyer.consultationTypes.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Stars rating={lawyer.rating} />
            <div className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white">
              ${lawyer.pricePerConsultation}/consult
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}

export default function LawyersPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<ConsultationType | "All">("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lawyers.filter((l) => {
      const matchesQuery = !q || l.name.toLowerCase().includes(q);
      const matchesType = type === "All" || l.consultationTypes.includes(type);
      return matchesQuery && matchesType;
    });
  }, [query, type]);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="text-lg font-semibold tracking-tight">Lawyers</div>
        <div className="text-sm text-slate-600">Search and filter by consultation type.</div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className="sr-only" htmlFor="lawyer-search">
            Search lawyer by name
          </label>
          <Input
            id="lawyer-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lawyer by name"
          />
        </div>
        <div>
          <label className="sr-only" htmlFor="lawyer-filter">
            Filter option
          </label>
          <select
            id="lawyer-filter"
            value={type}
            onChange={(e) => setType(e.target.value as ConsultationType | "All")}
            className="h-11 w-full rounded-xl bg-white px-4 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
          >
            <option value="All">All types</option>
            {filters.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-3">
        {filtered.length === 0 ? (
          <Card>
            <div className="text-sm font-medium">No matches</div>
            <div className="mt-1 text-sm text-slate-600">Try a different name or filter.</div>
          </Card>
        ) : (
          filtered.map((l) => <LawyerCard key={l.id} lawyer={l} />)
        )}
      </div>
    </div>
  );
}

