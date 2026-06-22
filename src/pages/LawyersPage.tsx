import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Badge from "../components/ui/Badge";
import { ConsultationType, consultationTypeKeys, getLawyers } from "../mock/lawyers";
import { cn } from "../lib/cn";
import { useLanguage } from "../context/LanguageContext";

function Stars(props: { rating: number }) {
  const full = Math.round(props.rating);
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={cn("text-sm", i < full ? "text-amber-500" : "text-slate-300")}>
          ★
        </span>
      ))}
      <span className="ms-1 text-xs font-medium text-slate-600">{props.rating.toFixed(1)}</span>
    </div>
  );
}

function LawyerCard(props: { lawyer: ReturnType<typeof getLawyers>[number]; perConsult: string }) {
  const { lawyer, perConsult } = props;
  const { t } = useLanguage();

  return (
    <Link to={`/app/lawyers/${lawyer.id}`} className="block">
      <Card className="transition-transform hover:-translate-y-0.5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold">{lawyer.name}</div>
            <div className="mt-1 text-sm text-slate-600">{lawyer.description}</div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {lawyer.consultationTypes.map((type) => (
                <Badge key={type}>{t(`mock.consultationTypes.${type}`)}</Badge>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Stars rating={lawyer.rating} />
            <div className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white">
              ${lawyer.pricePerConsultation}
              {perConsult}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}

export default function LawyersPage() {
  const { t, language } = useLanguage();
  const lawyers = useMemo(() => getLawyers(language), [language]);
  const [query, setQuery] = useState("");
  const [type, setType] = useState<ConsultationType | "All">("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lawyers.filter((l) => {
      const matchesQuery = !q || l.name.toLowerCase().includes(q);
      const matchesType = type === "All" || l.consultationTypes.includes(type);
      return matchesQuery && matchesType;
    });
  }, [lawyers, query, type]);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="text-lg font-semibold tracking-tight">{t("lawyers.title")}</div>
        <div className="text-sm text-slate-600">{t("lawyers.subtitle")}</div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className="sr-only" htmlFor="lawyer-search">
            {t("lawyers.searchLabel")}
          </label>
          <Input
            id="lawyer-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("lawyers.searchPlaceholder")}
          />
        </div>
        <div>
          <label className="sr-only" htmlFor="lawyer-filter">
            {t("lawyers.filterLabel")}
          </label>
          <select
            id="lawyer-filter"
            value={type}
            onChange={(e) => setType(e.target.value as ConsultationType | "All")}
            className="h-11 w-full rounded-xl bg-white px-4 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
          >
            <option value="All">{t("lawyers.allTypes")}</option>
            {consultationTypeKeys.map((f) => (
              <option key={f} value={f}>
                {t(`mock.consultationTypes.${f}`)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-3">
        {filtered.length === 0 ? (
          <Card>
            <div className="text-sm font-medium">{t("lawyers.noMatches")}</div>
            <div className="mt-1 text-sm text-slate-600">{t("lawyers.noMatchesHint")}</div>
          </Card>
        ) : (
          filtered.map((l) => <LawyerCard key={l.id} lawyer={l} perConsult={t("lawyers.perConsult")} />)
        )}
      </div>
    </div>
  );
}
