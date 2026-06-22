import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { useLanguage } from "../context/LanguageContext";

export default function ConversationHistoryPage() {
  const { t, translations } = useLanguage();
  const conversations = translations.mock.history.conversations;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="text-lg font-semibold tracking-tight">{t("history.title")}</div>
        <div className="text-sm text-slate-600">{t("history.subtitle")}</div>
      </div>

      <div className="grid gap-3">
        {conversations.map((c) => (
          <Card key={c.id} className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">{c.title}</div>
              <div className="mt-1 text-xs text-slate-600">{t("history.lastUpdated", { date: c.updatedAt })}</div>
            </div>
            <Badge>{t("common.mock")}</Badge>
          </Card>
        ))}
      </div>
    </div>
  );
}
